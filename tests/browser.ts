import { afterAll, beforeAll, expect, test } from 'bun:test';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { chromium, type Browser, type Locator, type Page } from 'playwright';

const root = new URL('..', import.meta.url).pathname;
const outDir = join(root, 'dist');
const chromiumPath = process.env.CHROMIUM_PATH ?? '/opt/google/chrome/chrome';

let server: ReturnType<typeof Bun.serve> | undefined;
let browser: Browser;
let page: Page;

beforeAll(async () => {
  server = Bun.serve({
    port: 0,
    async fetch(request) {
      const url = new URL(request.url);
      const path = url.pathname === '/' ? '/index.html' : url.pathname;
      const file = Bun.file(join(outDir, path));
      if (await file.exists()) return new Response(file);
      return new Response(Bun.file(join(outDir, 'index.html')));
    },
  });

  browser = await chromium.launch({ executablePath: chromiumPath });
  page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  await page.goto(`http://localhost:${server.port}/`);
  await page.waitForSelector('[data-slot="button"]');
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

const box = async (selector: string) => {
  const b = await page.locator(selector).first().boundingBox();
  if (!b) throw new Error(`No box for ${selector}`);
  return b;
};

test('button baseline geometry and color', async () => {
  const button = page.locator('#buttons [data-slot="button"]', { hasText: '取消' }).first();
  const b = (await button.boundingBox())!;
  expect(b.height).toBe(30);
  const values = await button.evaluate((el) => {
    const s = getComputedStyle(el);
    return { radius: s.borderRadius, size: s.fontSize, bg: s.backgroundColor, border: s.borderColor };
  });
  expect(values.radius).toBe('6px');
  expect(values.size).toBe('12.5px');
  expect(values.bg).toBe('rgb(255, 255, 255)');
  expect(values.border).toBe('rgb(218, 215, 208)');
});

test('button variants', async () => {
  expect(await style('[data-variant="primary"]', 'background-color')).toBe('rgb(75, 91, 214)');
  expect(await style('[data-variant="primary"]', 'color')).toBe('rgb(255, 255, 255)');
  expect(await style('[data-variant="ghost"]', 'background-color')).toBe('rgba(0, 0, 0, 0)');
  expect(await style('[data-variant="ghost"]', 'border-color')).toBe('rgba(0, 0, 0, 0)');
  expect(await style('[data-variant="danger"]', 'background-color')).toBe('rgb(178, 60, 48)');
});

test('button sizes', async () => {
  expect((await box('[data-size="sm"]')).height).toBe(26);
  expect((await box('[data-size="lg"]')).height).toBe(36);
  const icon = await box('[data-size="icon"]');
  expect(icon.width).toBe(30);
  expect(icon.height).toBe(30);
});

test('disabled and pending come from real state', async () => {
  expect(await style('button:disabled', 'opacity')).toBe('0.45');

  const pending = page.locator('#buttons button', { hasText: '模拟保存' });
  await pending.click();
  await waitFor(() => pending.getAttribute('data-pending'), (value) => value === '');
  expect(await pending.getAttribute('aria-busy')).toBe('true');
  expect(await pending.getAttribute('aria-disabled')).toBe('true');
  expect(await style('#buttons [data-pending]', 'cursor')).toBe('progress');
  await waitFor(() => pending.getAttribute('data-pending'), (value) => value === null);
});

test('badge variants and tones', async () => {
  const plain = page.locator('.badge').first();
  expect(await plain.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe('rgb(245, 245, 245)');
  expect(await plain.evaluate((el) => getComputedStyle(el).borderColor)).toBe('rgb(233, 231, 226)');
  expect(await plain.evaluate((el) => getComputedStyle(el).borderRadius)).toBe('5px');

  const outline = page.locator('.badge[data-variant="outline"]').first();
  expect(await outline.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe('rgba(0, 0, 0, 0)');

  const solid = page.locator('.badge[data-variant="solid"][data-tone="info"]');
  expect(await solid.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe('rgb(75, 91, 214)');

  const pill = page.locator('.badge[data-shape="pill"]').first();
  expect(await pill.evaluate((el) => getComputedStyle(el).borderRadius)).toBe('999px');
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
  expect(values.bg).toBe('rgb(30, 30, 30)');
  expect(values.color).toBe('rgb(236, 235, 231)');
  expect(values.border).toBe('rgb(58, 57, 54)');

  await page.getByRole('radio', { name: '浅色' }).click();
  await waitFor(() => page.evaluate(() => document.documentElement.dataset.theme), (value) => value === 'light');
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
  await assertVisible(page.getByText('调整列表密度和显示内容，立即生效。'));
  await page.waitForTimeout(250);

  const before = (await content.boundingBox())!;
  const anchorWidth = await content.evaluate((el) => getComputedStyle(el).getPropertyValue('--anchor-width'));
  const triggerBox = (await trigger.boundingBox())!;
  await page.mouse.move(triggerBox.x + triggerBox.width / 2, triggerBox.y + triggerBox.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(250);
  const during = (await content.boundingBox())!;
  expect(await trigger.evaluate((el) => getComputedStyle(el).scale)).toBe('0.97');
  expect(during.x).toBe(before.x);
  expect(during.y).toBe(before.y);
  expect(await content.evaluate((el) => getComputedStyle(el).getPropertyValue('--anchor-width'))).toBe(anchorWidth);
  await page.mouse.up();
  await page.waitForTimeout(250);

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
  expect(tipStyle.bg).toBe('rgb(29, 28, 26)');
  expect(tipStyle.color).toBe('rgb(255, 255, 255)');
  expect(tipStyle.radius).toBe('5px');
  expect(await trigger.getAttribute('aria-describedby')).toContain('-content');
  await page.mouse.move(4, 4);
  await assertHidden(tip);
});

test('tooltip opens for keyboard focus in tab order', async () => {
  await page.evaluate(() => (document.activeElement as HTMLElement)?.blur());
  const trigger = page.locator('#overlays [data-slot="tooltip-trigger"]').first();
  let reached = false;
  for (let index = 0; index < 40; index += 1) {
    await page.keyboard.press('Tab');
    reached = await trigger.evaluate((el) => el === document.activeElement);
    if (reached) break;
  }
  expect(reached).toBe(true);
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

  await items.nth(2).click();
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

test('the toolbar groups the controls on one row', async () => {
  const toolbar = page.getByRole('toolbar', { name: '工作台工具栏' });
  await assertVisible(toolbar);
  expect(await toolbar.locator('[data-slot="segmented-control"]').count()).toBe(1);
  expect(await toolbar.locator('[data-slot="popover-trigger"]').count()).toBe(1);
  expect(await toolbar.locator('[data-slot="tooltip-trigger"]').count()).toBe(3);
});

test('built CSS does not import the SDK default theme', () => {
  const cssFile = readdirSync(join(outDir, 'assets')).find((name) => name.endsWith('.css'));
  if (!cssFile) throw new Error('No built CSS');
  const css = readFileSync(join(outDir, 'assets', cssFile), 'utf8');
  expect(css).not.toContain('--ui-color');
  expect(css).not.toContain('--ui-radius');
  expect(css).toContain('@layer ui-sdk');
});
