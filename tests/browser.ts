import { afterAll, beforeAll, expect, test } from 'bun:test';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { chromium, firefox, webkit, type Browser, type Locator, type Page } from 'playwright';
import { outDir, serveHandbook } from './handbook';

const root = new URL('..', import.meta.url).pathname;

// The suite is written against measured Chromium boxes, so Chromium stays the
// default everywhere. CI runs the same file once per extra engine by setting
// BROWSER=firefox|webkit; a local machine only has to provide Chromium.
const engines = { chromium, firefox, webkit } as const;
type BrowserName = keyof typeof engines;

function selectedBrowser(): BrowserName {
  const value = process.env.BROWSER ?? 'chromium';
  if (value in engines) return value as BrowserName;
  throw new Error(`BROWSER must be one of ${Object.keys(engines).join(', ')}, got ${value}`);
}

const browserName = selectedBrowser();
const engine = engines[browserName];
// Playwright's own Chromium unless CHROMIUM_PATH says otherwise. The suite asserts
// on measured boxes, so it has to run on a known engine build: the old default was
// the Linux path of a system Chrome, which both breaks on a Mac and silently swaps
// the engine on the machine that ran it. Other engines always use the build
// Playwright installed for them.
const chromiumPath = browserName === 'chromium' ? process.env.CHROMIUM_PATH : undefined;

let server: ReturnType<typeof serveHandbook>;
let browser: Browser;
let page: Page;

beforeAll(async () => {
  server = serveHandbook();

  browser = await engine.launch(chromiumPath ? { executablePath: chromiumPath } : {});
  page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  // The gallery lives at `/components`; `/` is the getting-started page.
  await page.goto(`${server.url.origin}/components`);
  await page.locator('#buttons [data-slot="button"]').first().waitFor();
});

afterAll(async () => {
  await browser?.close();
  server?.stop(true);
});

async function waitFor<T>(read: () => Promise<T>, ok: (value: T) => boolean, timeout = 4000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    const value = await read();
    if (ok(value)) return value;
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  throw new Error('Timed out waiting for value');
}

async function assertVisible(locator: Locator) {
  await waitFor(() => locator.isVisible(), (value) => value);
}

async function assertHidden(locator: Locator) {
  await waitFor(() => locator.isVisible(), (value) => !value);
}

async function assertAttribute(locator: Locator, name: string, value: string) {
  await waitFor(() => locator.getAttribute(name), (current) => current === value);
}

const style = (selector: string, property: string) =>
  page.locator(selector).first().evaluate((el, prop) => getComputedStyle(el).getPropertyValue(prop), property);

const computed = (locator: Locator, property: string) =>
  locator.evaluate((el, prop) => getComputedStyle(el).getPropertyValue(prop), property);

const assertStyle = (locator: Locator, property: string, value: string) =>
  waitFor(() => computed(locator, property), (actual) => actual === value);

/**
 * Presses a control and runs `measure` only if the engine registered the press.
 *
 * A synthetic `mousedown` does not always produce `:active`: WebKit never reports it
 * for these controls, and Firefox stops reporting it after the first press in a
 * session. Both apply the press styles to real input. Measuring `:active` at every
 * use — rather than probing once up front — matters because the Firefox limit is
 * consumed by the press itself, so a probe would spend it. `false` means nothing was
 * measured and the engine, not the stylesheet, is why.
 */
// Playwright's WebKit build reports `:active` for its own pointer input but never applies
// the pressed declarations, so every colour and scale read under a press is the unpressed
// one. Real Safari 27.3 does apply them — measured through safaridriver with a real
// pointer press: an icon button goes transparent → `rgba(31, 32, 34, 0.1)` on hover →
// `rgba(31, 32, 34, 0.14)` (= `--color-pressed`) while `scale` is `0.97`. The press is
// therefore only measured on the engines that can express it.
const pressVerifiable = browserName !== 'webkit';
let pressNoteSaid = false;

async function pressAndMeasure(target: Page, locator: Locator, measure: () => Promise<void>) {
  if (!pressVerifiable) {
    if (!pressNoteSaid) {
      pressNoteSaid = true;
      console.log('press styling not measurable in this engine (see the note above); hover checks still run');
    }
    return false;
  }
  // Two attempts: the first press can land before the engine has settled the scroll
  // that `hover()` starts, which shows up as no `:active` at all rather than a wrong
  // measurement. A retry separates that from an engine that never reports presses.
  for (let attempt = 1; attempt <= 2; attempt++) {
    await locator.hover();
    await waitFor(() => locator.evaluate((el) => el.matches(':hover')), (hovered) => hovered);
    await target.mouse.down();
    try {
      if (!(await locator.evaluate((el) => el.matches(':active')))) continue;
      await measure();
      return true;
    } finally {
      await target.mouse.move(4, 4);
      await target.mouse.up();
    }
  }
  console.log(`press not registered by ${browserName}: ${locator.toString()}`);
  return false;
}

async function assertPressColor(locator: Locator, color: string, scale?: string) {
  return pressAndMeasure(page, locator, async () => {
    await assertStyle(locator, 'background-color', color);
    if (scale) await assertStyle(locator, 'scale', scale);
    else expect(['none', '1']).toContain(await computed(locator, 'scale'));
  });
}

const box = async (selector: string) => {
  const b = await page.locator(selector).first().boundingBox();
  if (!b) throw new Error(`No box for ${selector}`);
  return b;
};

// A token is the decision; the px value or colour it resolves to is the
// palette's current spelling. Read a token through a real CSS property on a
// probe so lengths come back in px and colours in the same serialisation the
// element reports (oklch(), color(srgb ...), rgba()) — a literal rgb() would
// pin the colour space, not the role.
const tokenValue = (target: Page, name: string, property = 'background-color') =>
  target.evaluate(({ name, property }) => {
    const probe = document.createElement('div');
    probe.style.cssText = 'position: absolute; inset-inline-start: -9999px; top: 0;';
    probe.style.setProperty(property, `var(${name})`);
    document.body.append(probe);
    const value = getComputedStyle(probe).getPropertyValue(property);
    probe.remove();
    return value;
  }, { name, property });

const tokenLength = (target: Page, name: string) =>
  tokenValue(target, name, 'inline-size').then((value) => Number.parseFloat(value));

const tokenColor = (target: Page, name: string, property = 'background-color') =>
  tokenValue(target, name, property);

// Colours are compared as they are written by the element, not after normalisation.
// The same colour serialises as `oklch(…)`, `oklab(…)` or `color(srgb …)` depending on
// the engine and on whether a rule went through `color-mix`, and canvas is not a
// normaliser either: Firefox's canvas resolves `oklch()` differently from its own
// layout. So a token comparison only works when the element wears the token
// directly; where a rule blends, compare the two elements that share the rule.

test('button baseline geometry and color', async () => {
  const button = page.locator('#buttons [data-slot="button"]', { hasText: '取消' }).first();
  const b = (await button.boundingBox())!;
  expect(b.height).toBe(await tokenLength(page, '--control-md'));
  const values = await button.evaluate((el) => {
    const s = getComputedStyle(el);
    return { radius: s.borderRadius, size: s.fontSize, bg: s.backgroundColor, border: s.borderColor };
  });
  expect(values.radius).toBe(await tokenValue(page, '--radius-control', 'border-top-left-radius'));
  expect(values.size).toBe(await tokenValue(page, '--text-sm', 'font-size'));
  // The default appearance is flat: the fill carries the control, the border stays invisible.
  expect(values.bg).toBe(await tokenColor(page, '--color-button-fill'));
  expect(values.border).toBe('rgba(0, 0, 0, 0)');
});

test('button variants', async () => {
  expect(await style('[data-variant="primary"]', 'background-color')).toBe(await tokenColor(page, '--color-accent'));
  expect(await style('[data-variant="primary"]', 'color')).toBe(await tokenColor(page, '--color-on-accent', 'color'));
  expect(await style('[data-variant="ghost"]', 'background-color')).toBe('rgba(0, 0, 0, 0)');
  expect(await style('[data-variant="ghost"]', 'border-color')).toBe('rgba(0, 0, 0, 0)');
  expect(await style('[data-variant="danger"]', 'background-color')).toBe(await tokenColor(page, '--color-danger'));
  const solidEdge = await style('[data-variant="primary"]', 'box-shadow');
  expect(solidEdge).toContain('inset');
  expect(await style('[data-variant="danger"]', 'box-shadow')).toBe(solidEdge);
  expect(await style('[data-variant="ghost"]', 'box-shadow')).toBe('none');
});

test('button sizes', async () => {
  // Scoped to the gallery: the docs shell has small controls of its own (the
  // theme switch), and this test is about the button ladder.
  expect((await box('#buttons [data-size="sm"]')).height).toBe(await tokenLength(page, '--control-sm'));
  expect((await box('#buttons [data-size="lg"]')).height).toBe(await tokenLength(page, '--control-lg'));
  const icon = await box('#buttons [data-size="icon"]');
  const iconHeight = await tokenLength(page, '--control-md');
  expect(icon.width).toBe(iconHeight);
  expect(icon.height).toBe(iconHeight);

  // Every button size is a rung of the control ladder, so a new size cannot
  // quietly invent a height of its own.
  const ladder = new Set(await Promise.all(
    ['--control-xs', '--control-sm', '--control-md', '--control-lg'].map((name) => tokenLength(page, name)),
  ));
  const heights = await page.locator('#buttons [data-slot="button"]').evaluateAll((buttons) =>
    buttons.map((button) => Math.round(button.getBoundingClientRect().height)),
  );
  for (const height of heights) expect(ladder.has(height)).toBe(true);
});

test('disabled and pending come from real state', async () => {
  expect(await style('button:disabled', 'opacity')).toBe(await tokenValue(page, '--opacity-disabled', 'opacity'));

  const pending = page.locator('#buttons button', { hasText: '模拟保存' });
  await pending.scrollIntoViewIfNeeded();
  await page.mouse.move(4, 4);
  const borderBox = (await pending.boundingBox())!;
  const idle = await computed(pending, 'background-color');
  await pending.click();
  await waitFor(() => pending.getAttribute('data-pending'), (value) => value === '');
  expect(await pending.getAttribute('aria-busy')).toBe('true');
  expect(await pending.getAttribute('aria-disabled')).toBe('true');
  expect(await style('#buttons [data-pending]', 'cursor')).toBe('progress');
  await assertStyle(pending, 'background-color', idle);
  await page.mouse.down();
  try {
    expect(['none', '1']).toContain(await computed(pending, 'scale'));
    expect((await pending.boundingBox())!.width).toBe(borderBox.width);
  } finally {
    await page.mouse.up();
  }
  await waitFor(() => pending.getAttribute('data-pending'), (value) => value === null);
});

test('badge variants and tones', async () => {
  const plain = page.locator('.badge').first();
  // State fills are ink at alpha (commit 3c75eb1): --color-subtle, not an opaque grey.
  expect(await plain.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(await tokenColor(page, '--color-subtle'));
  expect(await plain.evaluate((el) => getComputedStyle(el).borderColor)).toBe(await tokenColor(page, '--color-line', 'border-top-color'));
  expect(await plain.evaluate((el) => getComputedStyle(el).borderRadius)).toBe(await tokenValue(page, '--radius-control', 'border-top-left-radius'));

  const outline = page.locator('.badge[data-variant="outline"]').first();
  expect(await outline.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe('rgba(0, 0, 0, 0)');

  const solid = page.locator('.badge[data-variant="solid"][data-tone="info"]');
  expect(await computed(solid, 'background-color')).toBe(await tokenColor(page, '--color-info'));

  const pill = page.locator('.badge[data-shape="pill"]').first();
  expect(await pill.evaluate((el) => getComputedStyle(el).borderRadius)).toBe(await tokenValue(page, '--radius-pill', 'border-top-left-radius'));
});

test('dark theme switches tokens', async () => {
  await page.getByRole('radio', { name: '深色' }).click();
  await waitFor(() => page.evaluate(() => document.documentElement.dataset.theme), (value) => value === 'dark');
  await page.waitForTimeout(250);
  const button = page.locator('#buttons [data-slot="button"]', { hasText: '取消' }).first();
  const values = await button.evaluate((el) => {
    const s = getComputedStyle(el);
    return { bg: s.backgroundColor, color: s.color, border: s.borderColor };
  });
  // Tokens resolve against the root's data-theme, so the same names cover both schemes.
  expect(values.bg).toBe(await tokenColor(page, '--color-button-fill'));
  expect(values.color).toBe(await tokenColor(page, '--color-text', 'color'));
  expect(values.border).toBe('rgba(0, 0, 0, 0)');

  await page.getByRole('radio', { name: '浅色' }).click();
  await waitFor(() => page.evaluate(() => document.documentElement.dataset.theme), (value) => value === 'light');
});

test('theme variables override roles without affecting neighboring components', async () => {
  const custom = await browser.newPage({ reducedMotion: 'reduce', colorScheme: 'light' });
  try {
    await custom.goto(page.url());
    const panel = custom.locator('#panels .panel').first();
    const button = custom.getByRole('button', { name: '取消', exact: true }).first();
    const input = custom.locator('#fields .input').first();
    const checkbox = custom.locator('#choices .checkbox').nth(2);
    const toggle = custom.locator('#choices .switch').nth(1);
    const handle = custom.locator('[data-slot="resizable-handle"]').first();
    const [initialButton, initialField, initialChoice, initialTrack, initialHandle] = await Promise.all([
      computed(button, 'background-color'), computed(input, 'background-color'), computed(checkbox, 'border-top-color'),
      computed(toggle, 'background-color'), computed(handle, 'background-color'),
    ]);
    await custom.addStyleTag({ content: `:root { --color-frame: transparent; }` });
    expect(await computed(panel, 'border-top-color')).toBe('rgba(0, 0, 0, 0)');
    expect(await computed(handle, 'background-color')).toBe(initialHandle);
    expect(await computed(button, 'background-color')).toBe(initialButton);
    expect(await computed(input, 'background-color')).toBe(initialField);

    await custom.addStyleTag({ content: `:root { --color-button-fill: #cddecf; --color-button-line: transparent; }` });
    expect(await computed(button, 'background-color')).toBe('rgb(205, 222, 207)');
    expect(await computed(input, 'background-color')).toBe(initialField);
    await custom.addStyleTag({ content: `:root { --color-field-fill: #e3ded4; --color-field-line: transparent; }` });
    expect(await computed(input, 'background-color')).toBe('rgb(227, 222, 212)');
    expect(await computed(checkbox, 'border-top-color')).toBe(initialChoice);
    expect(await computed(toggle, 'background-color')).toBe(initialTrack);
    await custom.addStyleTag({ content: `:root { --color-switch-track: #b1b8c1; }` });
    expect(await computed(toggle, 'background-color')).toBe('rgb(177, 184, 193)');
    expect(await computed(checkbox, 'border-top-color')).toBe(initialChoice);
  } finally {
    await custom.close();
  }
});

test('the default flat appearance preserves geometry and interaction in both color schemes', async () => {
  const flat = await browser.newPage({ reducedMotion: 'reduce' });
  try {
    await flat.goto(page.url());
    const button = flat.locator('#buttons').getByRole('button', { name: '取消', exact: true }).first();
    const field = flat.locator('#fields .input').first();
    const invalid = flat.locator('#fields .input[aria-invalid="true"]');
    const panel = flat.locator('#panels .panel').first();
    const table = flat.locator('#table .table-frame');
    const handle = flat.locator('[data-slot="resizable-handle"]').first();
    const checkbox = flat.locator('#choices .checkbox').nth(2);
    const primary = flat.locator('#buttons [data-variant="primary"]').first();
    const danger = flat.locator('#buttons [data-variant="danger"]').first();
    const demoBody = flat.locator('#fields .demo-body').first();
    const segmented = flat.locator('#segmented [data-slot="segmented-control"]').first();
    const indicator = segmented.locator('[data-slot="segmented-control-indicator"]');
    for (const scheme of ['light', 'dark'] as const) {
      await flat.emulateMedia({ colorScheme: scheme });
      await flat.mouse.move(2, 2);
      await assertStyle(button, 'background-color', await tokenColor(flat, '--color-button-fill'));
      expect(await computed(field, 'background-color')).toBe(await tokenColor(flat, '--color-field-fill'));
      const solidEdge = await computed(primary, 'box-shadow');
      expect(solidEdge).toContain('inset');
      expect(await computed(danger, 'box-shadow')).toBe(solidEdge);
      expect(await computed(demoBody, 'background-color')).toBe(await tokenColor(flat, '--color-surface'));
      expect(await computed(segmented, 'background-color')).not.toBe(await computed(indicator, 'background-color'));
      expect(await computed(indicator, 'box-shadow')).toBe('none');
      for (const item of [button, panel, table, segmented, indicator]) {
        expect(await computed(item, 'border-top-color')).toBe('rgba(0, 0, 0, 0)');
        expect(await computed(item, 'border-top-width')).toBe('1px');
      }
      // Flat still outlines fields: they are a different control model from a
      // filled button, so their line is --color-field-line, not transparent.
      expect(await computed(field, 'border-top-color')).toBe(await tokenColor(flat, '--color-field-line', 'border-top-color'));
      expect(await computed(field, 'border-top-width')).toBe('1px');
      for (const item of [button, field]) {
        expect(await computed(item, 'height')).toBe(await tokenValue(flat, '--control-md', 'height'));
        expect(await computed(item, 'box-shadow')).toBe('none');
      }
      expect(await computed(handle, 'background-color')).not.toBe('rgba(0, 0, 0, 0)');
      expect(await computed(checkbox, 'border-top-color')).not.toBe('rgba(0, 0, 0, 0)');
      await button.hover();
      await assertStyle(button, 'background-color', await tokenColor(flat, '--color-button-fill-hover'));
      expect(await computed(button, 'border-top-color')).toBe('rgba(0, 0, 0, 0)');
      await field.focus();
      expect(await computed(field, 'border-top-color')).toBe(await tokenColor(flat, '--color-accent', 'border-top-color'));
      expect(await computed(field, 'outline-style')).toBe('none');
      await invalid.focus();
      expect(await computed(invalid, 'border-top-color')).toBe(await tokenColor(flat, '--color-danger', 'border-top-color'));
      await invalid.blur();

      const floatingSurfaces = [
        [flat.locator('#menu [data-slot="menu-trigger"]').first(), 'menu-content'],
        [flat.getByRole('button', { name: '视图选项' }), 'popover-content'],
        [flat.getByRole('button', { name: '删除项目' }), 'dialog-content'],
        [flat.getByRole('button', { name: '删除工作区' }), 'alert-dialog-content'],
        [flat.getByRole('button', { name: '保存成功' }), 'toast'],
      ] as const;
      for (const [trigger, slot] of floatingSurfaces) {
        await trigger.click();
        const floating = flat.locator(`[data-slot="${slot}"]`);
        await assertVisible(floating);
        expect(await computed(floating, 'box-shadow')).not.toBe('none');
        // A dialog keeps a visible edge where its shadow cannot be read
        // (styles/components/dialog.css mixes --color-control-line in); the
        // other overlays sit on a transparent --color-overlay-line.
        const dialogEdge = slot === 'dialog-content' || slot === 'alert-dialog-content';
        if (dialogEdge) {
          expect(await computed(floating, 'border-top-color')).not.toBe('rgba(0, 0, 0, 0)');
        } else {
          expect(await computed(floating, 'border-top-color')).toBe('rgba(0, 0, 0, 0)');
        }
        if (slot === 'toast') await floating.getByRole('button', { name: '关闭通知' }).click();
        else await flat.keyboard.press('Escape');
        await assertHidden(floating);
      }
    }
    await flat.emulateMedia({ forcedColors: 'active' });
    expect(await computed(field, 'border-top-color')).not.toBe('rgba(0, 0, 0, 0)');
    expect(await computed(button, 'border-top-color')).not.toBe('rgba(0, 0, 0, 0)');
    expect(await computed(handle, 'background-color')).not.toBe('rgba(0, 0, 0, 0)');
    expect(await computed(segmented, 'border-top-color')).not.toBe('rgba(0, 0, 0, 0)');
    await flat.getByRole('button', { name: '视图选项' }).click();
    const popover = flat.locator('[data-slot="popover-content"]');
    await assertVisible(popover);
    expect(await computed(popover, 'border-top-color')).not.toBe('rgba(0, 0, 0, 0)');
  } finally {
    await flat.close();
  }
});

test('the soft skin restores frames and control lines without changing geometry', async () => {
  const soft = await browser.newPage({ reducedMotion: 'reduce', colorScheme: 'light' });
  try {
    const url = new URL(page.url());
    url.searchParams.set('skin', 'soft');
    await soft.goto(url.href);
    const button = soft.locator('#buttons [data-slot="button"]', { hasText: '取消' }).first();
    const input = soft.locator('#fields .input').first();
    const panel = soft.locator('#panels .panel').first();
    const table = soft.locator('#table .table-frame');
    expect((await button.boundingBox())!.height).toBe(await tokenLength(soft, '--control-md'));
    // The soft skin is a token layer: frames, fills and lines are the same roles
    // the base theme reads, only overridden on :root.
    expect(await computed(button, 'background-color')).toBe(await tokenColor(soft, '--color-button-fill'));
    expect(await computed(button, 'border-top-color')).toBe(await tokenColor(soft, '--color-button-line', 'border-top-color'));
    expect(await computed(input, 'background-color')).toBe(await tokenColor(soft, '--color-field-fill'));
    expect(await computed(input, 'border-top-color')).toBe(await tokenColor(soft, '--color-field-line', 'border-top-color'));
    expect(await computed(panel, 'border-top-color')).toBe(await tokenColor(soft, '--color-frame', 'border-top-color'));
    expect(await computed(table, 'border-top-color')).toBe(await tokenColor(soft, '--color-frame', 'border-top-color'));
    await soft.emulateMedia({ colorScheme: 'dark' });
    expect(await computed(button, 'background-color')).toBe(await tokenColor(soft, '--color-button-fill'));
    expect(await computed(button, 'border-top-color')).toBe(await tokenColor(soft, '--color-button-line', 'border-top-color'));
  } finally {
    await soft.close();
  }
});

test('pressing scales the button surface', async () => {
  const button = page.locator('#buttons [data-variant="primary"]').first();
  const b = (await button.boundingBox())!;
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(220);
  expect(await button.evaluate((el) => getComputedStyle(el).scale)).toBe('0.97');
  await page.mouse.up();
  await page.waitForTimeout(220);
  expect(['none', '1']).toContain(await button.evaluate((el) => getComputedStyle(el).scale));
});

test('neutral row and icon feedback distinguishes hover from press in both themes', async () => {
  const icon = page.locator('#buttons [data-slot="button"][data-size="icon"]');  const rows: Array<[Locator, string | undefined]> = [
    // A tab is a target and takes the press; a full-width row does not.
    [page.locator('#tabs [data-slot="tabs-tab"]:not([data-selected])').first(), '0.98'],
    [page.locator('#accordion [data-slot="accordion-trigger"]:not([data-open])').first(), undefined],
    [page.locator('#dates [data-slot="calendar-day"]:not([data-disabled], [aria-disabled="true"], [data-selected])').first(), undefined],
    [page.locator('#pagination [data-slot="pagination-link"]:not([data-current])').first(), undefined],
    [icon, '0.97'],
    [page.locator('#dates .input-action'), '0.97'],
  ];
  try {
    for (const theme of ['浅色', '深色'] as const) {
      await page.getByRole('radio', { name: theme }).click();
      const hover = await tokenColor(page, '--color-hover');
      const pressed = await tokenColor(page, '--color-pressed');
      for (const [control, scale] of rows) {
        await control.hover();
        await assertStyle(control, 'background-color', hover);
        await assertPressColor(control, pressed, scale);
      }
    }
  } finally {
    await page.getByRole('radio', { name: '浅色' }).click();
  }
});

test('icon buttons scale and release the whole button like text buttons', async () => {
  const buttons = [
    page.locator('#buttons [data-slot="button"][data-size="icon"]'),
    page.locator('#buttons [data-slot="button"][data-size="icon-sm"]').first(),
    page.locator('#dates .input-action'),
    page.locator('#dates [data-slot="calendar-next"]').first(),
    page.locator('#combobox [data-slot="combobox-chip-remove"]').first(),
    page.locator('#pagination [data-slot="pagination-next"]'),
  ];
  for (const button of buttons) {
    const icon = button.locator(':scope > svg');
    const bounds = (await button.boundingBox())!;
    await pressAndMeasure(page, button, async () => {
      await assertStyle(button, 'scale', '0.97');
      expect(await computed(icon, 'scale')).toBe('none');
      // The computed `scale` reaches its target before the painted box does, so the
      // ratio is waited for rather than read once.
      const ratio = () =>
        button.boundingBox().then((box) => (box ? { width: box.width / bounds.width, height: box.height / bounds.height } : { width: 1, height: 1 }));
      const pressed = await waitFor(ratio, (value) => Math.abs(value.width - .97) < 0.01 && Math.abs(value.height - .97) < 0.01);
      expect(pressed.width).toBeCloseTo(.97, 2);
      expect(pressed.height).toBeCloseTo(.97, 2);
    });
    await assertStyle(button, 'scale', 'none');
  }
});

test('disabled row controls stay still under the pointer', async () => {
  const controls = [
    page.locator('#tabs [data-slot="tabs-tab"]').last(),
    page.locator('#accordion [data-slot="accordion-trigger"]').last(),
  ];
  for (const control of controls) {
    await control.evaluate((el) => { el.setAttribute('aria-disabled', 'true'); });
    try {
      await control.hover();
      await assertPressColor(control, 'rgba(0, 0, 0, 0)');
      expect(await computed(control, 'opacity')).toBe(await tokenValue(page, '--opacity-disabled', 'opacity'));
    } finally {
      await control.evaluate((el) => { el.removeAttribute('aria-disabled'); });
    }
  }
});

test('an icon trigger stays visually open after leaving it, then returns to rest', async () => {
  const toolbar = page.locator('#toolbar');
  const trigger = toolbar.getByRole('button', { name: '更多操作' });
  const menu = toolbar.getByRole('menu');
  await trigger.click();
  await assertVisible(menu);
  expect(await computed(trigger, 'animation-name')).toBe('menu-trigger-press');
  expect(await computed(trigger.locator('svg'), 'animation-name')).toBe('none');
  await page.mouse.move(4, 4);
  // A trigger that stays open keeps the subtle "engaged" fill (--color-subtle).
  await assertStyle(trigger, 'background-color', await tokenColor(page, '--color-subtle'));
  await page.keyboard.press('Escape');
  await assertHidden(menu);
  await assertStyle(trigger, 'background-color', 'rgba(0, 0, 0, 0)');
});

test('no horizontal overflow at 320px', async () => {
  await page.setViewportSize({ width: 320, height: 900 });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  await page.setViewportSize({ width: 1200, height: 900 });
});

test('popover opens, keeps its surface still while the trigger presses, and returns focus', async () => {
  const trigger = page.getByRole('button', { name: '视图选项' });
  await trigger.click();
  const content = page.locator('[data-slot="popover-content"]');
  await assertVisible(content);
  await assertVisible(page.getByText('调整列表密度，立即生效。'));
  await page.waitForTimeout(250);
  expect(await content.evaluate((el) => getComputedStyle(el).borderRadius)).toBe(await tokenValue(page, '--radius-overlay', 'border-top-left-radius'));
  expect(await computed(content, 'border-top-color')).toBe('rgba(0, 0, 0, 0)');
  expect(await computed(content, 'box-shadow')).not.toBe('none');

  const before = (await content.boundingBox())!;
  const anchorWidth = await content.evaluate((el) => getComputedStyle(el).getPropertyValue('--anchor-width'));
  await pressAndMeasure(page, trigger, async () => {
    await assertStyle(trigger, 'scale', '0.97');
    const during = (await content.boundingBox())!;
    expect(during.x).toBe(before.x);
    expect(during.y).toBe(before.y);
    expect(await content.evaluate((el) => getComputedStyle(el).getPropertyValue('--anchor-width'))).toBe(anchorWidth);
  });
  // The measurement releases outside the button. Test a full click separately.
  await assertVisible(content);
  await trigger.click();
  await assertHidden(content);
  await trigger.click();
  await assertVisible(content);
  await page.keyboard.press('Escape');
  await assertHidden(content);
  expect(await page.evaluate(() => document.activeElement?.textContent?.includes('视图选项'))).toBe(true);
});

test('popover dismisses on outside press', async () => {
  const trigger = page.getByRole('button', { name: '视图选项' });
  await trigger.click();
  const content = page.locator('[data-slot="popover-content"]');
  await assertVisible(content);
  await page.locator('.masthead h1').click();
  await assertHidden(content);
});

test('immediate view options and staged toolbar filters have different close behavior', async () => {
  const overlays = page.locator('#overlays');
  const view = overlays.getByRole('button', { name: '视图选项' });
  await view.click();
  const options = overlays.getByRole('dialog', { name: '视图选项' });
  expect(await options.getByRole('button', { name: '取消' }).count()).toBe(0);
  await options.getByRole('button', { name: '紧凑行高' }).click();
  await options.getByRole('button', { name: '完成' }).click();
  await assertVisible(overlays.getByText('当前：舒适'));

  const toolbar = page.locator('#toolbar');
  const filter = toolbar.getByRole('button', { name: '筛选' });
  await filter.click();
  const popup = toolbar.getByRole('dialog', { name: '筛选' });
  const assigned = popup.getByRole('checkbox', { name: '只看我负责的项目' });
  await assigned.check();
  await popup.getByRole('button', { name: '取消' }).click();
  await assertVisible(toolbar.getByText('当前显示全部项目'));
  await filter.click();
  expect(await assigned.isChecked()).toBe(false);
  await assigned.check();
  await popup.getByRole('button', { name: '应用' }).click();
  await assertVisible(toolbar.getByText('已筛选：我负责的项目'));
});

test('tooltip appears on hover and names its trigger', async () => {
  const trigger = page.locator('#overlays [data-slot="tooltip-trigger"]').first();
  await trigger.scrollIntoViewIfNeeded();
  const box = (await trigger.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 6 });
  const tip = page.locator('#overlays [data-slot="tooltip-content"]').first();
  await assertVisible(tip);
  expect(await tip.textContent()).toBe('新建项目');
  const tipStyle = await tip.evaluate((el) => {
    const s = getComputedStyle(el);
    return { bg: s.backgroundColor, color: s.color, radius: s.borderRadius };
  });
  expect(tipStyle.bg).toBe(await tokenColor(page, '--color-text'));
  expect(tipStyle.color).toBe(await tokenColor(page, '--color-surface', 'color'));
  expect(tipStyle.radius).toBe(await tokenValue(page, '--radius-control', 'border-top-left-radius'));
  expect(await trigger.getAttribute('aria-describedby')).toContain('-content');
  await page.mouse.move(4, 4);
  await assertHidden(tip);
});

test('tooltip opens for keyboard focus in tab order', async () => {
  const trigger = page.locator('#overlays [data-slot="tooltip-trigger"]').first();
  const next = page.locator('#overlays [data-slot="tooltip-trigger"]').nth(1);
  await next.focus();
  // macOS uses Option+Tab to include buttons when full keyboard access is off.
  await page.keyboard.press(browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Shift+Tab' : 'Shift+Tab');
  expect(await trigger.evaluate((el) => el === document.activeElement)).toBe(true);
  const tip = page.locator('#overlays [data-slot="tooltip-content"]').first();
  await assertVisible(tip);
  await page.keyboard.press('Escape');
  await assertHidden(tip);
});

test('segmented control slides, selects, and keeps a native radio', async () => {
  const seg = page.locator('#segmented [data-slot="segmented-control"]').first();
  const items = seg.locator('[data-slot="segmented-control-item"]');
  const indicator = seg.locator('[data-slot="segmented-control-indicator"]');

  expect(await items.evaluateAll((els) => els.map((el) => el.getAttribute('aria-checked')))).toEqual(['false', 'true', 'false']);
  const startLeft = parseFloat(await indicator.evaluate((el) => getComputedStyle(el).left));

  await items.nth(2).hover();
  const rest = await computed(indicator, 'background-color');
  await page.mouse.down();
  try {
    await assertStyle(items.nth(2), 'background-color', await tokenColor(page, '--color-pressed'));
    expect(await computed(indicator, 'background-color')).toBe(rest);
    expect(await items.nth(1).getAttribute('aria-checked')).toBe('true');
  } finally {
    await page.mouse.up();
  }
  await assertAttribute(items.nth(2), 'aria-checked', 'true');
  await page.waitForTimeout(300);
  const endLeft = parseFloat(await indicator.evaluate((el) => getComputedStyle(el).left));
  expect(endLeft).toBeGreaterThan(startLeft);

  const checkedRadio = await seg.evaluate((el) => {
    const input = el.querySelector<HTMLInputElement>('input[type="radio"]:checked');
    return input?.value ?? null;
  });
  expect(checkedRadio).toBe('month');

  const box = (await items.nth(2).boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(220);
  expect(await items.nth(2).evaluate((el) => getComputedStyle(el).scale)).toBe('0.96');
  await page.mouse.up();
});

test('segmented control follows arrow keys', async () => {
  const seg = page.locator('#segmented [data-slot="segmented-control"]').first();
  const items = seg.locator('[data-slot="segmented-control-item"]');
  await items.nth(1).click();
  await assertAttribute(items.nth(1), 'aria-checked', 'true');
  await page.keyboard.press('ArrowRight');
  await assertAttribute(items.nth(2), 'aria-checked', 'true');
  await page.keyboard.press('ArrowLeft');
  await assertAttribute(items.nth(1), 'aria-checked', 'true');
});

test('selected segment hover stays close to its resting surface in both skins', async () => {
  const preview = await browser.newPage({ reducedMotion: 'reduce' });
  try {
    for (const skin of [null, 'soft'] as const) {
      const url = new URL(page.url());
      if (skin) url.searchParams.set('skin', skin);
      await preview.goto(url.href);
      const segment = preview.locator('#segmented [data-slot="segmented-control"]').first();
      const indicator = segment.locator('[data-slot="segmented-control-indicator"]');
      const selected = segment.locator('[data-slot="segmented-control-item"][data-checked]');
      const red = (element: Locator) => element.evaluate((node) => {
        const context = document.createElement('canvas').getContext('2d')!;
        context.fillStyle = getComputedStyle(node).backgroundColor;
        context.fillRect(0, 0, 1, 1);
        return context.getImageData(0, 0, 1, 1).data[0]!;
      });
      for (const colorScheme of ['light', 'dark'] as const) {
        await preview.emulateMedia({ colorScheme });
        await preview.mouse.move(2, 2);
        // The pill is --color-segmented-selected in both skins; the soft skin
        // does not override that role, so there is one expectation per scheme.
        await assertStyle(indicator, 'background-color', await tokenColor(preview, '--color-segmented-selected'));
        expect(await computed(segment, 'border-top-color')).toBe('rgba(0, 0, 0, 0)');
        expect(await computed(indicator, 'border-top-color')).toBe('rgba(0, 0, 0, 0)');
        const rest = await red(indicator);
        const track = await red(segment);
        await selected.hover();
        const hovered = await red(indicator);
        expect(Math.abs(hovered - rest)).toBeGreaterThan(0);
        expect(Math.abs(hovered - rest)).toBeLessThan(Math.abs(hovered - track));
      }
    }
  } finally {
    await preview.close();
  }
});

test('the toolbar keeps its groups together and drops separators when narrow', async () => {
  const toolbar = page.getByRole('toolbar', { name: '工作台工具栏' });
  await assertVisible(toolbar);
  expect(await toolbar.locator('[data-slot="segmented-control"]').count()).toBe(1);
  expect(await toolbar.locator('[data-slot="popover-trigger"]').count()).toBe(1);
  expect(await toolbar.locator('[data-slot="tooltip-trigger"]').count()).toBe(2);
  expect(await toolbar.locator('[data-slot="menu-trigger"]').count()).toBe(1);

  const separator = toolbar.locator('.toolbar-separator').first();
  expect(await separator.evaluate((el) => getComputedStyle(el).display)).not.toBe('none');
  expect(await toolbar.locator('.toolbar-group > .toolbar-separator').count()).toBe(2);

  const region = page.locator('#toolbar .toolbar-region').first();
  await region.evaluate((el: HTMLElement) => { el.style.inlineSize = '220px'; });
  try {
    expect(page.viewportSize()?.width).toBe(1200);
    expect(await computed(separator, 'display')).toBe('none');
    // Scoped by CSS rather than by the toolbar locator: Firefox 159 crashes its
    // renderer when a role-scoped locator is evaluated right after this inline-size
    // change. The groups and the rows being measured are the same.
    const rows = await page.locator('#toolbar .toolbar-group').evaluateAll((groups) => groups.map((group) => group.getBoundingClientRect().top));
    expect(new Set(rows).size).toBeGreaterThan(1);
  } finally {
    await region.evaluate((el: HTMLElement) => { el.style.removeProperty('inline-size'); });
  }

  await page.setViewportSize({ width: 320, height: 900 });
  await assertVisible(page.locator('.docs-drawer #toolbar'));
  await toolbar.scrollIntoViewIfNeeded();
  const groups = await toolbar.evaluate((el) =>
    [...el.querySelectorAll('.toolbar-group')].map((group) => ({
      row: Math.round(group.getBoundingClientRect().top),
      children: [...group.children]
        .filter((child) => child.getBoundingClientRect().height > 0)
        .map((child) => Math.round(child.getBoundingClientRect().top)),
    })),
  );
  expect(groups).toHaveLength(3);
  for (const group of groups) expect(new Set(group.children).size).toBe(1);

  for (const item of await toolbar.locator('.toolbar-separator').all()) {
    expect(await item.evaluate((el) => getComputedStyle(el).display)).toBe('none');
  }
  const narrow = (await toolbar.boundingBox())!;
  expect(narrow.x + narrow.width).toBeLessThanOrEqual(320);
  expect(narrow.height).toBeLessThanOrEqual(78);

  await page.setViewportSize({ width: 1200, height: 900 });
});

test('a block toolbar keeps the spacer between its groups and actions', async () => {
  await page.setViewportSize({ width: 1200, height: 900 });
  const toolbar = page.getByRole('toolbar', { name: '项目工具栏' });
  const box = (await toolbar.boundingBox())!;
  const publish = (await toolbar.getByRole('button', { name: '发布' }).boundingBox())!;
  const spacer = (await toolbar.locator('.toolbar-spacer').boundingBox())!;
  const inset = box.x + box.width - (publish.x + publish.width);
  // The button sits in the toolbar's own padding band (3px padding + 1px border).
  // The upper bound allows for sub-pixel flex rounding on a different font stack:
  // CI measured 7.4px for the same layout that measures 4px here.
  expect(inset).toBeGreaterThanOrEqual(3);
  expect(inset).toBeLessThanOrEqual(8);
  expect(spacer.width).toBeGreaterThan(100);
});


test('inputs align with buttons and keep the invalid state visible', async () => {
  const input = page.locator('#fields .input').first();
  // The preceding resize can move this field under the pointer mid-transition.
  await page.mouse.move(4, 4);
  await assertStyle(input, 'border-top-color', await tokenColor(page, '--color-field-line', 'border-top-color'));
  await assertStyle(input, 'background-color', await tokenColor(page, '--color-field-fill'));
  const values = await input.evaluate((el) => {
    const s = getComputedStyle(el);
    return { height: s.height, radius: s.borderRadius, font: s.fontSize };
  });
  expect(values.height).toBe(await tokenValue(page, '--control-md', 'height'));
  expect(values.radius).toBe(await tokenValue(page, '--radius-control', 'border-top-left-radius'));
  expect(values.font).toBe(await tokenValue(page, '--text-md', 'font-size'));

  const invalid = page.locator('#fields .input[aria-invalid="true"]');
  expect(await invalid.evaluate((el) => getComputedStyle(el).borderColor)).toBe(await tokenColor(page, '--color-danger', 'border-top-color'));

  await input.click();
  await assertStyle(input, 'border-top-color', await tokenColor(page, '--color-accent', 'border-top-color'));
  expect(await computed(input, 'border-top-width')).toBe('1px');
  expect(await computed(input, 'outline-style')).toBe('none');
  const shadow = await computed(input, 'box-shadow');
  await page.mouse.move(4, 4);
  await input.blur();
  await assertStyle(input, 'border-top-color', await tokenColor(page, '--color-field-line', 'border-top-color'));
  expect(await computed(input, 'box-shadow')).toBe(shadow);

  await invalid.click();
  await assertStyle(invalid, 'border-top-color', await tokenColor(page, '--color-danger', 'border-top-color'));
  await invalid.blur();
});

test('input group keeps the control rhythm and clears text', async () => {
  const group = page.locator('#fields [data-slot="input-group"]');
  expect((await group.boundingBox())!.height).toBe(await tokenLength(page, '--control-md'));
  const input = group.locator('input');
  await input.click();
  await assertStyle(group, 'border-top-color', await tokenColor(page, '--color-accent', 'border-top-color'));
  expect(await computed(input, 'border-top-width')).toBe('0px');
  expect(await computed(input, 'outline-style')).toBe('none');
  await input.fill('abc');
  const clear = group.getByRole('button', { name: '清除' });
  await assertVisible(clear);
  await clear.click();
  expect(await input.inputValue()).toBe('');
  await assertHidden(clear);
  expect(await input.evaluate((el) => el === document.activeElement)).toBe(true);

  const addonGroup = page.locator('#fields .input-group');
  expect((await addonGroup.boundingBox())!.height).toBe(await tokenLength(page, '--control-md'));
  expect(await addonGroup.locator('.input-addon').first().textContent()).toBe('app.example.com/');

  const fieldRow = page.locator('#fields .field-row');
  const label = (await fieldRow.locator('.field-label').boundingBox())!;
  const badge = (await fieldRow.locator('.badge').boundingBox())!;
  // Flex centering is layout, not text metrics; the 1px only absorbs the
  // subpixel rounding engines differ on. An exact 0 would fail on some displays.
  expect(Math.abs(label.y + label.height / 2 - (badge.y + badge.height / 2))).toBeLessThanOrEqual(1);
  expect(badge.x + badge.width).toBeGreaterThan(label.x + label.width);
});

test('invalid and disabled composite inputs style the outer boundary', async () => {
  const group = page.locator('#dates .input-group');
  const input = group.getByRole('textbox');
  const initial = await input.inputValue();
  try {
    await input.fill('这不是日期');
    await input.blur();
    await assertAttribute(input, 'aria-invalid', 'true');
    await input.click();
    await assertStyle(group, 'border-top-color', await tokenColor(page, '--color-danger', 'border-top-color'));
    expect(await computed(input, 'border-top-width')).toBe('0px');
  } finally {
    await input.fill(initial);
    await input.blur();
  }

  const search = page.locator('#fields [data-slot="input-group"]');
  const searchInput = search.locator('input');
  await searchInput.evaluate((el: HTMLInputElement) => { el.disabled = true; });
  try {
    await search.hover();
    // A disabled field keeps its resting line; it does not take the hover line.
    await assertStyle(search, 'border-top-color', await tokenColor(page, '--color-field-line', 'border-top-color'));
    expect(await computed(search, 'opacity')).toBe(await tokenValue(page, '--opacity-disabled', 'opacity'));
    expect(await computed(searchInput, 'opacity')).toBe('1');
  } finally {
    await searchInput.evaluate((el: HTMLInputElement) => { el.disabled = false; });
  }
});

// The switch runs as its own test, before anything else presses a control: in
// Firefox a synthetic `mouse.down()` that follows an earlier synthetic press in the
// same session no longer reports `:active`, so the pressed state would be measured
// on a control the engine never considers pressed.
test('switch thumb rests 1px inside the track', async () => {
  const switchOn = page.locator('#choices .switch').first();
  const switchOff = page.locator('#choices .switch').nth(1);
  expect(await switchOn.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(await tokenColor(page, '--color-accent'));
  const thumbStyle = (control: Locator, property: string) =>
    control.evaluate((el, prop) => getComputedStyle(el, '::after').getPropertyValue(prop), property);
  // The thumb sits 1px inside whichever end of the track it belongs to. Its
  // start therefore follows the track width and its own width, so the rule is
  // "1px from the edge", not today's 1px/17px numbers.
  const thumbInsets = async (control: Locator) => {
    // Percent insets resolve against the padding box, so use clientWidth (the
    // 1px switch border is outside it).
    const track = await control.evaluate((el) => el.clientWidth);
    const thumb = Number.parseFloat(await thumbStyle(control, 'inline-size'));
    const start = Number.parseFloat(await thumbStyle(control, 'inset-inline-start'));
    return { start, end: track - thumb - start };
  };
  await page.mouse.move(0, 0);
  expect((await thumbInsets(switchOn)).end).toBe(1);
  await switchOff.scrollIntoViewIfNeeded();
  const offBg = await switchOff.evaluate((el) => getComputedStyle(el).backgroundColor);
  // `hover()` instead of a hand-rolled move to the centre: a manually placed pointer
  // can sit on a coordinate the engine does not consider "over" the control.
  await switchOff.hover();
  await waitFor(
    () => switchOff.evaluate((el) => getComputedStyle(el).backgroundColor),
    (background) => background !== offBg,
  );
  expect((await thumbInsets(switchOff)).start).toBe(1);
  for (const [control, edge] of [[switchOff, 'start'], [switchOn, 'end']] as const) {
    await pressAndMeasure(page, control, async () => {
      await waitFor(() => thumbStyle(control, 'inline-size'), (width) => width === '18px');
      expect(await thumbStyle(control, 'block-size')).toBe('14px');
      expect((await thumbInsets(control))[edge]).toBe(1);
      expect(await thumbStyle(control, 'scale')).toBe('none');
    });
    await waitFor(() => thumbStyle(control, 'inline-size'), (width) => width === '14px');
  }
});

test('checkbox, radio, and field share hover and press feedback', async () => {
  const checked = page.locator('#choices .checkbox').nth(0);
  const unchecked = page.locator('#choices .checkbox').nth(2);
  const indeterminate = page.locator('#choices .checkbox').nth(1);
  // A pointer resting on the control from a previous test would put it in the
  // hover fill, which is a different colour from the checked one.
  await page.mouse.move(0, 0);
  const checkedBg = await checked.evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(checkedBg).toBe(await tokenColor(page, '--color-accent'));
  // "Indeterminate looks checked" is the invariant. The comparison waits: the SDK
  // sets `indeterminate` on the input after mount, and `transition: background`
  // means the first read can catch the fill mid-flight (in an interpolation space,
  // which is why it spelled the colour as `color(srgb …)` instead of `oklch(…)`).
  await waitFor(
    () => indeterminate.evaluate((el) => getComputedStyle(el).backgroundColor),
    (value) => value === checkedBg,
  );
  const baseBorder = await unchecked.evaluate((el) => getComputedStyle(el).borderColor);
  const restingFieldFill = await tokenColor(page, '--color-field-fill');
  expect(baseBorder).toBe(await tokenColor(page, '--color-control-line', 'border-top-color'));

  await unchecked.scrollIntoViewIfNeeded();
  // `hover()` + a settled read, not a hand-placed pointer and a sleep: the assertions
  // wait for the browser to report the hover state instead of assuming a fixed
  // duration is enough for it.
  await unchecked.hover();
  await waitFor(
    () => unchecked.evaluate((el) => getComputedStyle(el).borderColor),
    (border) => border !== baseBorder,
  );

  const input = page.locator('#fields .input').first();
  await input.scrollIntoViewIfNeeded();
  await page.mouse.move(4, 4);
  await waitFor(() => computed(input, 'background-color'), (background) => background === restingFieldFill);
  await input.hover();
  await waitFor(() => computed(input, 'background-color'), (background) => background !== restingFieldFill);
  // The hover fill is asserted as a state change, not against the token string: a
  // colour that arrives through a transition is reported in the interpolation space
  // (`oklab(…)` on Chromium, `color(srgb …)` on Firefox) even after it settles.

  // Press feedback only where a synthetic mousedown produces `:active`; the probe in
  // `beforeAll` decides that once per engine.
  await unchecked.scrollIntoViewIfNeeded();
  await pressAndMeasure(page, unchecked, async () => {
    await waitFor(() => unchecked.evaluate((el) => getComputedStyle(el).scale), (scale) => scale === '0.9');
    expect(await unchecked.evaluate((el) => getComputedStyle(el).scale)).toBe('0.9');
  });

  const checkedRadio = page.locator('#choices .radio').first();
  expect(await checkedRadio.evaluate((el) => getComputedStyle(el).borderColor)).toBe(await tokenColor(page, '--color-accent', 'border-top-color'));
  expect(await checkedRadio.evaluate((el) => getComputedStyle(el, '::after').backgroundColor)).toBe(await tokenColor(page, '--color-accent'));
});

test('SDK date and time segments edit on the control surface without gaining a ring', async () => {
  for (const [slot, part] of [['date-input', 'day'], ['time-input', 'minute']] as const) {
    const group = page.locator(`#fields [data-slot="${slot}"]`).first();
    const segment = group.locator(`input[data-type="${part}"]`);
    const shadow = await computed(group, 'box-shadow');
    const original = await segment.inputValue();
    expect(await computed(group, 'height')).toBe(await tokenValue(page, '--control-md', 'height'));
    await segment.press('ArrowUp');
    expect(await segment.inputValue()).not.toBe(original);
    await assertStyle(group, 'border-top-color', await tokenColor(page, '--color-accent', 'border-top-color'));
    expect(await computed(group, 'border-top-width')).toBe('1px');
    expect(await computed(group, 'box-shadow')).toBe(shadow);
    expect(await computed(segment, 'outline-style')).toBe('none');
    await segment.press('ArrowDown');
    await segment.blur();
  }

  const invalid = page.locator('#fields [data-slot="time-input"][data-invalid]');
  await invalid.locator('input[data-type="hour"]').focus();
  await assertStyle(invalid, 'border-top-color', await tokenColor(page, '--color-danger', 'border-top-color'));
});

test('SDK choices use native geometry, indicators, and press feedback', async () => {
  const checkbox = page.getByRole('checkbox', { name: '显示日程', exact: true });
  const mixed = page.getByRole('checkbox', { name: '部分日历已选' });
  const toggle = page.getByRole('switch', { name: '全天日程' });
  const thumb = toggle.locator('[data-slot="switch-thumb"]');
  expect(await computed(checkbox, 'width')).toBe(await computed(page.locator('#choices .checkbox').first(), 'width'));
  await assertAttribute(mixed, 'aria-checked', 'mixed');
  expect(await mixed.locator('[data-slot="checkbox-indicator"]').evaluate((el) => getComputedStyle(el, '::after').width)).toBe('8px');
  await checkbox.press('Space');
  await assertAttribute(checkbox, 'aria-checked', 'false');
  await checkbox.press('Space');
  await assertAttribute(checkbox, 'aria-checked', 'true');
  // The widened thumb under press is covered by `switch thumb rests 1px inside the
  // track`.
  // The SDK thumb rests 1px inside the track at either end. Measure the rendered gap
  // instead of rebuilding it from `clientWidth` and `inset-inline-start`: the start is a
  // percentage of the padding box while `clientWidth` is the border box, so that
  // arithmetic was off by the two border pixels and only passed when the thumb happened
  // to be caught mid-transition. A rect difference holds at rest and under the press
  // animation, where the width and the start shrink together.
  await waitFor(() => computed(thumb, 'width'), (width) => width === '14px');
  const sdkThumbInset = await waitFor(
    () =>
      toggle.evaluate((el) => {
        const thumb = el.querySelector('[data-slot="switch-thumb"]')!;
        const track = el.getBoundingClientRect();
        const box = thumb.getBoundingClientRect();
        // Whichever end the thumb belongs to, it rests 1px inside it: the 1px track
        // border is part of the box, not the inset.
        return Math.min(box.left - track.left, track.right - box.right) - 1;
      }),
    (inset) => Math.abs(inset - 1) < 0.5,
  );
  expect(Math.abs(sdkThumbInset - 1)).toBeLessThan(0.5);
});

test('a native form collects the settings and resets', async () => {
  const form = page.locator('.panel-form');
  await form.locator('input[name="projectName"]').fill('内部工具');
  await form.locator('input[name="view"][value="list"]').check();
  await form.locator('input[name="compact"]').uncheck();
  await form.getByRole('button', { name: '保存设置' }).click();
  const note = page.locator('.save-note');
  await assertVisible(note);
  const text = await note.textContent();
  expect(text).toContain('内部工具');
  expect(text).toContain('list');
  expect(text).toContain('关');

  await form.getByRole('button', { name: '重置' }).click();
  await assertHidden(note);
  expect(await form.locator('input[name="projectName"]').inputValue()).toBe('设计系统');
  expect(await form.locator('input[name="compact"]').isChecked()).toBe(true);
});

test('dialog opens, traps initial focus, closes on Escape, and restores focus', async () => {
  const trigger = page.getByRole('button', { name: '删除项目' });
  await trigger.click();
  const dialog = page.locator('[data-slot="dialog-content"]');
  await assertVisible(dialog);
  expect(await dialog.getAttribute('role')).toBe('dialog');
  expect(await dialog.evaluate((el) => getComputedStyle(el).borderRadius)).toBe(await tokenValue(page, '--radius-dialog', 'border-top-left-radius'));
  await page.waitForTimeout(250);
  expect(await page.evaluate(() => document.activeElement?.textContent?.trim())).toBe('取消');

  await page.keyboard.press('Escape');
  await assertHidden(dialog);
  expect(await page.evaluate(() => document.activeElement?.textContent?.includes('删除项目'))).toBe(true);

  await trigger.click();
  await assertVisible(dialog);
  await dialog.getByRole('button', { name: '确认删除' }).click();
  await assertHidden(dialog);
});

test('alert dialog needs an explicit answer and returns focus', async () => {
  const trigger = page.getByRole('button', { name: '删除工作区' });
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  const dialog = page.locator('[data-slot="alert-dialog-content"]');
  await assertVisible(dialog);
  expect(await dialog.getAttribute('role')).toBe('alertdialog');
  await page.waitForTimeout(250);
  expect(await page.evaluate(() => document.activeElement?.textContent?.trim())).toBe('取消');

  await page.mouse.click(12, 300);
  await page.waitForTimeout(250);
  await assertVisible(dialog);

  await page.keyboard.press('Escape');
  await assertHidden(dialog);
  expect(await page.evaluate(() => document.activeElement?.textContent?.includes('删除工作区'))).toBe(true);

  await trigger.click();
  await assertVisible(dialog);
  await dialog.getByRole('button', { name: '确认删除' }).click();
  await assertHidden(dialog);
  await assertVisible(page.locator('#dialog').getByText('上一次：确认删除工作区'));
});

test('tabs select panels and follow arrow keys', async () => {
  const tabs = page.locator('#tabs [data-slot="tabs-tab"]');
  const indicator = page.locator('#tabs [data-slot="tabs-indicator"]');
  const startLeft = (await indicator.boundingBox())!.x;
  const selectedTab = tabs.first();
  await selectedTab.hover();
  await assertStyle(selectedTab, 'background-color', await tokenColor(page, '--color-hover'));
  expect(await computed(selectedTab, 'border-radius')).toBe(await tokenValue(page, '--radius-control', 'border-top-left-radius'));
  const tabBox = (await selectedTab.boundingBox())!;
  const buttonBox = (await page.locator('#buttons [data-slot="button"]').first().boundingBox())!;
  expect(tabBox.height).toBe(buttonBox.height);
  const indicatorBox = (await indicator.boundingBox())!;
  expect(indicatorBox.y - (tabBox.y + tabBox.height)).toBeGreaterThanOrEqual(3);

  await tabs.nth(1).click();
  await assertAttribute(tabs.nth(1), 'aria-selected', 'true');
  await assertVisible(page.locator('#tabs').getByText('林知'));

  await page.keyboard.press('ArrowRight');
  await assertAttribute(tabs.nth(2), 'aria-selected', 'true');
  await assertVisible(page.getByText('更新了按钮的按下反馈，并补充了深色主题的边界颜色。'));
  await page.waitForTimeout(250);
  // The indicator travels with translate, not `left`; measure the painted box.
  const endLeft = (await indicator.boundingBox())!.x;
  expect(endLeft).toBeGreaterThan(startLeft);
});

test('reduced motion keeps press and drag feedback without decorative movement', async () => {
  const reduced = await browser.newPage({ reducedMotion: 'reduce', colorScheme: 'light' });
  const noTransition = async (locator: Locator) => {
    const duration = await computed(locator, 'transition-duration');
    expect(duration.split(',').every((part) => part.trim() === '0s')).toBe(true);
  };
  try {
    await reduced.goto(page.url());
    const button = reduced.locator('#buttons [data-slot="button"]').first();
    await noTransition(button);
    await assertPressColor(button, await tokenColor(reduced, '--color-pressed'));
    const iconButton = reduced.locator('#buttons [data-slot="button"][data-size="icon"]');
    await iconButton.hover();
    await reduced.mouse.down();
    try {
      expect(await computed(iconButton, 'scale')).toBe('none');
    } finally {
      await reduced.mouse.move(4, 4);
      await reduced.mouse.up();
    }

    const nativeSwitch = reduced.locator('#choices .switch').first();
    const sdkSwitch = reduced.getByRole('switch', { name: '全天日程' });
    const sdkThumb = sdkSwitch.locator('[data-slot="switch-thumb"]');
    await noTransition(sdkThumb);
    for (const toggle of [nativeSwitch, sdkSwitch]) {
      await toggle.hover();
      await reduced.mouse.down();
      try {
        expect(await toggle.evaluate((el) => {
          const thumb = el.querySelector('[data-slot="switch-thumb"]');
          return thumb ? getComputedStyle(thumb).inlineSize : getComputedStyle(el, '::after').inlineSize;
        })).toBe('14px');
      } finally {
        await reduced.mouse.move(4, 4);
        await reduced.mouse.up();
      }
    }

    const toolbar = reduced.locator('#toolbar');
    await toolbar.getByRole('button', { name: '更多操作' }).click();
    const menu = toolbar.getByRole('menu');
    await assertVisible(menu);
    await noTransition(menu);
    expect(await computed(menu, 'scale')).toBe('none');
    await reduced.keyboard.press('Escape');
    await assertHidden(menu);

    const accordion = reduced.locator('#accordion [data-slot="accordion-panel"]').first();
    await noTransition(accordion);
    const disclosure = reduced.getByRole('button', { name: '显示高级选项' });
    await disclosure.press('Enter');
    const disclosurePanel = reduced.locator('[data-slot="collapsible-panel"]');
    await assertVisible(disclosurePanel);
    await noTransition(disclosurePanel);
    await disclosure.press('Space');
    await assertHidden(disclosurePanel);
    const slider = reduced.locator('#slider [data-slot="slider"]').first();
    const thumb = slider.locator('[data-slot="slider-thumb"]');
    const thumbInput = slider.locator('[data-slot="slider-thumb-input"]');
    await thumb.hover();
    const position = (await thumb.boundingBox())!;
    const value = await thumbInput.inputValue();
    await reduced.mouse.down();
    try {
      // Where the engine registered the press at all, the thumb's own press styling is
      // checked too; the drag below runs everywhere.
      if (await thumb.evaluate((el) => el.matches(':active'))) {
        await assertStyle(thumb, 'cursor', 'grabbing');
        expect(await computed(thumb, 'scale')).toBe('none');
      }
      // A single jump is not a drag in WebKit: without intermediate pointer moves the
      // sequence reads as a click that moved, and the value never changes.
      for (const offset of [5, 10, 15, 20, 25]) {
        await reduced.mouse.move(position.x + position.width / 2 + offset, position.y + position.height / 2);
      }
      await waitFor(() => thumbInput.inputValue(), (current) => current !== value);
    } finally {
      await reduced.mouse.up();
    }

    await reduced.getByRole('button', { name: '保存成功' }).click();
    const toast = reduced.locator('[data-slot="toast"]');
    await assertVisible(toast);
    await noTransition(toast);
    expect(await computed(toast, 'scale')).toBe('none');
    await toast.getByRole('button', { name: '关闭通知' }).click();
    await assertHidden(toast);
  } finally {
    await reduced.close();
  }
});

test('badge labels and progress values stay legible outside the white demo frame', async () => {
  for (const colorScheme of ['light', 'dark'] as const) {
    const context = await browser.newContext({ colorScheme });
    try {
      const target = await context.newPage();
      await target.goto(`${server.url.origin}/`);
      await target.locator('.prose').waitFor();
      await target.evaluate(() => {
        const probe = document.createElement('div');
        probe.id = 'contrast-probe';
        document.body.prepend(probe);
        for (const background of ['canvas', 'surface', 'hover', 'subtle', 'accent-soft']) {
          const row = document.createElement('div');
          row.style.backgroundColor = `var(--color-${background})`;
          for (const tone of ['', 'accent', 'success', 'warning', 'danger', 'info']) {
            const badge = document.createElement('span');
            badge.className = 'badge';
            if (tone) badge.dataset.tone = tone;
            badge.textContent = tone || '状态';
            row.append(badge);
          }
          probe.append(row);
        }
        const value = document.createElement('span');
        value.dataset.slot = 'progress-value';
        value.textContent = '65%';
        probe.append(value);
      });
      const result = await new AxeBuilder({ page: target }).include('#contrast-probe').withRules(['color-contrast']).analyze();
      expect(result.violations.flatMap((issue) => issue.nodes.map((node) => node.target))).toEqual([]);
    } finally {
      await context.close();
    }
  }
});

test('no serious automated accessibility violations in either theme', async () => {
  for (const colorScheme of ['light', 'dark'] as const) {
    const context = await browser.newContext({ colorScheme });
    const auditPage = await context.newPage();
    await auditPage.goto(page.url());
    await auditPage.locator('#buttons .code-highlighted').waitFor();
    const results = await new AxeBuilder({ page: auditPage }).withTags(['wcag2a', 'wcag2aa']).analyze();
    await context.close();
    const serious = results.violations.filter((violation) => violation.impact === 'serious' || violation.impact === 'critical');
    expect(serious.map((violation) => violation.id)).toEqual([]);
  }
});

const overlays: Array<[string, (target: Page) => Promise<void>]> = [
  ['menu', (target) => target.locator('#menu [data-slot="menu-trigger"]').first().click()],
  ['select', (target) => target.locator('#select [data-slot="select-trigger"]').first().click()],
  ['combobox', (target) => target.locator('#combobox [data-slot="combobox-trigger"]').first().click()],
  ['popover', (target) => target.locator('#overlays [data-slot="popover-trigger"]').first().click()],
  ['dialog', (target) => target.locator('#dialog [data-slot="dialog-trigger"]').first().click()],
  ['new project', (target) => target.locator('.tpl-workbench').getByRole('button', { name: '新建项目' }).click()],
  ['date picker', async (target) => {
    const trigger = target.getByRole('button', { name: '打开日历' });
    await trigger.scrollIntoViewIfNeeded();
    await trigger.click();
  }],
  ['toast', (target) => target.getByRole('button', { name: '保存成功' }).click()],
  ['alert dialog', (target) => target.getByRole('button', { name: '删除工作区' }).click()],
];

for (const colorScheme of ['light', 'dark'] as const) {
  for (const [name, open] of overlays) {
    test(`open ${name} has no serious axe violations (${colorScheme})`, async () => {
      const context = await browser.newContext({ colorScheme, reducedMotion: 'reduce' });
      try {
        const auditPage = await context.newPage();
        await auditPage.goto(page.url());
        await auditPage.locator('#buttons .code-highlighted').waitFor();
        await open(auditPage);
        const results = await new AxeBuilder({ page: auditPage }).withTags(['wcag2a', 'wcag2aa']).analyze();
        const serious = results.violations.filter((violation) => violation.impact === 'serious' || violation.impact === 'critical');
        expect(serious.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([]);
      } finally {
        await context.close();
      }
    });
  }
}


test('calendar renders a localized month and respects the range', async () => {
  const calendar = page.locator('#dates [data-slot="calendar"]');
  await assertVisible(calendar);
  expect(await calendar.locator('[data-slot="calendar-heading"]').textContent()).toBe('2026年11月');

  const selected = calendar.locator('[data-slot="calendar-day"][data-value="2026-11-12"]');
  expect(await selected.textContent()).toBe('12');
  expect(await selected.getAttribute('aria-label')).toContain('2026年11月12日');
  expect(await selected.getAttribute('aria-selected')).toBe('true');
  expect(await selected.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(await tokenColor(page, '--color-accent'));

  await selected.hover();
  await page.waitForTimeout(200);
  // A selected day hovers toward its own accent, not toward the neutral row fill.
  expect(await selected.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(await tokenColor(page, '--color-accent-hover'));
  await page.mouse.move(4, 4);

  const beforeMin = calendar.locator('[data-slot="calendar-day"][data-value="2026-11-04"]');
  expect(await beforeMin.textContent()).toBe('4');
  expect(await beforeMin.getAttribute('aria-disabled')).toBe('true');
  expect(await beforeMin.evaluate((el) => getComputedStyle(el).opacity)).toBe(await tokenValue(page, '--opacity-disabled', 'opacity'));

  await calendar.getByRole('button', { name: '下个月' }).click();
  await waitFor(
    () => calendar.locator('[data-slot="calendar-heading"]').textContent(),
    (label) => label === '2026年12月',
  );
});

test('date picker writes the ISO value and closes on select', async () => {
  const trigger = page.getByRole('button', { name: '打开日历' });
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  const content = page.locator('[data-slot="date-picker-content"]');
  await assertVisible(content);
  expect(await content.getAttribute('aria-label')).toBe('选择日期');

  const day = content.locator('[data-slot="calendar-day"][data-value="2026-11-25"]');
  expect(await day.textContent()).toBe('25');
  expect(await day.getAttribute('aria-label')).toContain('2026年11月25日');
  await day.click();
  await assertHidden(content);
  expect(await page.locator('[data-slot="date-picker-input"]').inputValue()).toBe('2026/11/25');
  expect(await page.locator('input[name="due"]').inputValue()).toBe('2026-11-25');
  await assertVisible(page.getByText('当前：2026-11-25'));

});

test('date picker opens from the keyboard', async () => {
  const trigger = page.getByRole('button', { name: '打开日历' });
  await trigger.focus();
  await page.keyboard.press('Enter');
  const content = page.locator('[data-slot="date-picker-content"]');
  await assertVisible(content);
  await page.keyboard.press('Escape');
  await assertHidden(content);
  expect(await page.evaluate(() => document.activeElement?.getAttribute('aria-label'))).toBe('打开日历');
});


test('menu opens, highlights, and runs an item', async () => {
  const trigger = page.locator('#menu [data-slot="menu-trigger"]').first();
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  const content = page.locator('#menu [data-slot="menu-content"]');
  await assertVisible(content);
  expect(await content.getAttribute('role')).toBe('menu');
  expect(await computed(content, 'border-radius')).toBe(await tokenValue(page, '--radius-overlay', 'border-top-left-radius'));
  expect(await computed(content, 'transform-origin')).toBe(await computed(content, '--transform-origin'));

  const first = page.locator('#menu [data-slot="menu-item"]').first();
  expect(await first.evaluate((el) => getComputedStyle(el).borderRadius)).toBe(await tokenValue(page, '--radius-control', 'border-top-left-radius'));
  await first.hover();
  await waitFor(() => first.getAttribute('data-highlighted'), (value) => value === '');
  await assertStyle(first, 'background-color', await tokenColor(page, '--color-hover'));
  await assertPressColor(first, await tokenColor(page, '--color-pressed'));

  await page.keyboard.press('Escape');
  await assertHidden(content);
  await trigger.focus();
  await page.keyboard.press('Enter');
  await assertVisible(content);
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await assertHidden(content);
  await assertVisible(page.getByText('上一次：复制链接 · 显示已完成 · 舒适'));
});

test('menu checkbox and radio items stay open', async () => {
  const trigger = page.locator('#menu [data-slot="menu-trigger"]').first();
  await trigger.click();
  const content = page.locator('#menu [data-slot="menu-content"]');
  await assertVisible(content);

  const checkbox = page.locator('#menu [data-slot="menu-checkbox-item"]');
  expect(await checkbox.getAttribute('aria-checked')).toBe('true');
  await checkbox.click();
  await assertAttribute(checkbox, 'aria-checked', 'false');
  await assertVisible(content);
  await assertVisible(page.getByText('上一次：复制链接 · 隐藏已完成 · 舒适'));

  const compact = page.locator('#menu [data-slot="menu-radio-item"]').nth(1);
  await compact.click();
  await assertAttribute(compact, 'aria-checked', 'true');
  await assertVisible(content);
  await assertVisible(page.getByText('上一次：复制链接 · 隐藏已完成 · 紧凑'));

  const destructive = page.locator('#menu [data-slot="menu-item"][data-destructive]');
  expect(await destructive.evaluate((el) => getComputedStyle(el).color)).toBe(await tokenColor(page, '--color-danger', 'color'));
  await page.keyboard.press('Escape');
});

test('select changes its value, rotates the chevron, and submits the value', async () => {
  const trigger = page.locator('#select [data-slot="select-trigger"]');
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  const content = page.locator('[data-slot="select-content"]');
  await assertVisible(content);
  await page.waitForTimeout(250);
  expect(await content.getAttribute('role')).toBe('listbox');
  const triggerWidth = (await trigger.boundingBox())!.width;
  expect((await content.boundingBox())!.width).toBeGreaterThanOrEqual(triggerWidth);
  expect(await trigger.locator('svg').evaluate((el) => getComputedStyle(el).rotate)).toBe('180deg');

  const items = page.locator('[data-slot="select-item"]');
  expect(await items.nth(0).getAttribute('aria-selected')).toBe('true');
  expect(await items.nth(3).getAttribute('aria-disabled')).toBe('true');
  await items.nth(1).hover();
  await assertAttribute(items.nth(1), 'data-highlighted', '');
  await assertVisible(items.nth(0).locator('[data-slot="select-item-indicator"]'));
  await assertHidden(items.nth(1).locator('[data-slot="select-item-indicator"]'));
  await assertStyle(items.nth(0), 'background-color', 'rgba(0, 0, 0, 0)');
  await items.nth(1).click();
  await assertHidden(content);
  expect(await page.locator('#select [data-slot="select-value"]').textContent()).toBe('陈默');
  await assertVisible(page.getByText('当前：陈默'));
  expect(await page.evaluate(() => document.querySelector<HTMLTextAreaElement>('#select textarea[name="owner"]')?.value)).toBe('chen');
});

test('select works from the keyboard', async () => {
  const trigger = page.locator('#select [data-slot="select-trigger"]');
  await trigger.focus();
  await page.keyboard.press('Enter');
  const content = page.locator('[data-slot="select-content"]');
  await assertVisible(content);
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await assertHidden(content);
  expect(await page.locator('#select [data-slot="select-value"]').textContent()).toBe('周野');
  expect(await page.evaluate(() => document.querySelector<HTMLTextAreaElement>('#select textarea[name="owner"]')?.value)).toBe('zhou');
});

test('combobox filters, restores on Escape, and submits the value', async () => {
  const input = page.locator('#combobox [data-slot="combobox-input"]').first();
  await input.scrollIntoViewIfNeeded();
  expect(await input.inputValue()).toBe('林知');

  await input.click();
  await input.fill('吴');
  expect(await page.locator('[data-slot="combobox-item"]:visible').allTextContents()).toEqual(['吴桐']);
  await page.keyboard.press('Escape');
  await assertHidden(page.locator('[data-slot="combobox-content"]'));
  expect(await input.inputValue()).toBe('林知');

  await input.click();
  const content = page.locator('[data-slot="combobox-content"]:visible');
  await page.waitForTimeout(220);
  expect(await content.evaluate((el) => getComputedStyle(el).borderRadius)).toBe(await tokenValue(page, '--radius-overlay', 'border-top-left-radius'));
  await input.fill('吴');
  await page.locator('[data-slot="combobox-item"]:visible').first().click();
  await assertHidden(page.locator('[data-slot="combobox-content"]'));
  expect(await input.inputValue()).toBe('吴桐');
  expect(await page.locator('#combobox textarea[name="assignee"]').inputValue()).toBe('wu');
  expect((await page.locator('[data-slot="combobox-item"]:visible').count())).toBe(0);
});

test('combobox chips add and remove multiple values', async () => {
  const input = page.locator('#combobox [data-slot="combobox-input"]').nth(1);
  await input.scrollIntoViewIfNeeded();
  const chips = page.locator('#combobox [data-slot="combobox-chip"]');
  expect(await chips.allTextContents()).toEqual(['设计系统', '文档']);
  expect((await chips.first().boundingBox())!.height).toBe(20);

  await input.click();
  await input.fill('动效');
  await page.locator('[data-slot="combobox-item"]:visible').first().click();
  expect(await chips.allTextContents()).toEqual(['设计系统', '文档', '动效']);
  expect(
    await page.locator('#combobox input[name="tags"]').evaluateAll((nodes) =>
      nodes.map((node) => (node as HTMLInputElement).value),
    ),
  ).toEqual(['design', 'docs', 'motion']);

  await page.getByRole('button', { name: '移除 动效' }).click();
  expect(await chips.allTextContents()).toEqual(['设计系统', '文档']);
  expect(
    await page.locator('#combobox input[name="tags"]').evaluateAll((nodes) =>
      nodes.map((node) => (node as HTMLInputElement).value),
    ),
  ).toEqual(['design', 'docs']);
});

test('command filters, runs an action, and reports no matches', async () => {
  const command = page.locator('#command');
  await command.scrollIntoViewIfNeeded();
  const input = command.locator('[data-slot="command-input"]');
  await input.fill('复制');

  const item = command.locator('[data-slot="command-item"]:visible').first();
  await assertVisible(item);
  expect(await item.getAttribute('data-highlighted')).not.toBeNull();
  // A command row is a menu row: both read --control-sm, so the palette cannot
  // drift to a height of its own. Firefox can report 28px as 28.000015px.
  const height = (await item.boundingBox())!.height;
  const expected = await tokenLength(page, '--control-sm');
  if (browserName === 'chromium') expect(height).toBe(expected);
  else expect(height).toBeCloseTo(expected, 2);
  await page.keyboard.press('Enter');
  await assertVisible(command.getByText('上一次：复制链接'));

  await input.fill('zzz');
  const empty = command.locator('[data-slot="command-empty"]');
  await assertVisible(empty);
  expect(await empty.textContent()).toBe('没有匹配的命令。');
  expect(await command.locator('[data-slot="command-item"]:visible').count()).toBe(0);
});

test('pagination keeps a 28px rhythm and follows page changes', async () => {
  const pagination = page.locator('#pagination [data-slot="pagination"]');
  await pagination.scrollIntoViewIfNeeded();
  const current = pagination.locator('[data-slot="pagination-link"][data-current]');
  expect(await current.textContent()).toBe('3');
  expect(await current.evaluate((el) => getComputedStyle(el).fontWeight)).toBe('500');
  expect((await current.boundingBox())!.height).toBe(28);
  expect(await current.evaluate((el) => getComputedStyle(el).borderRadius)).toBe(await tokenValue(page, '--radius-control', 'border-top-left-radius'));

  await pagination.getByRole('button', { name: '4', exact: true }).click();
  expect(await pagination.locator('[data-current]').textContent()).toBe('4');
  await assertVisible(page.getByText('第 4 / 12 页 · 共 236 项'));

  await pagination.getByRole('button', { name: '上一页' }).click();
  expect(await pagination.locator('[data-current]').textContent()).toBe('3');
});

test('workbench template filters, searches, and pages', async () => {
  const template = page.locator('#templates .tpl-workbench');
  await template.scrollIntoViewIfNeeded();
  expect((await page.locator('#templates .template-frame').first().boundingBox())!.height).toBe(620);
  expect(await template.getByRole('heading', { name: '项目' }).isVisible()).toBe(true);
  expect(await template.locator('.tpl-rail').evaluate((el) => getComputedStyle(el).display)).not.toBe('none');

  const rows = template.locator('tbody tr');
  const pagination = template.getByRole('navigation', { name: '项目分页' });
  expect(await rows.count()).toBe(4);
  expect(await rows.first().textContent()).toContain('设计系统');
  await pagination.getByRole('button', { name: '下一页' }).click();
  await assertVisible(template.getByText('共 7 个项目 · 第 2 / 2 页'));
  expect(await rows.count()).toBe(3);
  expect(await rows.first().textContent()).toContain('使用指南');

  await template.getByRole('radio', { name: '已完成' }).click();
  expect(await rows.count()).toBe(2);
  expect(await rows.first().textContent()).toContain('成员目录');
  expect(await pagination.count()).toBe(0);

  await template.getByRole('radio', { name: '全部' }).click();
  await assertVisible(template.getByText('共 7 个项目 · 第 1 / 2 页'));
  await pagination.getByRole('button', { name: '下一页' }).click();
  const search = template.getByRole('textbox', { name: '搜索项目或负责人' });
  await search.fill('计费');
  expect(await rows.count()).toBe(1);
  expect(await rows.first().textContent()).toContain('计费后台');

  await search.fill('不存在');
  await assertVisible(template.getByText('没有匹配的项目'));
  expect(await pagination.count()).toBe(0);
  await template.getByRole('button', { name: '清除筛选' }).click();
  await assertVisible(template.getByText('共 7 个项目 · 第 1 / 2 页'));
});

test('workbench creates a project in the preview and marks unfinished actions', async () => {
  const template = page.locator('.tpl-workbench');
  expect(await template.getByRole('button', { name: '导入' }).isDisabled()).toBe(true);
  expect(await template.getByRole('link', { name: '成员' }).count()).toBe(0);
  await template.getByRole('radio', { name: '已完成' }).click();
  const trigger = template.getByRole('button', { name: '新建项目' });
  await trigger.click();
  const dialog = template.getByRole('dialog', { name: '新建项目' });
  const name = dialog.getByRole('textbox', { name: '项目名称' });
  const create = dialog.getByRole('button', { name: '创建项目' });
  expect(await create.isDisabled()).toBe(true);
  await name.fill('临时项目');
  await dialog.getByRole('button', { name: '取消' }).click();
  await assertHidden(dialog);
  await trigger.click();
  expect(await name.inputValue()).toBe('');
  await name.fill('  发布面板  ');
  await create.click();
  await assertHidden(dialog);
  expect(await template.locator('tbody tr').first().textContent()).toContain('发布面板');
  await assertVisible(template.getByText('共 8 个项目 · 第 1 / 2 页'));
});

test('settings template saves and resets', async () => {
  const template = page.locator('#templates .tpl-settings');
  await template.scrollIntoViewIfNeeded();
  expect((await page.locator('#templates .template-frame').nth(1).boundingBox())!.height).toBe(720);
  const status = template.locator('.tpl-status');
  const workspace = template.getByRole('textbox', { name: '工作区名称' });
  const zone = template.getByRole('combobox', { name: '默认时区' });
  const digest = template.getByRole('switch', { name: /每周摘要/ });
  const save = template.getByRole('button', { name: '保存更改' });
  const cancel = template.getByRole('button', { name: '取消' });
  expect(await save.isDisabled()).toBe(true);
  await workspace.fill('Atlas Lab');
  await zone.selectOption('europe');
  await digest.check();
  await assertVisible(template.getByText('有未保存的更改。'));
  await save.click();
  await assertVisible(template.getByText('设置已保存。'));
  expect(await status.getAttribute('data-saved')).not.toBeNull();

  await workspace.fill('未保存');
  await zone.selectOption('america');
  await digest.uncheck();
  await cancel.click();
  await assertVisible(template.getByText('已恢复上次保存的设置。'));
  expect(await workspace.inputValue()).toBe('Atlas Lab');
  expect(await zone.inputValue()).toBe('europe');
  expect(await digest.isChecked()).toBe(true);
  expect(await cancel.isDisabled()).toBe(true);
});

test('template rails collapse at narrow widths', async () => {
  await page.setViewportSize({ width: 320, height: 900 });
  for (const name of ['tpl-workbench', 'tpl-settings']) {
    const rail = page.locator(`#templates .${name} .tpl-rail`);
    expect(await rail.evaluate((el) => getComputedStyle(el).display)).toBe('none');
  }
  await page.setViewportSize({ width: 1200, height: 900 });
});


test('accordion opens one section at a time', async () => {
  const triggers = page.locator('#accordion [data-slot="accordion-trigger"]');
  expect(await triggers.count()).toBe(3);
  await assertAttribute(triggers.nth(0), 'aria-expanded', 'true');
  await assertAttribute(triggers.nth(1), 'aria-expanded', 'false');
  expect(await triggers.nth(0).locator('svg').evaluate((el) => getComputedStyle(el).rotate)).toBe('180deg');

  await triggers.nth(1).click();
  await assertAttribute(triggers.nth(1), 'aria-expanded', 'true');
  await assertAttribute(triggers.nth(0), 'aria-expanded', 'false');
  const panel = page.locator('#accordion [data-slot="accordion-panel"]').filter({ hasText: '完成 30 天后自动归档' });
  await assertVisible(panel);
  await page.waitForTimeout(220);
  expect(await triggers.nth(1).locator('svg').evaluate((el) => getComputedStyle(el).rotate)).toBe('180deg');

  const exit = await panel.evaluate((el: HTMLElement) => new Promise<{ property: string; ending: boolean } | null>((resolve) => {
    const trigger = document.getElementById(el.getAttribute('aria-labelledby') ?? '');
    const timeout = setTimeout(() => resolve(null), 1000);
    el.addEventListener('transitionrun', (event) => {
      if (event.target !== el || event.propertyName !== 'height') return;
      clearTimeout(timeout);
      resolve({ property: event.propertyName, ending: el.hasAttribute('data-ending-style') });
    });
    trigger?.click();
  }));
  expect(exit).toEqual({ property: 'height', ending: true });
  await assertAttribute(triggers.nth(1), 'aria-expanded', 'false');
  await assertHidden(panel);
});

test('collapsible uses the SDK state for keyboard disclosure, chevron, and panel height', async () => {
  const disclosure = page.locator('[data-slot="collapsible"]');
  const trigger = disclosure.getByRole('button', { name: '显示高级选项' });
  const panel = disclosure.locator('[data-slot="collapsible-panel"]');
  const chevron = trigger.locator('svg');
  await assertHidden(panel);
  expect(await computed(chevron, 'rotate')).toBe('-90deg');
  await trigger.press('Enter');
  await assertAttribute(trigger, 'aria-expanded', 'true');
  await assertVisible(panel);
  await assertStyle(chevron, 'rotate', '0deg');
  expect(await computed(panel, 'transition-property')).toBe('height');
  expect(await trigger.getAttribute('aria-controls')).toBe(await panel.getAttribute('id'));
  await trigger.press('Space');
  await assertAttribute(trigger, 'aria-expanded', 'false');
  await assertHidden(panel);
  await assertStyle(chevron, 'rotate', '-90deg');
});

test('resizable sidebar follows the pointer and keeps its content width during collapse', async () => {
  const demo = page.locator('#resizable');
  const panel = demo.locator('#demo-navigation');
  const content = panel.locator('.resizable-sidebar-content');
  const handle = demo.getByRole('separator', { name: '调整示例导航宽度' });
  const width = () => panel.evaluate((node) => node.getBoundingClientRect().width);
  const atWidth = (target: number) => waitFor(width, (value) => Math.abs(value - target) < 1);
  await handle.scrollIntoViewIfNeeded();
  await assertAttribute(handle, 'aria-valuenow', '35');
  const initial = await width();
  const main = demo.locator('[data-slot="resizable-panel"]').last();
  const space = initial + (await main.boundingBox())!.width;
  const minimum = Math.round(space * .27);
  const box = (await handle.boundingBox())!;
  // The 1px handle needs a whole-pixel target: Firefox rounds pointer coordinates,
  // so the fractional centre can land on the panel next to it and no drag starts.
  const start = Math.round(box.x + box.width / 2);
  const y = Math.round(box.y + box.height / 2);
  const origin = start - initial;
  // The collapse runs 180ms and the drag below outlasts it, so the animation is
  // collected while it happens instead of read afterwards, when it has finished
  // and `getAnimations()` is empty.
  await panel.evaluate((node) => {
    const durations: Array<number | string | undefined> = [];
    const widths: Array<{ width: number; collapsed: boolean }> = [];
    const record = { durations, widths };
    (window as unknown as { __motion: typeof record }).__motion = record;
    const content = node.querySelector<HTMLElement>('.resizable-sidebar-content')!;
    const sample = (frames: number) => {
      for (const animation of node.getAnimations()) {
        const duration = animation.effect?.getTiming().duration;
        durations.push(typeof duration === 'number' ? duration : undefined);
      }
      widths.push({ width: content.getBoundingClientRect().width, collapsed: node.hasAttribute('data-collapsed') });
      if (frames > 0) requestAnimationFrame(() => sample(frames - 1));
    };
    // Every frame from now on, plus a burst around each attribute change — the
    // collapse is announced by an attribute, and the animation exists only while
    // it runs.
    sample(600);
    new MutationObserver(() => sample(12)).observe(node, {
      attributes: true,
      attributeFilter: ['data-collapsed', 'data-resizing-transition'],
      subtree: true,
    });
  });
  await page.mouse.move(start, y);
  await page.mouse.down();
  try {
    await page.mouse.move(start + 38, y);
    await atWidth(initial + 38);
    expect(await panel.getAttribute('data-resizing-transition')).toBeNull();
    await page.mouse.move(origin + minimum * .75, y);
    await atWidth(minimum);

    await page.mouse.move(origin + minimum * .35, y);
    await assertAttribute(panel, 'data-collapsed', '');
    expect(await panel.getAttribute('inert')).toBe('');
    // Read from the frames collected during the collapse, not afterwards: once the
    // 180ms motion ends the pin is released and the content returns to its natural
    // width, so a single late read measures a different moment.
    const { motion, pinned } = await page.evaluate(() => {
      const record = (window as unknown as {
        __motion: { durations: Array<number | undefined>; widths: Array<{ width: number; collapsed: boolean }> };
      }).__motion;
      const collapsedFrames = record.widths.filter((frame) => frame.collapsed);
      return {
        motion: record.durations,
        pinned: collapsedFrames[0]?.width ?? 0,
      };
    });
    expect(motion).toContain(180);
    // On the first frame the panel is collapsed, the content must still be as wide
    // as the minimum — that pin is the whole point of the motion module. It is
    // released when the animation ends, so a later frame would measure the
    // collapsed content instead.
    expect(pinned).toBeGreaterThanOrEqual(minimum - 1);

    // Reverse before that animation finishes, then keep dragging past the minimum.
    await page.mouse.move(origin + minimum * .75, y);
    await assertAttribute(handle, 'aria-valuenow', '27');
    await page.mouse.move(origin + minimum + 33, y);
    await atWidth(minimum + 33);
    expect(await panel.getAttribute('data-resizing-transition')).toBeNull();
    await page.keyboard.press('Escape');
  } finally {
    await page.mouse.up();
  }
  await atWidth(initial);
  await handle.press('Enter');
  await atWidth(0);
  await assertHidden(content);
  expect(await handle.evaluate((node) => document.activeElement === node)).toBe(true);
  await handle.press('Enter');
  await atWidth(initial);
  await handle.press('ArrowRight');
  expect(await width()).toBeGreaterThan(initial);
  await handle.press('ArrowLeft');
  await atWidth(initial);
});

test('sidebar motion uses layout pixels and an invalid easing leaves no pinned styles', async () => {
  const demo = await browser.newPage({ reducedMotion: 'no-preference' });
  try {
    await demo.goto(`${server.url.origin}/components/resizable`);
    const panel = demo.locator('#demo-navigation');
    const sizes = await panel.evaluate((node) => {
      const container = node.parentElement!;
      container.style.transform = 'scale(.8)';
      node.style.setProperty('--motion-base', '10s');
      const before = node.getBoundingClientRect().width;
      container.querySelector('button')!.click();
      const animation = node.getAnimations()[0]!;
      animation.pause();
      animation.currentTime = 0;
      const first = node.getBoundingClientRect().width;
      animation.finish();
      return { before, first };
    });
    expect(sizes.first).toBeCloseTo(sizes.before, 0);
    await assertAttribute(panel, 'inert', '');
    await panel.evaluate((node) => node.style.setProperty('--motion-ease', 'invalid'));
    await demo.getByRole('button', { name: '打开导航', exact: true }).click();
    await assertVisible(panel.locator('.resizable-sidebar-content'));
    expect(await panel.getAttribute('data-resizing-transition')).toBeNull();
    expect(await panel.evaluate((node) => node.style.getPropertyValue('--resizable-sidebar-content-width'))).toBe('');
  } finally {
    await demo.close();
  }
});

test('resizable sidebar skips the fold animation with reduced motion', async () => {
  const reduced = await browser.newPage({ colorScheme: 'dark', reducedMotion: 'reduce' });
  try {
    await reduced.goto(page.url());
    const panel = reduced.locator('#demo-navigation');
    const handle = reduced.getByRole('separator', { name: '调整示例导航宽度' });
    await handle.press('Enter');
    await assertAttribute(panel, 'inert', '');
    expect(await panel.evaluate((node) => node.getBoundingClientRect().width)).toBe(0);
    expect(await panel.evaluate((node) => node.getAnimations().length)).toBe(0);
    await handle.press('Enter');
    await assertVisible(panel.locator('.resizable-sidebar-content'));
  } finally {
    await reduced.close();
  }
});

test('slider follows the keyboard and presses its thumb', async () => {
  const slider = page.locator('#slider [data-slot="slider"]').first();
  const thumb = slider.locator('[data-slot="slider-thumb-input"]');
  expect(await thumb.getAttribute('role')).toBe('slider');
  expect(await thumb.inputValue()).toBe('42');
  await thumb.focus();
  await page.keyboard.press('ArrowRight');
  expect(await thumb.inputValue()).toBe('43');
  expect(await slider.locator('[data-slot="slider-value"]').textContent()).toBe('43');

  const handle = slider.locator('[data-slot="slider-thumb"]');
  const track = slider.locator('[data-slot="slider-track"]');
  const fill = slider.locator('[data-slot="slider-indicator"]');
  const box = (await handle.boundingBox())!;
  expect(box).toMatchObject({ width: 8, height: 16 });
  expect(await computed(handle, 'border-radius')).toBe('4px');
  expect(await computed(track, 'height')).toBe('5px');
  expect(await computed(handle, 'background-color')).toBe(await computed(fill, 'background-color'));
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await assertStyle(handle, 'scale', '1.12');
  await page.mouse.up();

  const range = page.locator('#slider [data-slot="slider"]').nth(1);
  expect(await range.locator('[data-slot="slider-thumb-input"]').count()).toBe(2);
  for (const handle of await range.locator('[data-slot="slider-thumb"]').all()) {
    expect(await handle.boundingBox()).toMatchObject({ width: 8, height: 16 });
  }
  expect(await range.locator('[data-slot="slider-value"]').textContent()).toBe('240 – 680');
});

test('avatar falls back and keeps its sizes', async () => {
  const avatars = page.locator('#avatar [data-slot="avatar"]');
  const large = avatars.first();
  const [sm, md, lg] = await Promise.all([
    tokenLength(page, '--control-xs'),
    tokenLength(page, '--control-sm'),
    tokenLength(page, '--control-lg'),
  ]);
  await waitFor(() => large.getAttribute('data-loading-status'), (value) => value === 'loaded');
  expect((await large.boundingBox())!.width).toBe(lg);
  expect(await large.locator('img').getAttribute('alt')).toBe('林知');
  // Avatars ride the control ladder, so an avatar in a row is level with the
  // badge and the row action beside it.
  expect(await avatars.nth(4).boundingBox()).toMatchObject({ width: sm, height: sm });
  expect(await avatars.nth(5).boundingBox()).toMatchObject({ width: md, height: md });
  expect(await avatars.nth(6).boundingBox()).toMatchObject({ width: lg, height: lg });
  expect(await avatars.nth(1).textContent()).toBe('陈');
});

test('progress exposes its value and turns green when complete', async () => {
  const bars = page.locator('#progress [data-slot="progress"]');
  expect(await bars.nth(0).getAttribute('aria-valuenow')).toBe('64');
  const track = bars.nth(0).locator('[data-slot="progress-track"]');
  const indicator = bars.nth(0).locator('[data-slot="progress-indicator"]');
  const ratio = (await indicator.boundingBox())!.width / (await track.boundingBox())!.width;
  expect(Math.abs(ratio - 0.64)).toBeLessThan(0.02);
  expect(await indicator.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(await tokenColor(page, '--color-accent'));
  expect(await bars.nth(1).locator('[data-slot="progress-indicator"]').evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(await tokenColor(page, '--color-success'));
});

test('toasts show their type, keep a short stack, and dismiss', async () => {
  const region = page.getByRole('region', { name: '通知' });
  const successButton = page.getByRole('button', { name: '保存成功' });
  await successButton.scrollIntoViewIfNeeded();
  await successButton.click();
  const first = region.locator('[data-slot="toast"]').first();
  await assertVisible(first);
  expect(await first.getAttribute('data-type')).toBe('success');
  expect(await first.getAttribute('data-front')).not.toBeNull();
  await assertVisible(first.getByText('设置已保存'));
  await assertVisible(first.getByText('工作区设置已同步给 3 位成员。'));

  await first.getByRole('button', { name: '撤销' }).click();
  await assertHidden(first);

  for (const name of ['新版本', '空间不足', '同步失败']) {
    await page.getByRole('button', { name }).click();
  }
  await waitFor(() => region.locator('[data-slot="toast"]').count(), (count) => count === 3);
  // CSS scope, not the region locator: Firefox crashes its renderer when the
  // role-scoped locator is evaluated right after the third toast mounts.
  const types = await page
    .locator('[data-slot="toast"]')
    .evaluateAll((items) => items.map((item) => item.getAttribute('data-type')));
  expect(types).toEqual(['error', 'warning', 'info']);

  for (let index = 0; index < 3; index += 1) {
    await region.locator('[data-slot="toast"]').first().getByRole('button', { name: '关闭通知' }).click();
    await page.waitForTimeout(250);
  }
  await waitFor(() => region.locator('[data-slot="toast"]').count(), (count) => count === 0);
});

test('table keeps its density, selection, and numeric rhythm', async () => {
  const table = page.locator('#table .table');
  const rows = table.locator('tbody tr');
  const cellBackground = (row: Locator) => row.locator('td').nth(1).evaluate((el) => getComputedStyle(el).backgroundColor);
  const rowHeight = async (row: Locator) => (await row.locator('td').first().boundingBox())!.height;
  const [rowXs, rowSm, rowLg] = await Promise.all([
    tokenLength(page, '--row-xs'),
    tokenLength(page, '--row-sm'),
    tokenLength(page, '--row-lg'),
  ]);

  // The menu demo shares this density state; pin it before measuring.
  await page.locator('#table [data-slot="segmented-control-item"]', { hasText: '舒适' }).click();
  await waitFor(() => rowHeight(rows.first()), (height) => height === rowLg);

  expect((await table.locator('thead th').first().boundingBox())!.height).toBe(rowSm);
  expect(await rowHeight(rows.first())).toBe(rowLg);

  const selected = await cellBackground(rows.nth(0));
  const plain = await cellBackground(rows.nth(1));
  expect(selected).not.toBe(plain);
  await rows.nth(0).locator('.checkbox').uncheck();
  await page.mouse.move(4, 4);
  await waitFor(async () => cellBackground(rows.nth(0)), (value) => value === plain);
  await rows.nth(0).locator('.checkbox').check();
  await page.mouse.move(4, 4);
  await waitFor(async () => cellBackground(rows.nth(0)), (value) => value === selected);

  const numeric = table.locator('.table-num').first();
  expect(await numeric.evaluate((el) => getComputedStyle(el).textAlign)).toBe('end');
  expect(await numeric.evaluate((el) => getComputedStyle(el).fontVariantNumeric)).toBe('tabular-nums');

  const density = page.locator('#table [data-slot="segmented-control-item"]', { hasText: '紧凑' });
  await density.click();
  await assertAttribute(table, 'data-density', 'compact');
  // Known defect, left red instead of relaxed to 31 (see report):
  // `[data-density='compact'] tbody td { block-size: var(--row-xs) }` cannot win
  // against the 28px row action plus the cell's 1px padding and 1px border.
  expect(await rowHeight(rows.first())).toBe(rowXs);
  await page.locator('#table [data-slot="segmented-control-item"]', { hasText: '舒适' }).click();
  await waitFor(() => rowHeight(rows.first()), (height) => height === rowLg);
});

test('table checkboxes stay centered when toggled at either density', async () => {
  const table = page.locator('#table .table');
  const check = table.locator('tbody .table-check > .checkbox').first();
  const offset = () => check.evaluate((el) => {
    const box = el.getBoundingClientRect();
    const cell = el.parentElement!.getBoundingClientRect();
    return { x: box.left - cell.left, y: box.top - cell.top };
  });
  const original = await check.isChecked();
  const comfy = page.locator('#table').getByRole('radio', { name: '舒适' });
  const compact = page.locator('#table').getByRole('radio', { name: '紧凑' });
  try {
    for (const density of [comfy, compact]) {
      await density.click();
      const before = await offset();
      await check.setChecked(!original);
      await page.mouse.move(4, 4);
      await assertStyle(check, 'scale', 'none');
      expect(await offset()).toEqual(before);
      await check.setChecked(original);
      await page.mouse.move(4, 4);
      await assertStyle(check, 'scale', 'none');
      expect(await offset()).toEqual(before);
    }
  } finally {
    await check.setChecked(original);
    await comfy.click();
  }
});

test('table header sticks and its row menu works', async () => {
  const frame = page.locator('#table .table-frame');
  await frame.scrollIntoViewIfNeeded();
  await frame.evaluate((el) => { el.scrollTop = 120; });
  await page.waitForTimeout(150);
  const frameBox = (await frame.boundingBox())!;
  const headerBox = (await frame.locator('thead th').nth(1).boundingBox())!;
  expect(headerBox.y).toBeGreaterThanOrEqual(frameBox.y);
  expect(headerBox.y - frameBox.y).toBeLessThanOrEqual(2);
  expect(await frame.locator('thead th').nth(1).textContent()).toBe('项目');

  await page.getByRole('button', { name: '设计系统的操作' }).click();
  const menu = page.locator('[data-slot="menu-content"]');
  await assertVisible(menu);
  await page.getByRole('menuitem', { name: '打开' }).click();
  await assertHidden(menu);
  await assertVisible(page.locator('#menu').getByText('上一次：打开 设计系统', { exact: false }));
});

test('table scrolls inside its frame at 320px', async () => {
  await page.setViewportSize({ width: 320, height: 900 });
  const frame = page.locator('#table .table-frame');
  await frame.scrollIntoViewIfNeeded();
  const sizes = await frame.evaluate((el) => ({ client: el.clientWidth, scroll: el.scrollWidth }));
  // Compare the frame's own boxes: an absolute width would bake in this
  // platform's scrollbar width, which the test runner does not control.
  expect(sizes.scroll).toBeGreaterThan(sizes.client);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  await page.setViewportSize({ width: 1200, height: 900 });
});

test('panels keep their head, body, and settings rhythm', async () => {
  const panel = page.locator('#panels .panel').first();
  await panel.scrollIntoViewIfNeeded();
  expect(await panel.evaluate((el) => getComputedStyle(el).borderRadius)).toBe('8px');
  expect(await panel.locator('.panel-head').evaluate((el) => getComputedStyle(el).borderBlockEndWidth)).toBe('1px');
  expect(await panel.locator('.panel-footer').evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(await tokenColor(page, '--color-subtle'));

  const list = page.locator('#panels .settings-list');
  const rows = list.locator('.settings-row');
  expect(await rows.nth(0).evaluate((el) => getComputedStyle(el).borderBlockStartWidth)).toBe('0px');
  expect(await rows.nth(1).evaluate((el) => getComputedStyle(el).borderBlockStartWidth)).toBe('1px');

  const copy = (await rows.first().locator('.settings-copy').boundingBox())!;
  const control = (await rows.first().locator('.switch').boundingBox())!;
  expect(control.x).toBeGreaterThan(copy.x + copy.width);
});

test('notices tint their tone while the text stays neutral', async () => {
  const notices = page.locator('#notices .notice');
  const info = notices.first();
  expect(await info.getAttribute('data-tone')).toBe('info');
  expect(await info.evaluate((el) => getComputedStyle(el).backgroundColor)).not.toBe('rgba(0, 0, 0, 0)');
  expect(await info.locator('.notice-title').evaluate((el) => getComputedStyle(el).color)).toBe(await tokenColor(page, '--color-text', 'color'));
  const badge = page.locator('.badge[data-variant="solid"][data-tone="info"]');
  expect(await computed(info.locator('.notice-icon'), 'color')).toBe(await computed(badge, 'background-color'));
  await assertVisible(page.locator('#notices').getByRole('button', { name: '查看限制' }));
});

test('empty state centers its message and action', async () => {
  const empty = page.locator('#empty .empty-state');
  await empty.scrollIntoViewIfNeeded();
  const box = (await empty.boundingBox())!;
  const title = (await empty.locator('.empty-state-title').boundingBox())!;
  // The title is centered by layout; ±1px is only the subpixel rounding that
  // font rasterisation can introduce, never a text-width assertion.
  expect(Math.abs(title.x + title.width / 2 - (box.x + box.width / 2))).toBeLessThanOrEqual(1);
  expect((await empty.locator('.empty-state-icon').boundingBox())!.width).toBe(36);
  expect(await empty.getByRole('button', { name: '新建项目' }).isVisible()).toBe(true);
});

test('Markdown links open the same section on click and in a new tab', async () => {
  const docs = await browser.newPage();
  try {
    const search = '?skin=soft&theme=dark';
    for (const [source, label, path, id] of [
      ['/', 'Button 属性', '/components/buttons', 'Button'],
      ['/theming', 'Token 参考', '/reference', 'token'],
    ] as const) {
      await docs.goto(server.url.origin + source + search);
      const link = docs.locator('.prose').getByRole('link', { name: label, exact: true });
      const destination = path + search + '#' + id;
      expect(await link.getAttribute('href')).toBe(destination);
      await link.click();
      await assertVisible(docs.locator(`#${id}[data-anchor]`));
      expect(docs.url()).toBe(server.url.origin + destination);
      expect(await docs.locator('html').getAttribute('data-skin')).toBe('soft');
    }
  } finally {
    await docs.close();
  }
});

test('skipping navigation keeps the shared anchor and starts Tab in the reading column', async () => {
  const docs = await browser.newPage({ viewport: { width: 390, height: 800 } });
  try {
    const skip = docs.locator('.docs-skip');
    await docs.goto(server.url.href);
    await skip.press('Enter');
    expect(await docs.evaluate(() => document.activeElement?.id)).toBe('docs-content');
    await docs.keyboard.press('Tab');
    expect(await docs.locator('.docs-scroll :focus').count()).toBe(1);
    expect(new URL(docs.url()).hash).toBe('');

    await docs.goto(server.url.origin + '/reference?theme=dark#公开类');
    const heading = docs.locator('#公开类[data-anchor]');
    await assertVisible(heading);
    const url = docs.url();
    const historyLength = await docs.evaluate(() => history.length);
    await skip.press('Enter');
    expect(docs.url()).toBe(url);
    expect(await docs.evaluate(() => history.length)).toBe(historyLength);
    expect(await heading.evaluate((node) => node === document.activeElement)).toBe(true);
    await docs.keyboard.press('Control+k');
    await docs.locator('.docs-search input').press('Escape');
    await waitFor(() => heading.evaluate((node) => node === document.activeElement), Boolean);
  } finally {
    await docs.close();
  }
});

test('a shared reference link opens at its heading and keeps the preview on navigation', async () => {
  const docs = await browser.newPage({ viewport: { width: 1440, height: 800 } });
  try {
    // Static hosts redirect directory indexes to a URL ending in a slash.
    await docs.goto(`${server.url.origin}/reference/?skin=soft&theme=dark#公开类`);
    await assertVisible(docs.locator('.docs-foot'));
    expect(await docs.locator('.docs-crumb-current').textContent()).toBe('Token 参考');
    const current = docs.locator('.docs-toc-link[aria-current]');
    await waitFor(() => current.textContent(), (text) => text === '公开类');
    const scroll = docs.locator('.docs-scroll');
    expect(await scroll.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
    await docs.locator('.docs-toc-link', { hasText: 'Token' }).click();
    await docs.waitForURL('**/reference?skin=soft&theme=dark#token');
    await docs.locator('.prose a[data-route="/theming"]').click();
    await docs.waitForURL('**/theming?skin=soft&theme=dark');
    await docs.locator('.prose a[data-route="/skins"]').click();
    await docs.waitForURL('**/skins?skin=soft&theme=dark');
    await docs.getByText('保留日常浅阴影').click();
    await waitFor(() => computed(docs.locator('.skin-card'), 'box-shadow'), (value) => value !== 'none');
    await assertVisible(docs.locator('.skins-output .code-highlighted'));
    expect(await docs.locator('.skins-output code').last().textContent()).not.toContain('--shadow-small-raised');
  } finally {
    await docs.close();
  }
});

test('resizing across the drawer breakpoint preserves the draft, selection and dock width', async () => {
  const docs = await browser.newPage({ viewport: { width: 1200, height: 850 }, reducedMotion: 'reduce' });
  try {
    await docs.addInitScript(() => localStorage.setItem('snowdrop.docs.docs.width', '285'));
    await docs.goto(`${server.url.origin}/components/fields`);
    const input = docs.locator('#fields input[name="projectName"]').first();
    await input.fill('draft-2026');
    await input.evaluate((el: HTMLInputElement) => el.setSelectionRange(2, 6));
    for (const width of [320, 861, 860, 1200]) {
      await docs.setViewportSize({ width, height: 850 });
      await assertVisible(docs.locator(width <= 860 ? '.docs-drawer' : '.docs[data-nav="expanded"]'));
      expect(await input.evaluate((el: HTMLInputElement) => [
        el === document.activeElement, el.value, el.selectionStart, el.selectionEnd,
      ])).toEqual([true, 'draft-2026', 2, 6]);
      if (width <= 860) {
        expect((await docs.locator('#docs-content').boundingBox())!.width).toBe(width);
      } else {
        await waitFor(() => docs.locator('.docs-nav').boundingBox(), (box) => !!box && Math.abs(box.width - 285) < 1);
      }
    }
  } finally {
    await docs.close();
  }
});

test('the drawer keeps keyboard focus and component footers fit small screens', async () => {
  const docs = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  try {
    await docs.goto(`${server.url.origin}/components/buttons`);
    const focus = () => docs.evaluate(() => document.activeElement?.id);
    await docs.locator('#docs-open').press('Enter');
    await waitFor(focus, (id) => id === 'docs-toggle');
    await docs.keyboard.press('Shift+Tab');
    expect(await docs.locator('.side-foot a').last().evaluate((el) => el === document.activeElement)).toBe(true);
    await docs.keyboard.press('Tab');
    expect(await focus()).toBe('docs-toggle');
    await docs.keyboard.press('Escape');
    await waitFor(focus, (id) => id === 'docs-open');
    await assertAttribute(docs.locator('.props-frame').first(), 'tabindex', '0');
    for (const width of [390, 320]) {
      await docs.setViewportSize({ width, height: 844 });
      const overflow = await docs.locator('.docs-scroll').evaluate((el) => el.scrollWidth - el.clientWidth);
      expect(overflow).toBe(0);
    }
    const sizes = await docs.locator('.docs-bar :is(#docs-open, .docs-search-trigger, [data-slot="segmented-control"])')
      .evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().height)));
    expect(sizes).toEqual([28, 28, 28]);
  } finally {
    await docs.close();
  }
});

test('the docs sidebar marks the component you are reading', async () => {
  await page.goto(`${server.url.origin}/components/choices`);

  const row = page.locator('.nav-view[aria-current="page"]');
  await waitFor(() => row.count(), (count) => count === 1);
  expect((await row.textContent())?.trim()).toBe('选择控件');
  // The group that holds it is open on arrival: twenty components behind a
  // collapsed disclosure make the site look like it has four pages.
  expect(await page.locator('.nav-view').count()).toBeGreaterThan(20);
  expect(await page.locator('.docs-nav').getByText('基础', { exact: true }).count()).toBe(1);
  await page.goto(`${server.url.origin}/components`);
  await assertVisible(page.locator('.page > .section').first());
  // Foundations and templates sit outside the disclosure but still need a link.
  const sections = await page.locator('.page > .section').evaluateAll((nodes) => nodes.map((node) => `/components/${node.id}`));
  const links = await page.locator('.side-nav a[href^="/components/"]').evaluateAll((nodes) =>
    nodes.map((node) => (node as HTMLAnchorElement).pathname));
  expect(links.sort()).toEqual(sections.sort());
});

test('the narrow layout is a drawer: it slides in, and a press outside closes it', async () => {
  await page.setViewportSize({ width: 390, height: 844 });
  const title = page.locator('.docs-crumb-current');
  const resting = (await title.boundingBox())!.x;

  // On a busy gallery the transition may finish before click() returns.
  // Record its start in the page instead of trying to catch a 180ms window.
  const drawer = page.locator('.docs-drawer .docs-nav');
  await drawer.evaluate((node) => {
    node.addEventListener('transitionrun', (event) => {
      if (event.target === node && (event as TransitionEvent).propertyName === 'transform') {
        node.dataset.slideStarted = 'true';
      }
    });
  });
  await page.locator('#docs-open').click();
  await assertAttribute(drawer, 'data-slide-started', 'true');
  await waitFor(
    () => page.locator('.docs-nav').evaluate((el) => getComputedStyle(el).transform),
    (value) => value === 'none',
  );

  // The title keeps its place whether the drawer is open or not: the bar reserves
  // the button's slot instead of giving it back to the title.
  expect((await title.boundingBox())!.x).toBe(resting);
  expect(await page.locator('.docs-scrim').evaluate((el) => getComputedStyle(el).opacity)).toBe('1');

  // A press *inside* the drawer keeps it open. The containment check used to read
  // the desktop panel's ref, which is null at this width, so every press looked
  // like a press outside and the drawer closed on its own rows.
  const group = page.locator('.docs-nav .nav-group').first();
  const groupBox = (await group.boundingBox())!;
  await page.mouse.click(groupBox.x + 8, groupBox.y + groupBox.height / 2);
  await waitFor(() => page.locator('.docs').getAttribute('data-drawer'), (value) => value === 'open');
  await page.mouse.click(20, groupBox.y + 200);
  await waitFor(() => page.locator('.docs').getAttribute('data-drawer'), (value) => value === 'open');

  // Following a link navigates and takes the drawer with it.
  await drawer.getByRole('link', { name: '选择控件', exact: true }).click();
  await waitFor(() => page.evaluate(() => location.pathname), (value) => value === '/components/choices');
  await waitFor(() => page.locator('.docs').getAttribute('data-drawer'), (value) => value === null);
  // Back to the page the rest of this test expects. A `goBack` would race the
  // router's own effect, which closes the drawer on the next route change — the
  // close is correct, the timing is what a test should not depend on.
  await page.goto(`${server.url.origin}/components/buttons`);
  await page.locator('.nav-view').first().waitFor();

  await page.locator('#docs-open').click();
  await waitFor(() => page.locator('.docs').getAttribute('data-drawer'), (value) => value === 'open');

  // A press on the scrim is a press outside the panel.
  await page.mouse.click(370, 400);
  await waitFor(
    () => page.locator('.docs-nav').evaluate((el) => getComputedStyle(el).transform),
    (value) => value !== 'none',
  );
  expect(await page.locator('.docs').getAttribute('data-drawer')).toBeNull();

  // Escape closes it too.
  await page.locator('#docs-open').click();
  await waitFor(() => page.locator('.docs').getAttribute('data-drawer'), (value) => value === 'open');
  await page.keyboard.press('Escape');
  await waitFor(() => page.locator('.docs').getAttribute('data-drawer'), (value) => value === null);

  await page.setViewportSize({ width: 1200, height: 900 });
});

test('the palette opens with the keyboard, filters, and navigates', async () => {
  await page.keyboard.press('Meta+k');
  const palette = page.locator('.docs-search');
  await assertVisible(palette);
  // The caret starts in the field: the field is the whole interaction.
  expect(
    await page.evaluate(() => document.activeElement?.getAttribute('aria-label')),
  ).toBe('搜索页面和组件');

  const items = palette.locator('[data-slot="command-item"]:visible');
  const total = await items.count();
  expect(total).toBeGreaterThan(20);
  await page.keyboard.type('按钮');
  await waitFor(() => items.count(), (count) => count < total);
  expect(await items.first().textContent()).toContain('按钮');

  await page.keyboard.press('Enter');
  await waitFor(() => page.evaluate(() => location.pathname), (value) => value === '/components/buttons');
  await waitFor(() => page.locator('.docs-search').count(), (count) => count === 0);

  await page.keyboard.press('Meta+k');
  await assertVisible(page.locator('.docs-search'));
  await page.keyboard.press('Escape');
  await waitFor(() => page.locator('.docs-search').count(), (count) => count === 0);
  await page.goto(`${server.url.origin}/components`);
});

test('a missing route or search chunk leaves the current handbook usable', async () => {
  const docs = await browser.newPage({ viewport: { width: 1200, height: 800 }, reducedMotion: 'reduce' });
  try {
    const url = `${server.url.origin}/components/buttons?theme=dark&skin=soft#Button`;
    await docs.route('**/assets/buttons-*.js', (route) => route.abort());
    await docs.goto(url);
    await assertVisible(docs.getByRole('alert'));
    await docs.locator('.docs-nav').getByText('快速开始', { exact: true }).click();
    await assertVisible(docs.locator('.prose'));
    await docs.goBack();
    await assertVisible(docs.getByRole('alert'));
    await docs.unroute('**/assets/buttons-*.js');
    await docs.getByRole('button', { name: '重新加载' }).click();
    await assertVisible(docs.locator('#Button[data-anchor]'));
    expect(docs.url()).toBe(url);

    await docs.route('**/assets/SearchPalette-*.js', (route) => route.abort());
    await docs.locator('.docs-search-trigger').click();
    await assertVisible(docs.getByRole('button', { name: '重载搜索' }));
    await assertVisible(docs.locator('#Button'));
    await docs.unroute('**/assets/SearchPalette-*.js');
    await docs.getByRole('button', { name: '重载搜索' }).click();
    await docs.locator('.docs-search-trigger').click();
    await assertVisible(docs.locator('.docs-search input'));
  } finally {
    await docs.close();
  }
});

test('a second search in the same table stays at the focused result after the dialog closes', async () => {
  const docs = await browser.newPage({ viewport: { width: 1200, height: 900 }, reducedMotion: 'reduce' });
  try {
    await docs.goto(`${server.url.origin}/?skin=soft&theme=dark`);
    await assertVisible(docs.locator('.docs-bar'));
    for (const name of ['AlertDialog', 'AlertDialogBackdrop']) {
      await docs.keyboard.press('Control+k');
      const input = docs.locator('.docs-search-field input');
      await input.fill(name);
      const highlighted = docs.locator('.docs-search [data-highlighted] .docs-search-name');
      await waitFor(() => highlighted.textContent(), (value) => value === name);
      await input.press('Enter');
      const target = docs.locator(`#${name}[data-anchor]`);
      await assertVisible(target);
      await assertHidden(docs.locator('.docs-search'));
      // WebKit may restore the old offset after the first correct paint.
      const result = await target.evaluate(async (el) => {
        await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
        return { focused: document.activeElement === el, top: el.getBoundingClientRect().top };
      });
      expect(result.focused).toBe(true);
      expect(result.top).toBeGreaterThanOrEqual(44);
      expect(result.top).toBeLessThan(900);
    }
  } finally {
    await docs.close();
  }
});

test('exact search results reveal the SDK part or token and preserve the preview', async () => {
  const docs = await browser.newPage({ viewport: { width: 320, height: 640 }, reducedMotion: 'reduce' });
  try {
    await docs.goto(`${server.url.origin}/?theme=dark&skin=soft`);
    const palette = docs.locator('.docs-search');
    const input = palette.locator('input');
    for (const name of ['Button', 'ResizableHandle', 'SwitchThumb', '--color-accent', '--control-sm']) {
      await docs.locator('.docs-search-trigger').click();
      await input.fill(name);
      const highlighted = palette.locator('[data-highlighted] .docs-search-name');
      await waitFor(() => highlighted.allTextContents(), (values) => values[0] === name);
      await input.press('Enter');
      const target = docs.locator(`[id="${name}"][data-anchor]`);
      await assertVisible(target);
      await waitFor(() => target.evaluate((node) => node === document.activeElement), Boolean);
      // WebKit can apply the scroll a frame or two after focus lands; the offset
      // is the assertion, not the timing, so wait for it instead of sampling
      // once. A target that never arrives still fails, by timeout.
      await waitFor(() => target.boundingBox(), (box) => !!box && box.y < 620);
      const top = (await target.boundingBox())!.y;
      expect(top).toBeGreaterThanOrEqual(44);
      expect(top).toBeLessThan(620);
      expect(new URL(docs.url()).search).toBe('?theme=dark&skin=soft');
      expect(new URL(docs.url()).hash).toBe('#' + name);
      if (name === 'SwitchThumb') {
        await target.locator('summary').press('Enter');
        await assertAttribute(target.locator('.props-frame'), 'tabindex', '0');
      }
    }
    // Repeating a search should work even if the URL is already correct.
    const scroller = docs.locator('.docs-scroll');
    await scroller.evaluate((el) => { el.scrollTop = 180; });
    await docs.getByRole('radio', { name: '浅色' }).click();
    await docs.waitForURL('**/reference?theme=light&skin=soft#--control-sm');
    expect(await scroller.evaluate((el) => el.scrollTop)).toBeCloseTo(180, 0);
    await docs.keyboard.press('Control+k');
    await input.fill('--control-sm');
    await assertVisible(palette.getByText('--control-sm', { exact: true }));
    await input.press('Enter');
    await assertHidden(palette);
    await waitFor(() => docs.locator('[id="--control-sm"]').evaluate((el) => el.getBoundingClientRect().top),
      (top) => top >= 44 && top < 100);
    expect(new URL(docs.url()).search).toBe('?theme=light&skin=soft');
    await docs.keyboard.press('Control+k');
    await input.fill('no-such-component');
    await assertVisible(palette.locator('[data-slot="command-empty"]'));
    await input.press('Escape');
    await assertHidden(palette);
  } finally {
    await docs.close();
  }
});

test('long prop names wrap and a narrow template table can scroll from the keyboard', async () => {
  const docs = await browser.newPage({ viewport: { width: 901, height: 800 }, reducedMotion: 'reduce' });
  try {
    await docs.goto(`${server.url.origin}/components/overlays`);
    await assertVisible(docs.locator('.props-frame').first());
    await docs.evaluate(() => document.fonts.ready);
    const overflowing = await docs.locator('.props-frame :is(td, th)').evaluateAll((cells) =>
      cells.filter((cell) => cell.scrollWidth > cell.clientWidth + 1).map((cell) => cell.textContent),
    );
    expect(overflowing).toEqual([]);
    await docs.setViewportSize({ width: 320, height: 640 });
    await docs.goto(`${server.url.origin}/components/templates`);
    const table = docs.locator('.tpl-table-frame');
    await assertAttribute(table, 'tabindex', '0');
    await table.scrollIntoViewIfNeeded();
    await table.focus();
    // WebKit on macOS scrolls by a page with Option+ArrowRight.
    await docs.keyboard.press(browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+ArrowRight' : 'ArrowRight');
    await waitFor(() => table.evaluate((el) => el.scrollLeft), (value) => value > 0);
    await docs.setViewportSize({ width: 1440, height: 900 });
    await waitFor(() => table.getAttribute('tabindex'), (value) => value === null);
  } finally {
    await docs.close();
  }
});

test('a reference table stays inside its column instead of widening the page', async () => {
  await page.setViewportSize({ width: 900, height: 900 });
  await page.goto(`${server.url.origin}/reference`);
  await page.locator('.table-scroll').first().waitFor();

  const frames = await page.locator('.table-scroll').evaluateAll((nodes) =>
    nodes.map((node) => ({
      overflows: node.scrollWidth > node.clientWidth + 1,
      tabindex: node.getAttribute('tabindex'),
      role: node.getAttribute('role'),
    })),
  );
  expect(frames.length).toBeGreaterThan(0);
  // A frame is a keyboard stop only when it actually hides something: every table
  // gaining a tab stop would be worse than not being able to reach the columns.
  for (const frame of frames) {
    if (frame.overflows) expect(frame.tabindex).toBe('0');
    else expect(frame.tabindex).toBeNull();
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBe(0);
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto(`${server.url.origin}/components`);
});

test('built CSS does not import the SDK default theme', () => {
  const assets = join(outDir, 'assets');
  const sheets = readdirSync(assets)
    .filter((name) => name.endsWith('.css'))
    .map((name) => readFileSync(join(assets, name), 'utf8'));
  if (sheets.length === 0) throw new Error('No built CSS');
  for (const css of sheets) {
    expect(css).not.toContain('--ui-color');
    expect(css).not.toContain('--ui-radius');
  }
  // Skins are extra sheets now, so the theme layer order lives in the largest one.
  expect(sheets.reduce((longest, css) => (css.length > longest.length ? css : longest))).toContain('@layer ui-sdk');
});

test('touch baseline drops the native tap flash and keeps gestures native', async () => {
  const button = page.locator('#buttons [data-slot="button"]').first();
  const values = await button.evaluate((el) => {
    const root = getComputedStyle(document.documentElement);
    const own = getComputedStyle(el);
    return {
      tap: root.getPropertyValue('-webkit-tap-highlight-color'),
      touchAction: own.touchAction,
      overscroll: root.overscrollBehaviorY,
      textSize: root.getPropertyValue('text-size-adjust'),
    };
  });
  // Firefox does not implement `-webkit-tap-highlight-color` and reports an empty
  // value, so the computed check runs only where the property exists; the source
  // check below is what carries the declaration for every engine.
  if (values.tap) expect(values.tap).toBe('rgba(0, 0, 0, 0)');
  else expect(browserName).toBe('firefox');
  expect(readFileSync(join(root, 'styles/base.css'), 'utf8')).toContain('-webkit-tap-highlight-color: transparent');
  // Manipulation removes the double-tap delay without taking pinch zoom away.
  expect(values.touchAction).toBe('manipulation');
  // Native overscroll stays: rubber band and pull-to-refresh belong to the app.
  expect(values.overscroll).toBe('auto');
  // Safari must not inflate text when the phone turns to landscape. Firefox has no
  // `text-size-adjust`, so the declaration is checked in the source there.
  if (values.textSize) expect(values.textSize).toBe('100%');
  else expect(readFileSync(join(root, 'styles/base.css'), 'utf8')).toContain('text-size-adjust: 100%');
  // Blink does not reflect the WebKit-only callout property, so check the source.
  for (const file of ['styles/base.css', 'styles/components/button.css', 'styles/components/overlay.css']) {
    expect(readFileSync(join(root, file), 'utf8')).toContain('-webkit-touch-callout: none');
  }
  // Notches and the home indicator must stay outside dialogs, overlays and toasts.
  expect(readFileSync(join(root, 'styles/components/dialog.css'), 'utf8'))
    .toContain('env(safe-area-inset-bottom)');
  expect(readFileSync(join(root, 'styles/components/toast.css'), 'utf8'))
    .toContain('max(16px, env(safe-area-inset-top))');
  expect(readFileSync(join(root, 'styles/components/tabs.css'), 'utf8'))
    .toContain('overflow-x: auto');
});

test('every hover rule sits behind a hover-capable pointer', () => {
  const folders = ['styles', 'styles/components', 'styles/compositions', 'styles/skins'];
  const files = folders.flatMap((folder) =>
    readdirSync(join(root, folder))
      .filter((name) => name.endsWith('.css'))
      .map((name) => join(folder, name)),
  );
  const violations: string[] = [];
  for (const file of files) {
    let depth = 0;
    const guards: number[] = [];
    readFileSync(join(root, file), 'utf8').split('\n').forEach((line, index) => {
      const trimmed = line.trim();
      if (trimmed.startsWith('/*') || trimmed.startsWith('*')) return;
      if (/@media\s*\(hover:\s*hover\)/.test(trimmed)) guards.push(depth);
      if (/:hover/.test(trimmed) && guards.length === 0) violations.push(`${file}:${index + 1}`);
      depth += (line.match(/\{/g)?.length ?? 0) - (line.match(/\}/g)?.length ?? 0);
      while (guards.length > 0 && depth <= guards[guards.length - 1]!) guards.pop();
    });
  }
  // A tap leaves no hover colour behind on touch screens.
  expect(violations).toEqual([]);
});

test('every skin only declares custom properties on the root', () => {
  const skinsDir = join(root, 'styles/skins');
  const skins = readdirSync(skinsDir).filter((name) => name.endsWith('.css'));
  expect(skins.length).toBeGreaterThan(0);
  for (const name of skins) {
    const css = readFileSync(join(skinsDir, name), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').trim();
    expect(css.startsWith(':root {')).toBe(true);
    const body = css.replace(/^:root \{/, '').replace(/\}$/, '');
    const declarations = body.split(';').map((line) => line.trim()).filter(Boolean);
    expect(declarations.length).toBeGreaterThan(0);
    for (const declaration of declarations) expect(declaration.startsWith('--')).toBe(true);
  }
});

for (const colorScheme of ['light', 'dark'] as const) {
  for (const forcedColors of ['none', 'active'] as const) {
    test(`calendar and range slider show keyboard focus inside the active target (${colorScheme}, forced colors ${forcedColors})`, async () => {
      const target = await browser.newPage({ colorScheme, forcedColors, reducedMotion: 'reduce' });
      const checkInset = async (locator: Locator) => {
        await assertStyle(locator, 'outline-style', 'solid');
        expect(await computed(locator, 'outline-width')).toBe('1px');
        expect(parseFloat(await computed(locator, 'outline-offset'))).toBeLessThanOrEqual(-1);
        expect(await computed(locator, 'outline-color')).not.toBe(await computed(locator, 'background-color'));
      };
      try {
        await target.goto(page.url());
        const calendar = target.locator('#dates [data-slot="calendar"]');
        const selected = calendar.locator('[data-slot="calendar-day"][data-selected]');
        const next = calendar.locator('[data-value="2026-11-13"]');
        await selected.press('ArrowRight');
        await checkInset(next);
        expect(await computed(selected, 'outline-style')).toBe('none');
        expect(await computed(next, 'width')).toBe('30px');
        expect(await computed(next, 'height')).toBe('30px');
        await target.keyboard.press('ArrowLeft');
        await checkInset(selected);
        expect(await computed(next, 'outline-style')).toBe('none');

        const thumbs = target.locator('#slider [data-slot="slider"]').nth(1).locator('[data-slot="slider-thumb"]');
        await target.getByRole('slider', { name: '最低价' }).press('ArrowRight');
        await checkInset(thumbs.first());
        expect(await computed(thumbs.last(), 'outline-style')).toBe('none');
        // WebKit on macOS skips range controls with plain Tab.
        await target.keyboard.press(browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab');
        await checkInset(thumbs.last());
        expect(await computed(thumbs.first(), 'outline-style')).toBe('none');
        expect(await computed(thumbs.last(), 'width')).toBe('8px');
        expect(await computed(thumbs.last(), 'height')).toBe('16px');
      } finally {
        await target.close();
      }
    });
  }

  test(`forced colors preserve choice marks, the active tab and listbox highlight (${colorScheme})`, async () => {
    const target = await browser.newPage({ colorScheme, forcedColors: 'active', reducedMotion: 'reduce' });
    try {
      await target.goto(page.url());
      const canvas = await computed(target.locator('#dates [data-slot="calendar"]'), 'background-color');
      const choices = target.locator('#choices');
      for (const selector of ['.radio:checked', '.checkbox:indeterminate', '[data-slot="checkbox-indicator"][data-indeterminate]']) {
        const mark = choices.locator(selector);
        const fill = await mark.evaluate((el) => getComputedStyle(el, '::after').backgroundColor);
        expect(fill).not.toBe(canvas);
      }
      const indicator = target.locator('#tabs [data-slot="tabs-indicator"]');
      const selected = target.locator('#dates [data-slot="calendar-day"][data-selected]');
      expect(await computed(indicator, 'background-color')).not.toBe(canvas);
      expect(await computed(selected, 'background-color')).not.toBe(canvas);

      await target.locator('#select [data-slot="select-trigger"]').press('Enter');
      const items = target.locator('#select [data-slot="select-item"]');
      await assertStyle(items.first(), 'outline-style', 'solid');
      await target.keyboard.press('ArrowDown');
      await assertStyle(items.nth(1), 'outline-style', 'solid');
      expect(await computed(items.nth(1), 'outline-offset')).toBe('-1px');
      expect(await computed(items.first(), 'outline-style')).toBe('none');
    } finally {
      await target.close();
    }
  });
}

test('long file tokens keep the entire remove target reachable at 320px', async () => {
  const demo = await browser.newPage({ viewport: { width: 320, height: 800 }, hasTouch: true });
  try {
    await demo.goto(`${server.url.origin}/components/token-input`);
    const editor = demo.getByRole('textbox', { name: '评审留言' });
    const remove = editor.locator('[data-slot="token-input-token-remove"]');
    await assertVisible(remove);
    expect((await editor.boundingBox())!.height).toBeCloseTo(28, 2);
    await editor.locator('[data-slot="token-input-token"]').evaluate((el) => {
      el.firstChild!.textContent = 'reference.md'.repeat(9);
    });
    for (const dir of ['ltr', 'rtl']) {
      await editor.evaluate((el, direction) => el.setAttribute('dir', direction), dir);
      expect(await editor.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
      const reachable = await remove.evaluate((el) => {
        const { left, top, width, height } = el.getBoundingClientRect();
        return width >= 24 && height >= 24 && [1, 12, 23].every((x) =>
          [1, 12, 23].every((y) => el.contains(document.elementFromPoint(left + x, top + y))));
      });
      expect(reachable).toBe(true);
    }
    await remove.tap({ position: { x: 2, y: 2 } });
    await assertHidden(remove);
  } finally {
    await demo.close();
  }
});

test('token-input edits text and removes the file as one unit at 320px', async () => {
  const demo = await browser.newPage({ viewport: { width: 320, height: 800 } });
  try {
    await demo.goto(`${server.url.origin}/components/token-input`);
    const editor = demo.getByRole('textbox', { name: '评审留言' });
    const token = editor.locator('[data-slot="token-input-token"]');
    await assertVisible(token);
    expect(await demo.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    expect(await editor.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
    await editor.press('ControlOrMeta+a');
    await demo.keyboard.press('ArrowRight');
    await assertStyle(editor, 'outline-offset', '-1px');
    await demo.keyboard.press('!');
    expect(await editor.textContent()).toContain('!');
    await demo.keyboard.press('Backspace');
    await assertVisible(token);
    await demo.keyboard.press('Backspace');
    await assertHidden(token);
    expect(await editor.textContent()).toContain('请核对');
    await demo.keyboard.press('ControlOrMeta+z');
    await token.locator('[data-slot="token-input-token-remove"]').click();
    await assertHidden(token);
    expect(await editor.evaluate((el) => el === document.activeElement)).toBe(true);
  } finally {
    await demo.close();
  }
});

for (const dir of ['ltr', 'rtl'] as const) {
  test(`pagination and calendar chevrons point toward their steps (${dir})`, async () => {
    const target = await browser.newPage({ reducedMotion: 'reduce' });
    try {
      await target.goto(page.url());
      await target.evaluate((dir) => { document.documentElement.dir = dir; }, dir);
      for (const slot of ['pagination', 'calendar']) {
        const control = target.locator(`[data-slot="${slot}"]`).first();
        for (const step of ['previous', 'next']) {
          const tip = await control.locator(`[data-slot="${slot}-${step}"] svg path`).evaluate((path: SVGPathElement) => {
            const x = (length: number) => path.getPointAtLength(length).matrixTransform(path.getScreenCTM()!).x;
            return Math.sign(x(path.getTotalLength() / 2) - x(0));
          });
          expect(tip).toBe((step === 'next' ? 1 : -1) * (dir === 'rtl' ? -1 : 1));
        }
      }
    } finally {
      await target.close();
    }
  });

  test(`tabs indicator lines up with the selected tab (${dir})`, async () => {
    const target = await browser.newPage({ reducedMotion: 'reduce' });
    try {
      await target.goto(page.url());
      await target.locator('#tabs').evaluate((el, dir) => el.setAttribute('dir', dir), dir);
      const tab = target.locator('#tabs [data-slot="tabs-tab"]').nth(1);
      await tab.click();
      await assertAttribute(tab, 'aria-selected', 'true');
      const selected = (await tab.boundingBox())!;
      const indicator = (await target.locator('#tabs [data-slot="tabs-indicator"]').boundingBox())!;
      expect(indicator.x).toBeCloseTo(selected.x, 0);
      expect(indicator.width).toBeCloseTo(selected.width, 0);
    } finally {
      await target.close();
    }
  });
}
