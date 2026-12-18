import { afterAll, beforeAll, expect, test } from 'bun:test';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { chromium, firefox, webkit, type Browser, type Locator, type Page } from 'playwright';
import { outDir, serveHandbook } from './handbook';
import { browserTest as heavy } from './browser-pool';
import { inspectSection } from '../scripts/section-metadata';
import { sectionPath } from '../src/docs/nav';

const root = new URL('..', import.meta.url).pathname;

const engines = { chromium, firefox, webkit } as const;
type BrowserName = keyof typeof engines;

function selectedBrowser(): BrowserName {
  const value = process.env.BROWSER ?? 'chromium';
  if (value in engines) return value as BrowserName;
  throw new Error(`BROWSER must be one of ${Object.keys(engines).join(', ')}, got ${value}`);
}

const browserName = selectedBrowser();
const engine = engines[browserName];
const chromiumPath = browserName === 'chromium' ? process.env.CHROMIUM_PATH : undefined;

let server: ReturnType<typeof serveHandbook>;
let browser: Browser;
beforeAll(async () => {
  server = serveHandbook();
  browser = await engine.launch(chromiumPath ? { executablePath: chromiumPath } : {});
});

function examplePath(id: string) {
  const file = join(root, 'src/sections', id + '.tsx');
  const { meta } = inspectSection(file, readFileSync(file, 'utf8'));
  return sectionPath(id, !!meta?.block);
}

async function open(page: Page, id: string, example = 1) {
  await page.goto(server.url.origin + examplePath(id), { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(({ id, example }) => {
    const section = document.getElementById(id);
    return section?.querySelectorAll('.example-preview')[example - 1]?.firstElementChild != null
      && !section.querySelector('.example-pending');
  }, { id, example });
  await page.locator(`#${id} .example-preview`).nth(example - 1).waitFor();
  await page.evaluate(() => document.fonts.ready);
}

function pageTest(name: string, body: (page: Page) => Promise<void>) {
  heavy(name, async () => {
    const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
    try {
      await body(page);
    } finally {
      await page.close();
    }
  });
}

/**
 * Open a panel only when its trigger says it is shut. The first example of a
 * section is the card-wall photograph, so several of them start open: a test
 * that clicked the trigger blindly would close the panel it came to inspect.
 */
async function ensureOpen(trigger: Locator) {
  if ((await trigger.getAttribute('aria-expanded')) !== 'true') await trigger.click();
}

afterAll(async () => {
  await browser?.close();
  server?.stop(true);
});

// 15s, not 6: the state itself arrives in a frame or two, but CI's WebKit is
// roughly three times slower than a laptop and a tab click can land behind a
// re-render. The timeout is the upper bound on a hang, not a duration anybody
// waits for in the passing case.
async function waitFor<T>(read: () => Promise<T>, ok: (value: T) => boolean, timeout = 15000) {
  const start = Date.now();
  let last: T | undefined;
  while (Date.now() - start < timeout) {
    last = await read();
    if (ok(last)) return last;
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
  // The last reading is the diagnosis: a CI log that says only "timed out" sends
  // the next hour to a machine that cannot reproduce it.
  throw new Error(`Timed out waiting for value; last saw ${(() => {
    try {
      return JSON.stringify(last);
    } catch {
      return String(last);
    }
  })()}`);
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

const computed = (locator: Locator, property: string) =>
  locator.evaluate((el, prop) => getComputedStyle(el).getPropertyValue(prop), property);

pageTest('the manual and skin workshop share one brand lockup', async (page) => {
  async function measure(path: string) {
    await page.goto(server.url.origin + path);
    await page.evaluate(() => document.fonts.ready);
    return page.locator('.snowdrop-brand').evaluate((brand) => {
      const pick = (element: Element) => {
        const rect = element.getBoundingClientRect();
        return { x: rect.x, y: rect.y, width: rect.width, height: rect.height };
      };
      return {
        brand: pick(brand),
        mark: pick(brand.querySelector('.snowdrop-brand-mark')!),
        text: pick(brand.querySelector('.snowdrop-brand-name')!),
      };
    });
  }

  expect(await measure('/')).toEqual(await measure('/skins'));
});

const assertStyle = (locator: Locator, property: string, value: string) =>
  waitFor(() => computed(locator, property), (actual) => actual === value);

// Two frames: enough for a state change that should *not* happen to have landed,
// without pinning the assertion to a duration the way `waitForTimeout` does.
const settle = (page: Page) =>
  page.evaluate(() => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));

pageTest('grouped actions keep independent disabled states', async (page) => {
  await open(page, 'buttons');
  const group = page.getByRole('group', { name: '发布排期' });
  const previous = group.getByRole('button', { name: '上周' });
  const next = group.getByRole('button', { name: '下周' });
  await previous.click();
  expect(await previous.isDisabled()).toBe(true);
  expect(await next.isEnabled()).toBe(true);
  await group.getByRole('button', { name: '今天' }).press('Enter');
  expect(await previous.isEnabled()).toBe(true);
  await next.click();
  expect(await next.isDisabled()).toBe(true);
});

pageTest('the theme choice reaches the document', async (page) => {
  await open(page, 'buttons');
  await page.getByRole('button', { name: /^配色/ }).click();
  await page.getByRole('menuitemradio', { name: '深色' }).click();
  await assertAttribute(page.locator('html'), 'data-theme', 'dark');
  expect(new URL(page.url()).searchParams.has('theme')).toBe(false);
  await page.reload();
  await assertAttribute(page.locator('html'), 'data-theme', 'dark');
  await page.getByRole('button', { name: /^配色/ }).click();
  await page.getByRole('menuitemradio', { name: '浅色' }).click();
  await assertAttribute(page.locator('html'), 'data-theme', 'light');
});

pageTest('no horizontal overflow at 320px, and wide tables scroll inside their frame', async (page) => {
  await open(page, 'table');
  await page.setViewportSize({ width: 320, height: 900 });
  try {
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);

    // Two tables on the page: the plain list and the density example. The
    // first one is the wider frame, which is the one that has to scroll.
    const frame = page.locator('#table .table-frame').first();
    await frame.scrollIntoViewIfNeeded();
    const sizes = await frame.evaluate((el) => ({ client: el.clientWidth, scroll: el.scrollWidth }));
    // Compare the frame's own boxes: an absolute width would bake in this
    // platform's scrollbar width, which the runner does not control.
    expect(sizes.scroll).toBeGreaterThan(sizes.client);
  } finally {
    await page.setViewportSize({ width: 1200, height: 900 });
  }
});

pageTest('popover opens, closes on an outside press, and returns focus', async (page) => {
  await open(page, 'overlays');
  const trigger = page.getByRole('button', { name: '视图选项' });
  const content = page.locator('[data-slot="popover-content"]');

  // The first example is the card-wall photograph, so the panel arrives open.
  // Close it first: what this test is about is the trigger, not the load state.
  await assertVisible(content);
  await page.keyboard.press('Escape');
  await assertHidden(content);

  await trigger.click();
  await assertVisible(content);
  await assertVisible(page.getByText('调整列表密度，立即生效。'));
  await trigger.click();
  await assertHidden(content);

  await trigger.click();
  await assertVisible(content);
  await page.getByRole('heading', { level: 1 }).click();
  await assertHidden(content);

  await trigger.click();
  await assertVisible(content);
  await page.keyboard.press('Escape');
  await assertHidden(content);
  expect(await page.evaluate(() => document.activeElement?.textContent?.includes('视图选项'))).toBe(true);
});

pageTest('a view-options popover applies on the spot', async (page) => {
  await open(page, 'overlays');
  const overlays = page.locator('#overlays');
  const view = overlays.getByRole('button', { name: '视图选项' }).first();
  const options = overlays.getByRole('dialog', { name: '视图选项' }).first();
  // The panel starts open for the card wall; the trigger still has to reopen it.
  await page.keyboard.press('Escape');
  await assertHidden(options);
  await view.click();
  await assertVisible(options);
  expect(await options.getByRole('button', { name: '取消' }).count()).toBe(0);
  const dense = options.getByRole('button', { name: '紧凑行高' });
  expect(await dense.getAttribute('aria-pressed')).toBe('true');
  await dense.click();
  await assertAttribute(dense, 'aria-pressed', 'false');
  await assertVisible(overlays.getByText('当前：舒适'));
  await dense.click();
  await assertAttribute(dense, 'aria-pressed', 'true');
  await assertVisible(overlays.getByText('当前：紧凑'));
  await options.getByRole('button', { name: '完成' }).click();
  await assertHidden(options);
  await assertVisible(overlays.getByText('当前：紧凑'));
});

pageTest('a toolbar filter applies as soon as it is ticked', async (page) => {
  await open(page, 'toolbar');
  const toolbar = page.locator('#toolbar');
  const filter = toolbar.getByRole('button', { name: '筛选' }).first();
  await assertVisible(toolbar.getByText('当前显示全部项目'));
  await filter.click();
  const popup = toolbar.getByRole('dialog', { name: '筛选' }).first();
  await assertVisible(popup);
  const assigned = popup.getByRole('checkbox', { name: '只看我负责的项目' });
  expect(await assigned.isChecked()).toBe(false);
  // This popover has no staged answer: ticking the box is the change.
  await assigned.check();
  await assertVisible(toolbar.getByText('已筛选：我负责的项目'));
  await popup.getByRole('button', { name: '完成' }).click();
  await assertHidden(popup);
  await filter.click();
  await assertVisible(popup);
  expect(await assigned.isChecked()).toBe(true);
  await page.keyboard.press('Escape');
  await assertHidden(popup);
});

pageTest('tooltip appears on hover and names its trigger', async (page) => {
  await open(page, 'overlays');
  const trigger = page.locator('#overlays [data-slot="tooltip-trigger"]').first();
  await trigger.scrollIntoViewIfNeeded();
  const box = (await trigger.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 6 });
  const tip = page.locator('#overlays [data-slot="tooltip-content"]').first();
  await assertVisible(tip);
  expect(await tip.textContent()).toBe('新建项目');
  expect(await trigger.getAttribute('aria-describedby')).toContain('-content');
  await page.mouse.move(4, 4);
  await assertHidden(tip);
});

pageTest('tooltip opens for keyboard focus in tab order', async (page) => {
  await open(page, 'overlays');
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

pageTest('segmented control selects, keeps a native radio, and follows arrow keys', async (page) => {
  await open(page, 'segmented');
  const seg = page.locator('#segmented [data-slot="segmented-control"]').first();
  const items = seg.locator('[data-slot="segmented-control-item"]');

  // The example starts on 成员 and the whole row is read at once: WebKit on CI
  // settles the group a frame after the page is ready, so the reading is polled
  // rather than sampled.
  await waitFor(
    () => items.evaluateAll((els) => els.map((el) => el.getAttribute('aria-checked'))),
    (states) => states.join() === 'false,true,false',
  );
  await items.nth(1).click();
  await assertAttribute(items.nth(1), 'aria-checked', 'true');
  await page.keyboard.press('ArrowRight');
  await assertAttribute(items.nth(2), 'aria-checked', 'true');
  await page.keyboard.press('ArrowLeft');
  await assertAttribute(items.nth(1), 'aria-checked', 'true');

  // The picked segment is a real radio, so a native form post carries it.
  await items.nth(2).click();
  expect(await seg.evaluate((el) => el.querySelector<HTMLInputElement>('input[type="radio"]:checked')?.value ?? null)).toBe('month');
});

pageTest('the toolbar keeps its groups and drops separators in a narrow container', async (page) => {
  await open(page, 'toolbar');
  const toolbar = page.getByRole('toolbar', { name: '工作台工具栏' });
  await assertVisible(toolbar);
  expect(await toolbar.locator('[data-slot="segmented-control"]').count()).toBe(1);
  expect(await toolbar.locator('[data-slot="popover-trigger"]').count()).toBe(1);
  expect(await toolbar.locator('[data-slot="tooltip-trigger"]').count()).toBe(2);
  expect(await toolbar.locator('[data-slot="menu-trigger"]').count()).toBe(1);

  const separator = toolbar.locator('.toolbar-separator').first();
  expect(await computed(separator, 'display')).not.toBe('none');
  // The breakpoint is a container query: the region, not the viewport, decides.
  // Narrowing the real wrapper is what a narrow panel does to the toolbar.
  const region = toolbar.locator('..');
  expect(await region.evaluate((el) => getComputedStyle(el).containerName)).toBe('toolbar');
  await region.evaluate((el) => {
    (el as HTMLElement).style.inlineSize = '220px';
  });
  try {
    expect(await computed(separator, 'display')).toBe('none');
  } finally {
    await region.evaluate((el) => {
      (el as HTMLElement).style.removeProperty('inline-size');
    });
  }

  await page.setViewportSize({ width: 320, height: 900 });
  try {
    await assertVisible(page.locator('.docs-drawer #toolbar'));
    for (const item of await toolbar.locator('.toolbar-separator').all()) {
      expect(await item.evaluate((el) => getComputedStyle(el).display)).toBe('none');
    }
  } finally {
    await page.setViewportSize({ width: 1200, height: 900 });
  }
});

pageTest('a failed contact save preserves the draft and retry updates the reset value', async (page) => {
  await open(page, 'field');
  const form = page.locator('#example-field-billing');
  const name = form.locator('[name="billingName"]');
  await name.fill('陈默');
  await form.getByRole('checkbox', { name: /模拟下次保存/ }).check();
  await form.getByRole('button', { name: '保存联系人' }).click();
  await assertVisible(form.getByRole('alert'));
  expect(await name.inputValue()).toBe('陈默');
  await form.getByRole('button', { name: '重试' }).click();
  await assertVisible(form.locator('output').filter({ hasText: '已保存 陈默' }));
  await assertHidden(form.getByRole('alert'));
  await name.fill('周野');
  await form.getByRole('button', { name: '恢复已保存值' }).click();
  expect(await name.inputValue()).toBe('陈默');
});

pageTest('a field reports its invalid state and keeps focus on the field', async (page) => {
  await open(page, 'fields');
  const invalid = page.locator('#fields .input[aria-invalid="true"]');
  await assertVisible(invalid);
  expect(await invalid.getAttribute('aria-invalid')).toBe('true');
  await invalid.click();
  expect(await invalid.evaluate((el) => el === document.activeElement)).toBe(true);
  await invalid.blur();
});

pageTest('input group clears text and returns focus to the field', async (page) => {
  await open(page, 'fields');
  const group = page.locator('#fields [data-slot="input-group"]');
  const input = group.locator('input');
  await input.click();
  await input.fill('abc');
  const clear = group.getByRole('button', { name: '清除' });
  await assertVisible(clear);
  await clear.click();
  expect(await input.inputValue()).toBe('');
  await assertHidden(clear);
  expect(await input.evaluate((el) => el === document.activeElement)).toBe(true);

  const addonGroup = page.locator('#fields .input-group');
  expect(await addonGroup.locator('.input-addon').first().textContent()).toBe('app.example.com/');
});

pageTest('a composite date control reports invalid input', async (page) => {
  await open(page, 'dates');
  const group = page.locator('#example-dates-picker .input-group').first();
  const input = group.getByRole('textbox');
  const initial = await input.inputValue();
  try {
    await input.fill('这不是日期');
    await input.blur();
    await assertAttribute(input, 'aria-invalid', 'true');
  } finally {
    await input.fill(initial);
    await input.blur();
  }
});

pageTest('SDK date and time segments edit from the keyboard', async (page) => {
  // The segmented date and time inputs live in the fields section, not in dates.
  await open(page, 'fields');
  for (const [slot, part] of [['date-input', 'day'], ['time-input', 'minute']] as const) {
    const group = page.locator(`#fields [data-slot="${slot}"]`).first();
    const segment = group.locator(`input[data-type="${part}"]`);
    const original = await segment.inputValue();
    await segment.press('ArrowUp');
    expect(await segment.inputValue()).not.toBe(original);
    await segment.press('ArrowDown');
    expect(await segment.inputValue()).toBe(original);
    await segment.blur();
  }
});

pageTest('SDK choices keep their checked state', async (page) => {
  await open(page, 'choices');
  const checkbox = page.getByRole('checkbox', { name: '显示日程', exact: true });
  const mixed = page.getByRole('checkbox', { name: '部分日历已选' });
  await assertAttribute(mixed, 'aria-checked', 'mixed');
  await checkbox.press('Space');
  await assertAttribute(checkbox, 'aria-checked', 'false');
  await checkbox.press('Space');
  await assertAttribute(checkbox, 'aria-checked', 'true');
});

pageTest('a native form collects the settings and resets', async (page) => {
  await open(page, 'fields');
  const form = page.locator('#fields form.panel');
  await form.locator('input[name="projectName"]').fill('内部工具');
  await form.locator('input[name="view"][value="list"]').check();
  await form.locator('input[name="compact"]').uncheck();
  await form.getByRole('button', { name: '保存设置' }).click();
  const note = page.locator('#fields output[role="status"]');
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

pageTest('the open example is a real dialog, drawn in the flow', async (page) => {
  await open(page, 'dialog');
  const stage = page.locator('#example-dialog-open .dialog-stage');
  const dialog = stage.getByRole('dialog', { name: '删除「设计系统」？' });
  await assertVisible(dialog);
  // It is not in the top layer, so it cannot cover the page that documents it.
  expect(await dialog.evaluate((node) => node.matches(':popover-open'))).toBe(false);
  const stageBox = await stage.boundingBox();
  const dialogBox = await dialog.boundingBox();
  expect(dialogBox!.width).toBeLessThan(stageBox!.width);
  await assertVisible(dialog.getByRole('button', { name: '确认删除' }));
});

pageTest('dialog traps initial focus, closes on Escape, and restores focus', async (page) => {
  await open(page, 'dialog');
  const example = page.locator('#example-dialog-confirm');
  const trigger = example.getByRole('button', { name: '删除项目' });
  await trigger.click();
  const dialog = example.locator('[data-slot="dialog-content"]');
  await assertVisible(dialog);
  expect(await dialog.getAttribute('role')).toBe('dialog');
  await waitFor(() => page.evaluate(() => document.activeElement?.textContent?.trim()), (value) => value === '取消');

  await page.keyboard.press('Escape');
  await assertHidden(dialog);
  expect(await page.evaluate(() => document.activeElement?.textContent?.includes('删除项目'))).toBe(true);

  await trigger.click();
  await assertVisible(dialog);
  await dialog.getByRole('button', { name: '确认删除' }).click();
  await assertHidden(dialog);
});

pageTest('a long dialog scrolls only its body, and its slow answer says it is working', async (page) => {
  await open(page, 'dialog');
  const example = page.locator('#example-dialog-long');
  await example.getByRole('button', { name: '归档项目' }).click();
  const dialog = example.locator('[data-slot="dialog-content"]');
  await assertVisible(dialog);

  // One scroll container, and it is the middle: the box itself no longer scrolls,
  // so the title and both answers stay on screen while the copy moves.
  const body = dialog.locator('.dialog-body');
  const overflow = await body.evaluate((node) => {
    const box = node.closest('[data-slot="dialog-content"]')!;
    return { body: node.scrollHeight - node.clientHeight, dialog: box.scrollHeight - box.clientHeight };
  });
  expect(overflow.body).toBeGreaterThan(0);
  expect(overflow.dialog).toBe(0);

  // A slow answer keeps the dialog up and reports the wait.
  const archive = dialog.getByRole('button', { name: '开始归档' });
  await archive.click();
  await waitFor(() => archive.getAttribute('data-pending'), (value) => value !== null);
  expect(await archive.getAttribute('aria-busy')).toBe('true');
  await assertHidden(dialog);
  expect(await page.evaluate(() => document.activeElement?.textContent?.includes('归档项目'))).toBe(true);
});

pageTest('alert dialog needs an explicit answer and returns focus', async (page) => {
  await open(page, 'dialog');
  const example = page.locator('#example-dialog-alert');
  const trigger = example.getByRole('button', { name: '删除工作区' });
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  const dialog = example.locator('[data-slot="alert-dialog-content"]');
  await assertVisible(dialog);
  expect(await dialog.getAttribute('role')).toBe('alertdialog');
  await waitFor(() => page.evaluate(() => document.activeElement?.textContent?.trim()), (value) => value === '取消');

  // An outside press does not answer it; only a button does.
  await page.mouse.click(12, 300);
  await settle(page);
  await assertVisible(dialog);

  await page.keyboard.press('Escape');
  await assertHidden(dialog);
  expect(await page.evaluate(() => document.activeElement?.textContent?.includes('删除工作区'))).toBe(true);

  await trigger.click();
  await assertVisible(dialog);
  await dialog.getByRole('button', { name: '确认删除' }).click();
  await assertHidden(dialog);
  await assertVisible(example.getByText('上一次：确认删除工作区'));
});

pageTest('the agenda places events by time, switches windows, and says when a day is empty', async (page) => {
  await open(page, 'agenda');
  const block = page.locator('#example-agenda-week .agenda');
  await assertVisible(block);

  // A week is seven columns and one of them is today.
  expect(await block.locator('.agenda-day').count()).toBe(7);
  expect(await block.locator('[data-today]').count()).toBeGreaterThan(0);

  // An event is a button named by its time range, not by a tooltip: a reader
  // hears when it starts before it hears what it is.
  const review = block.getByRole('button', { name: /10:30 到 12:00，\s*发布评审/ });
  await assertVisible(review);

  // The 日 control narrows the same data to one column instead of hiding it.
  await block.getByText('日', { exact: true }).click();
  await waitFor(() => block.locator('.agenda-day').count(), (count) => count === 1);
  expect(await block.locator('.agenda-range').textContent()).toContain('周四');

  // An empty day keeps the grid and offers one way out.
  const empty = page.locator('#example-agenda-empty .agenda');
  await assertVisible(empty.getByText('这一天没有安排'));
  await assertVisible(empty.getByRole('button', { name: '新建日程' }));
  expect(await empty.locator('.agenda-event').count()).toBe(0);
});

pageTest('agenda edits validate, cancel without changing the event and confirm removal', async (page) => {
  await open(page, 'agenda');
  const agenda = page.locator('#example-agenda-empty .agenda');
  const create = agenda.getByRole('button', { name: '新建日程' });
  const dialog = page.getByRole('dialog');
  const title = dialog.getByRole('textbox', { name: '标题' });
  const save = dialog.getByRole('button', { name: '保存' });
  await create.click();
  await save.click();
  await assertVisible(dialog.getByRole('alert'));
  await title.fill('发布复盘');
  await save.click();
  await assertHidden(dialog);
  const event = agenda.getByRole('button', { name: /09:00 到 10:00，\s*发布复盘/ });
  await event.click();
  await title.fill('草稿');
  await page.keyboard.press('Escape');
  await assertHidden(dialog);
  await waitFor(() => event.evaluate((el) => document.activeElement === el), Boolean);
  await event.press('Enter');
  expect(await title.inputValue()).toBe('发布复盘');
  await dialog.getByRole('checkbox', { name: '全天' }).check();
  await save.click();
  await agenda.locator('[data-allday]').filter({ hasText: '发布复盘' }).click();
  await dialog.getByRole('button', { name: '删除' }).click();
  await assertVisible(dialog.getByRole('alert'));
  await dialog.getByRole('button', { name: '确认删除' }).click();
  await assertVisible(create);
  expect(await agenda.locator('[data-allday]').count()).toBe(0);
});

pageTest('tabs select panels and follow arrow keys', async (page) => {
  await open(page, 'tabs');
  const tabs = page.locator('#tabs [data-slot="tabs-tab"]');
  // The keyboard is the contract, and it needs no pointer geometry: a click on a
  // tab that a slow CI re-layout is still moving is a click that can land on the
  // wrong one. Start from whatever the example marks selected, then move.
  await waitFor(
    () => page.locator('#tabs [data-slot="tabs-tab"][aria-selected="true"]').first().textContent(),
    (text) => text === '概览',
  );
  const selected = page.locator('#tabs [data-slot="tabs-tab"][aria-selected="true"]').first();
  await selected.focus();
  await page.keyboard.press('ArrowRight');
  await assertAttribute(tabs.nth(1), 'aria-selected', 'true');
  await assertVisible(page.locator('#tabs').getByText('林知'));

  await page.keyboard.press('ArrowRight');
  await assertAttribute(tabs.nth(2), 'aria-selected', 'true');
  await assertVisible(page.getByText('更新了按钮的按下反馈，并补充了深色主题的边界颜色。'));
  await assertAttribute(tabs.nth(1), 'aria-selected', 'false');
});

heavy('reduced motion drops the transitions and keeps the feedback', async () => {
  const reduced = await browser.newPage({ reducedMotion: 'reduce', colorScheme: 'light' });
  const noTransition = async (locator: Locator) => {
    const duration = await computed(locator, 'transition-duration');
    expect(duration.split(',').every((part) => part.trim() === '0s')).toBe(true);
  };
  try {
    await reduced.goto(`${server.url.origin}/components/buttons`);
    await reduced.locator('#buttons .example-preview').first().waitFor();
    await noTransition(reduced.locator('#buttons [data-slot="button"]').first());

    await reduced.goto(`${server.url.origin}/components/toolbar`);
    const toolbar = reduced.locator('#toolbar');
    await toolbar.getByRole('button', { name: '更多操作' }).first().click();
    const menu = toolbar.getByRole('menu');
    await assertVisible(menu);
    await noTransition(menu);
    await reduced.keyboard.press('Escape');
    await assertHidden(menu);

    await reduced.goto(`${server.url.origin}/components/accordion`);
    const accordion = reduced.locator('#accordion [data-slot="accordion-panel"]').first();
    await noTransition(accordion);
    const disclosure = reduced.getByRole('button', { name: '显示高级选项' });
    await disclosure.press('Enter');
    const disclosurePanel = reduced.locator('[data-slot="collapsible-panel"]');
    await assertVisible(disclosurePanel);
    await noTransition(disclosurePanel);
    await disclosure.press('Space');
    await assertHidden(disclosurePanel);

    await reduced.goto(`${server.url.origin}/components/slider`);
    // Dragging still works without the decorative motion. A single jump is not a
    // drag in WebKit: without intermediate pointer moves the sequence reads as a
    // click that moved, and the value never changes. The canary is named: the
    // range example has two thumbs and the vertical one has three columns.
    const slider = reduced.locator('#example-slider-canary [data-slot="slider"]').first();
    const thumb = slider.locator('[data-slot="slider-thumb"]').first();
    const thumbInput = slider.locator('[data-slot="slider-thumb-input"]');
    await thumb.hover();
    const position = (await thumb.boundingBox())!;
    const value = await thumbInput.inputValue();
    await reduced.mouse.down();
    try {
      for (const offset of [5, 10, 15, 20, 25]) {
        await reduced.mouse.move(position.x + position.width / 2 + offset, position.y + position.height / 2);
      }
      await waitFor(() => thumbInput.inputValue(), (current) => current !== value);
    } finally {
      await reduced.mouse.up();
    }

    await reduced.goto(`${server.url.origin}/components/toasts`);
    await reduced.getByRole('button', { name: '保存成功' }).click();
    const toast = reduced.locator('#example-toasts-feedback [data-slot="toast"]');
    await assertVisible(toast);
    await noTransition(toast);
    await toast.getByRole('button', { name: '关闭通知' }).click();
    await assertHidden(toast);
  } finally {
    await reduced.close();
  }
});

heavy('badge labels and progress values stay legible outside the white demo frame', async () => {
  const context = await browser.newContext();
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
    // One load, two schemes: the palette is a media query, not a route.
    for (const colorScheme of ['light', 'dark'] as const) {
      await target.emulateMedia({ colorScheme });
      const result = await new AxeBuilder({ page: target }).include('#contrast-probe').withRules(['color-contrast']).analyze();
      expect(result.violations.flatMap((issue) => issue.nodes.map((node) => node.target))).toEqual([]);
    }
  } finally {
    await context.close();
  }
});

heavy('no serious automated accessibility violations in the pages that hold the most kinds of part', async () => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  try {
    const auditPage = await context.newPage();
    const failures: unknown[] = [];
    // Three pages, two schemes: controls, data, and a whole application frame.
    for (const section of ['buttons', 'table', 'app-shell']) {
      await auditPage.goto(server.url.origin + examplePath(section));
      await auditPage.locator(`#${section} .example-preview`).first().waitFor();
      for (const colorScheme of ['light', 'dark'] as const) {
        await auditPage.emulateMedia({ colorScheme });
        const results = await new AxeBuilder({ page: auditPage }).withTags(['wcag2a', 'wcag2aa']).analyze();
        const serious = results.violations.filter((violation) => violation.impact === 'serious' || violation.impact === 'critical');
        // The element is part of the failure: `scrollable-region-focusable` on a
        // page with five frames says nothing about which frame, and the answer
        // has to be readable from the log rather than reproduced by hand.
        if (serious.length) {
          failures.push({
            section,
            colorScheme,
            ids: serious.map((violation) => `${violation.id} → ${violation.nodes.map((node) => node.target.join(' ')).join(' | ')}`),
          });
        }
      }
    }
    expect(failures).toEqual([]);
  } finally {
    await context.close();
  }
});

interface Overlay {
  name: string;
  /** The page the overlay lives on; every example of that section is mounted. */
  section: string;
  /** Where the audit looks: the panel itself, not the whole page. */
  scope: string;
  open: (target: Page) => Promise<void>;
  close?: (target: Page) => Promise<void>;
}

// Every panel is opened through its trigger, and the trigger is asked first:
// the first example of a section is the card-wall photograph, so its panel may
// already be open — clicking again would close the thing under audit.
const overlays: Overlay[] = [
  { name: 'menu', section: 'menu', scope: '[data-slot="menu-content"]', open: (target) => ensureOpen(target.locator('#menu [data-slot="menu-trigger"]').first()) },
  { name: 'select', section: 'select', scope: '[data-slot="select-content"]', open: (target) => ensureOpen(target.locator('#select [data-slot="select-trigger"]').first()) },
  { name: 'combobox', section: 'combobox', scope: '[data-slot="combobox-content"]', open: (target) => ensureOpen(target.locator('#combobox [data-slot="combobox-trigger"]').first()) },
  { name: 'popover', section: 'overlays', scope: '[data-slot="popover-content"]', open: (target) => ensureOpen(target.locator('#overlays [data-slot="popover-trigger"]').first()) },
  { name: 'dialog', section: 'dialog', scope: '#example-dialog-confirm [data-slot="dialog-content"]', open: (target) => ensureOpen(target.locator('#example-dialog-confirm [data-slot="dialog-trigger"]').first()) },
  {
    name: 'date picker',
    section: 'dates',
    scope: '[data-slot="date-picker-content"]',
    open: async (target) => {
      const trigger = target.getByRole('button', { name: '打开日历' }).first();
      await trigger.scrollIntoViewIfNeeded();
      await ensureOpen(trigger);
    },
  },
  {
    name: 'toast',
    section: 'toasts',
    scope: '#example-toasts-feedback [data-slot="toast"]',
    open: (target) => ensureOpen(target.getByRole('button', { name: '保存成功' })),
    close: (target) => target.locator('#example-toasts-feedback [data-slot="toast"]').getByRole('button', { name: '关闭通知' }).first().click(),
  },
  { name: 'alert dialog', section: 'dialog', scope: '#example-dialog-alert [data-slot="alert-dialog-content"]', open: (target) => ensureOpen(target.getByRole('button', { name: '删除工作区' }).first()) },
];

if (browserName === 'chromium') {
  for (const overlay of overlays) {
    heavy(`every overlay is accessible when open: ${overlay.name}`, async () => {
      const context = await browser.newContext({ colorScheme: 'light', reducedMotion: 'reduce' });
      try {
        const auditPage = await context.newPage();
        await auditPage.goto(`${server.url.origin}/components/${overlay.section}`);
        await auditPage.locator(`#${overlay.section} .example-preview`).first().waitFor();
        const panel = auditPage.locator(overlay.scope).last();
        for (const colorScheme of ['light', 'dark'] as const) {
          if (colorScheme === 'dark') await auditPage.emulateMedia({ colorScheme });
          await overlay.open(auditPage);
          await panel.waitFor({ state: 'visible' });
          const results = await new AxeBuilder({ page: auditPage })
            .include(overlay.scope)
            .withTags(['wcag2a', 'wcag2aa'])
            .analyze();
          const serious = results.violations.filter((violation) => violation.impact === 'serious' || violation.impact === 'critical');
          expect(serious.map(({ id, nodes }) => ({ colorScheme, id, targets: nodes.map(({ target }) => target) }))).toEqual([]);
          if (overlay.close) await overlay.close(auditPage);
          else await auditPage.keyboard.press('Escape');
          await panel.waitFor({ state: 'hidden' });
        }
      } finally {
        await context.close();
      }
    });
  }
}

pageTest('calendar renders a localized month and respects the range', async (page) => {
  await open(page, 'dates');
  const calendar = page.locator('#dates [data-slot="calendar"]');
  await assertVisible(calendar);
  expect(await calendar.locator('[data-slot="calendar-heading"]').textContent()).toBe('2026年11月');

  const selected = calendar.locator('[data-slot="calendar-day"][data-value="2026-11-12"]');
  expect(await selected.textContent()).toBe('12');
  expect(await selected.getAttribute('aria-label')).toContain('2026年11月12日');
  expect(await selected.getAttribute('aria-selected')).toBe('true');

  // The range is enforced by the control, not by the stylesheet.
  const beforeMin = calendar.locator('[data-slot="calendar-day"][data-value="2026-11-04"]');
  expect(await beforeMin.textContent()).toBe('4');
  expect(await beforeMin.getAttribute('aria-disabled')).toBe('true');

  await calendar.getByRole('button', { name: '下个月' }).click();
  await waitFor(
    () => calendar.locator('[data-slot="calendar-heading"]').textContent(),
    (label) => label === '2026年12月',
  );
});

pageTest('date picker writes the ISO value and closes on select', async (page) => {
  await open(page, 'dates');
  const trigger = page.locator('#example-dates-picker').getByRole('button', { name: '打开日历' });
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  const content = page.locator('#example-dates-picker [data-slot="date-picker-content"]');
  await assertVisible(content);
  expect(await content.getAttribute('aria-label')).toBe('选择日期');

  const day = content.locator('[data-slot="calendar-day"][data-value="2026-11-25"]');
  expect(await day.textContent()).toBe('25');
  expect(await day.getAttribute('aria-label')).toContain('2026年11月25日');
  await day.click();
  await assertHidden(content);
  expect(await page.locator('#example-dates-picker [data-slot="date-picker-input"]').inputValue()).toBe('2026/11/25');
  expect(await page.locator('input[name="due"]').inputValue()).toBe('2026-11-25');
  await assertVisible(page.getByText('当前：2026-11-25'));
});

pageTest('date picker opens from the keyboard', async (page) => {
  await open(page, 'dates');
  const trigger = page.locator('#example-dates-picker').getByRole('button', { name: '打开日历' });
  await trigger.focus();
  await page.keyboard.press('Enter');
  const content = page.locator('#example-dates-picker [data-slot="date-picker-content"]');
  await assertVisible(content);
  await page.keyboard.press('Escape');
  await assertHidden(content);
  expect(await page.evaluate(() => document.activeElement?.getAttribute('aria-label'))).toBe('打开日历');
});

pageTest('the initial menu leaves the next example uncovered and exposes file actions', async (page) => {
  await open(page, 'menu');
  const files = page.locator('#example-menu-files');
  const panel = files.getByRole('menu');
  await assertVisible(panel);
  await waitFor(() => panel.evaluate(el => {
    const frame = el.closest('.example-preview')!;
    return el.getBoundingClientRect().bottom <= frame.getBoundingClientRect().bottom;
  }), Boolean);
  await page.keyboard.press('Escape');
  const descriptions = page.locator('#example-menu-descriptions');
  await descriptions.getByRole('button', { name: '文件操作与说明' }).click();
  const disabled = descriptions.getByRole('menuitem', { name: /删除文件/ });
  await assertAttribute(disabled, 'aria-disabled', 'true');
  await assertVisible(disabled.getByText('此文件为只读'));
  await page.keyboard.press('Escape');
  await assertHidden(descriptions.getByRole('menu'));
});

pageTest('menu opens from the keyboard, highlights, and runs an item', async (page) => {
  await open(page, 'menu');
  const trigger = page.locator('#menu [data-slot="menu-trigger"]').first();
  const content = page.locator('#example-menu-files [data-slot="menu-content"]');
  // The example is the card-wall photograph, so its menu arrives open.
  await page.keyboard.press('Escape');
  await assertHidden(content);

  await trigger.scrollIntoViewIfNeeded();
  await trigger.focus();
  await page.keyboard.press('Enter');
  await assertVisible(content);
  expect(await content.getAttribute('role')).toBe('menu');

  // Opening highlights the first item, so the highlight moves with each ArrowDown
  // rather than appearing from nowhere.
  const items = content.locator('[data-slot="menu-item"]');
  await assertAttribute(items.nth(0), 'data-highlighted', '');
  await page.keyboard.press('ArrowDown');
  await assertAttribute(items.nth(1), 'data-highlighted', '');
  await page.keyboard.press('ArrowDown');
  await assertAttribute(items.nth(2), 'data-highlighted', '');
  expect(await page.locator('#menu [data-slot="menu-item"][data-highlighted]').count()).toBe(1);

  // Running an item closes the menu and hands the focus back to its trigger.
  await page.keyboard.press('Enter');
  await assertHidden(content);
  await assertAttribute(trigger, 'aria-expanded', 'false');
  expect(await trigger.evaluate((el) => el === document.activeElement)).toBe(true);
});

pageTest('menu checkbox and radio items stay open', async (page) => {
  await open(page, 'menu');
  const settings = page.locator('#example-menu-row-actions');
  const trigger = settings.locator('[data-slot="menu-trigger"]');
  const content = settings.locator('[data-slot="menu-content"]');
  await page.keyboard.press('Escape');
  await trigger.click();
  await assertVisible(content);

  // A checkbox item reports its own state and leaves the panel in place.
  const checkbox = content.locator('[data-slot="menu-checkbox-item"]');
  expect(await checkbox.getAttribute('aria-checked')).toBe('true');
  await checkbox.click();
  await assertAttribute(checkbox, 'aria-checked', 'false');
  await assertVisible(content);

  const compact = content.locator('[data-slot="menu-radio-item"]').nth(1);
  expect(await compact.getAttribute('aria-checked')).toBe('false');
  await compact.click();
  await assertAttribute(compact, 'aria-checked', 'true');
  await assertVisible(content);
  await page.keyboard.press('Escape');
  await assertHidden(content);
});

// The second level is a menu-content of its own (`data-nested`) opened by a row
// that is itself a menu-trigger. The example arrives closed — the card photo is
// the first one — so the whole path here is the one a keyboard reader takes.
pageTest('a submenu opens from the keyboard and closes before its menu does', async (page) => {
  await open(page, 'menu', 4);
  const frame = page.locator('#example-menu-submenu');
  const trigger = frame.locator('[data-slot="menu-trigger"]').first();
  const parent = frame.locator('[data-slot="menu-content"]').first();
  const subTrigger = parent.locator('[data-slot="menu-trigger"]');
  const sub = frame.locator('[data-slot="menu-content"][data-nested]');
  expect(await trigger.getAttribute('aria-expanded')).toBe('false');

  await trigger.focus();
  await page.keyboard.press('Enter');
  await assertVisible(parent);
  // Opening highlights the first row, so one ArrowDown lands on the only row
  // with a menu of its own.
  await page.keyboard.press('ArrowDown');
  await assertAttribute(subTrigger, 'data-highlighted', '');
  expect(await subTrigger.getAttribute('aria-expanded')).toBe('false');
  await assertHidden(sub);

  await page.keyboard.press('ArrowRight');
  await assertVisible(sub);
  await assertAttribute(subTrigger, 'aria-expanded', 'true');
  // A disabled row reports itself inside the second level too.
  const disabled = sub.getByRole('menuitem', { name: '归档到 2026-11-12' });
  await assertAttribute(disabled, 'aria-disabled', 'true');

  // Escape closes the level it was pressed in and hands focus back to the row
  // that opened it; the menu around it stays open.
  await page.keyboard.press('Escape');
  await assertHidden(sub);
  await assertVisible(parent);
  await assertAttribute(subTrigger, 'aria-expanded', 'false');
  expect(await subTrigger.evaluate((el) => el === document.activeElement)).toBe(true);
});

pageTest('select changes its value and submits it', async (page) => {
  await open(page, 'select');
  const owner = page.locator('#example-select-owner');
  const trigger = owner.locator('[data-slot="select-trigger"]');
  const content = owner.locator('[data-slot="select-content"]');
  // The example starts open for the card wall; close it, then open it by hand.
  await page.keyboard.press('Escape');
  await assertHidden(content);
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  await assertVisible(content);
  await waitFor(() => content.getAttribute('role'), (role) => role === 'listbox');

  const items = owner.locator('[data-slot="select-item"]');
  expect(await items.nth(0).getAttribute('aria-selected')).toBe('true');
  expect(await items.nth(3).getAttribute('aria-disabled')).toBe('true');
  await items.nth(1).hover();
  await assertAttribute(items.nth(1), 'data-highlighted', '');
  await assertVisible(items.nth(0).locator('[data-slot="select-item-indicator"]'));
  await assertHidden(items.nth(1).locator('[data-slot="select-item-indicator"]'));
  await items.nth(1).click();
  await assertHidden(content);
  expect(await owner.locator('[data-slot="select-value"]').textContent()).toBe('陈默');
  await assertVisible(owner.getByText('当前：陈默'));
  expect(await page.evaluate(() => document.querySelector<HTMLTextAreaElement>('#example-select-owner textarea[name="owner"]')?.value)).toBe('chen');
});

pageTest('select works from the keyboard', async (page) => {
  await open(page, 'select');
  const owner = page.locator('#example-select-owner');
  const trigger = owner.locator('[data-slot="select-trigger"]');
  const content = owner.locator('[data-slot="select-content"]');
  // The example starts open, so close it and let the keyboard open it again.
  // Escape is delivered to whatever has focus: without focusing the trigger the
  // dismissal depends on where the page happened to leave it.
  await trigger.focus();
  await page.keyboard.press('Escape');
  await assertHidden(content);
  await trigger.focus();
  await page.keyboard.press('Enter');
  await assertVisible(content);
  // Enter opens on the selected member (林知); one ArrowDown lands on the next.
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await assertHidden(content);
  expect(await owner.locator('[data-slot="select-value"]').textContent()).toBe('陈默');
  expect(await page.evaluate(() => document.querySelector<HTMLTextAreaElement>('#example-select-owner textarea[name="owner"]')?.value)).toBe('chen');
});

pageTest('searchable select filters in the panel and reports an empty list', async (page) => {
  await open(page, 'select', 2);
  const figure = page.locator('#example-select-searchable');
  const trigger = figure.locator('[data-slot="select-trigger"]');
  const content = figure.locator('[data-slot="select-content"]');
  const input = figure.locator('[data-slot="select-input"]');
  await trigger.scrollIntoViewIfNeeded();
  await ensureOpen(trigger);
  await assertVisible(content);

  await input.fill('陈');
  await waitFor(() => figure.locator('[data-slot="select-item"]:visible').count(), (count) => count === 1);
  expect(await figure.locator('[data-slot="select-item"]:visible').textContent()).toContain('陈默');

  await input.fill('zzz');
  await assertVisible(figure.locator('[data-slot="select-empty"]'));
  expect(await figure.locator('[data-slot="select-item"]:visible').count()).toBe(0);

  // The field keeps focus; Arrow keys move the highlight, Enter chooses.
  await input.fill('陈');
  await waitFor(() => figure.locator('[data-slot="select-item"]:visible').count(), (count) => count === 1);
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await assertHidden(content);
  expect(await trigger.textContent()).toContain('陈默');
  expect(await page.evaluate(() => document.querySelector<HTMLTextAreaElement>('#example-select-searchable textarea[name="owner"]')?.value)).toBe('chen');
});

pageTest('combobox filters, restores on Escape, and submits the value', async (page) => {
  await open(page, 'combobox');
  // Two comboboxes on the page: the single one starts open for the card wall,
  // so every lookup is scoped to its own figure.
  const single = page.locator('#example-combobox-single');
  const input = single.locator('[data-slot="combobox-input"]');
  const content = single.locator('[data-slot="combobox-content"]');
  await input.scrollIntoViewIfNeeded();
  expect(await input.inputValue()).toBe('林知');

  await input.click();
  await input.fill('周');
  expect(await single.locator('[data-slot="combobox-item"]:visible').allTextContents()).toEqual(['周野']);
  await page.keyboard.press('Escape');
  await assertHidden(content);
  expect(await input.inputValue()).toBe('林知');

  await input.click();
  await assertVisible(content);
  await input.fill('周');
  await single.locator('[data-slot="combobox-item"]:visible').first().click();
  await assertHidden(content);
  expect(await input.inputValue()).toBe('周野');
  expect(await page.locator('#combobox textarea[name="assignee"]').inputValue()).toBe('zhou');
  expect((await single.locator('[data-slot="combobox-item"]:visible').count())).toBe(0);
});

pageTest('combobox chips add and remove multiple values', async (page) => {
  await open(page, 'combobox');
  const multiple = page.locator('#example-combobox-multiple');
  const input = multiple.locator('[data-slot="combobox-input"]');
  await input.scrollIntoViewIfNeeded();
  const chips = multiple.locator('[data-slot="combobox-chip"]');
  expect(await chips.allTextContents()).toEqual(['设计系统', '文档']);

  await input.click();
  await input.fill('动效');
  await multiple.locator('[data-slot="combobox-item"]:visible').first().click();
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

pageTest('command filters, runs an action, and reports no matches', async (page) => {
  await open(page, 'command');
  const command = page.locator('#example-command-project');
  await command.scrollIntoViewIfNeeded();
  const input = command.locator('[data-slot="command-input"]');
  await input.fill('复制');

  const item = command.locator('[data-slot="command-item"]:visible').first();
  await assertVisible(item);
  expect(await item.getAttribute('data-highlighted')).not.toBeNull();
  await page.keyboard.press('Enter');
  await assertVisible(command.getByText('上一次：复制链接'));

  await input.fill('zzz');
  const empty = command.locator('[data-slot="command-empty"]');
  await assertVisible(empty);
  expect(await empty.textContent()).toBe('没有匹配的命令。');
  expect(await command.locator('[data-slot="command-item"]:visible').count()).toBe(0);
});

pageTest('pagination follows page changes', async (page) => {
  await open(page, 'pagination');
  const pagination = page.locator('#example-pagination-pages [data-slot="pagination"]');
  await pagination.scrollIntoViewIfNeeded();
  expect(await pagination.locator('[data-current]').textContent()).toBe('3');

  await pagination.getByRole('button', { name: '4', exact: true }).click();
  expect(await pagination.locator('[data-current]').textContent()).toBe('4');
  await assertVisible(page.getByText('第 4 / 12 页 · 共 236 项'));

  await pagination.getByRole('button', { name: '上一页' }).click();
  expect(await pagination.locator('[data-current]').textContent()).toBe('3');
});

pageTest('accordion opens one section at a time', async (page) => {
  await open(page, 'accordion');
  const triggers = page.locator('#example-accordion-basics [data-slot="accordion-trigger"]');
  // The example is a lazy chunk: the frame is on the page before its three rows
  // are, and a count read in that gap is zero on a slow runner.
  await waitFor(() => triggers.count(), (count) => count === 3);
  await assertAttribute(triggers.nth(0), 'aria-expanded', 'true');
  await assertAttribute(triggers.nth(1), 'aria-expanded', 'false');

  await triggers.nth(1).click();
  await assertAttribute(triggers.nth(1), 'aria-expanded', 'true');
  await assertAttribute(triggers.nth(0), 'aria-expanded', 'false');
  const panel = page.locator('#accordion [data-slot="accordion-panel"]').filter({ hasText: '完成 30 天后自动归档' });
  await assertVisible(panel);

  await triggers.nth(1).click();
  await assertAttribute(triggers.nth(1), 'aria-expanded', 'false');
  await assertHidden(panel);
});

pageTest('collapsible uses the SDK state for keyboard disclosure', async (page) => {
  await open(page, 'accordion');
  const disclosure = page.locator('[data-slot="collapsible"]');
  const trigger = disclosure.getByRole('button', { name: '显示高级选项' });
  const panel = disclosure.locator('[data-slot="collapsible-panel"]');
  await assertHidden(panel);
  await trigger.press('Enter');
  await assertAttribute(trigger, 'aria-expanded', 'true');
  await assertVisible(panel);
  expect(await trigger.getAttribute('aria-controls')).toBe(await panel.getAttribute('id'));
  await trigger.press('Space');
  await assertAttribute(trigger, 'aria-expanded', 'false');
  await assertHidden(panel);
});

pageTest('resizable sidebar follows the pointer, collapses, and restores from the keyboard', async (page) => {
  await open(page, 'resizable');
  const demo = page.locator('#example-resizable-sidebar');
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
  const handleBox = (await handle.boundingBox())!;
  // The 1px handle needs a whole-pixel target: Firefox rounds pointer coordinates,
  // so the fractional centre can land on the panel next to it and no drag starts.
  const start = Math.round(handleBox.x + handleBox.width / 2);
  const y = Math.round(handleBox.y + handleBox.height / 2);
  const origin = start - initial;

  await page.mouse.move(start, y);
  await page.mouse.down();
  try {
    await page.mouse.move(start + 38, y);
    await atWidth(initial + 38);
    expect(await panel.getAttribute('data-resizing-transition')).toBeNull();

    // Past three quarters of the minimum the panel collapses on its own.
    await page.mouse.move(origin + minimum * .35, y);
    await assertAttribute(panel, 'data-collapsed', '');
    expect(await panel.getAttribute('inert')).toBe('');

    // Reverse before the animation finishes, then keep dragging past the minimum.
    await page.mouse.move(origin + minimum * .75, y);
    await assertAttribute(handle, 'aria-valuenow', '27');
    await page.mouse.move(origin + minimum + 33, y);
    await atWidth(minimum + 33);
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

pageTest('slider follows the keyboard and keeps its two values', async (page) => {
  await open(page, 'slider');
  const slider = page.locator('#example-slider-canary [data-slot="slider"]');
  const thumb = slider.locator('[data-slot="slider-thumb-input"]');
  expect(await thumb.getAttribute('role')).toBe('slider');
  expect(await thumb.inputValue()).toBe('42');
  await thumb.focus();
  await page.keyboard.press('ArrowRight');
  expect(await thumb.inputValue()).toBe('43');
  expect(await slider.locator('[data-slot="slider-value"]').textContent()).toBe('43');

  const range = page.locator('#example-slider-range [data-slot="slider"]');
  expect(await range.locator('[data-slot="slider-thumb-input"]').count()).toBe(2);
  expect(await range.locator('[data-slot="slider-value"]').textContent()).toBe('240 – 680');
});

pageTest('slider keeps the thumb inside the rail, its marks in order, and a disabled value as text', async (page) => {
  await open(page, 'slider');
  const slider = page.locator('#example-slider-canary [data-slot="slider"]');

  // The marks are a composition, not an SDK part: three readings, in order.
  const marks = slider.locator('.slider-marks > *');
  expect(await marks.allInnerTexts()).toEqual(['0', '50', '100']);

  // `thumbAlignment="edge"` is what the examples use, and what the rail's pill
  // shape needs: at either end the thumb must stay between the rail's edges.
  const input = slider.locator('[data-slot="slider-thumb-input"]');
  await input.focus();
  for (const key of ['Home', 'End'] as const) {
    await page.keyboard.press(key);
    const geometry = await slider.evaluate((el) => {
      const box = (selector: string) => {
        const rect = el.querySelector(selector)!.getBoundingClientRect();
        return { x: rect.x, y: rect.y, width: rect.width, height: rect.height };
      };
      return { rail: box('[data-slot="slider-track"]'), thumb: box('[data-slot="slider-thumb"]') };
    });
    expect(geometry.thumb.x).toBeGreaterThanOrEqual(geometry.rail.x - 0.5);
    expect(geometry.thumb.x + geometry.thumb.width).toBeLessThanOrEqual(
      geometry.rail.x + geometry.rail.width + 0.5,
    );
    expect(geometry.thumb.y).toBeGreaterThanOrEqual(geometry.rail.y - 0.5);
    expect(geometry.thumb.y + geometry.thumb.height).toBeLessThanOrEqual(
      geometry.rail.y + geometry.rail.height + 0.5,
    );
  }

  // Disabled: out of the tab order, and the value is still text rather than a
  // position the reader has to estimate from the thumb.
  const held = page.locator('#example-slider-disabled [data-slot="slider"][data-disabled]');
  expect(await held.count()).toBe(1);
  expect(await held.locator('[data-slot="slider-thumb-input"]').isDisabled()).toBe(true);
  expect(await held.locator('[data-slot="slider-value"]').textContent()).toBe('60');

  // A range's thumbs stop at their neighbours instead of crossing.
  const low = page.locator('#example-slider-range').getByRole('slider', { name: '最低价' });
  expect(await low.getAttribute('max')).toBe('680');
});

pageTest('a vertical slider runs bottom-up and takes its column, not the page', async (page) => {
  await open(page, 'slider');
  // The fourth example is the one that turns the part on its side.
  const columns = page.locator('#example-slider-vertical [data-slot="slider"][data-orientation="vertical"]');
  expect(await columns.count()).toBe(3);
  const column = columns.first();
  expect(await column.locator('[data-slot="slider-value"]').textContent()).toBe('20');

  // Bottom is the minimum: a fifth of the rail is filled, measured from the end
  // the fill grows from, and the rail is taller than it is wide. Both boxes come
  // from one frame: two `boundingBox()` calls can straddle a reflow and compare a
  // box with a box that has already moved.
  const { rail, fill, thumb: thumbBox } = await column.evaluate((el) => {
    const box = (selector: string) => {
      const rect = el.querySelector(selector)!.getBoundingClientRect();
      return { x: rect.x, y: rect.y, width: rect.width, height: rect.height };
    };
    return {
      rail: box('[data-slot="slider-track"]'),
      fill: box('[data-slot="slider-indicator"]'),
      thumb: box('[data-slot="slider-thumb"]'),
    };
  });
  expect(rail.width).toBeLessThan(rail.height);
  // The rail reserves half a thumb at each end as a transparent border; the
  // visible scale runs between the two end thumb centres. A fifth of the value
  // is a fifth of that travel, and the fill ends on the thumb's centre.
  const travel = rail.height - thumbBox.height;
  expect(fill.y + fill.height).toBeCloseTo(rail.y + rail.height - (rail.height - travel) / 2, 0);
  expect(fill.height / travel).toBeCloseTo(0.2, 1);
  expect(fill.y).toBeCloseTo(thumbBox.y + thumbBox.height / 2, 0);

  // Up is more, which is the only thing that tells a reader the axis is turned.
  const input = column.locator('[data-slot="slider-thumb-input"]');
  await input.focus();
  await page.keyboard.press('ArrowUp');
  expect(await input.inputValue()).toBe('21');
  expect(await column.locator('[data-slot="slider-value"]').textContent()).toBe('21');

  // The rail keeps the horizontal slider's width, so the family still reads as
  // one set of shapes; the thumb turns with it.
  const { rail: turnedRail, thumb } = await column.evaluate((el) => {
    const box = (selector: string) => {
      const rect = el.querySelector(selector)!.getBoundingClientRect();
      return { x: rect.x, width: rect.width, height: rect.height };
    };
    return { rail: box('[data-slot="slider-track"]'), thumb: box('[data-slot="slider-thumb"]') };
  });
  expect(thumb.x + thumb.width / 2).toBeCloseTo(turnedRail.x + turnedRail.width / 2, 0);
  expect(thumb.width).toBeLessThan(turnedRail.width);
  expect(thumb.height).toBeGreaterThan(thumb.width);
});

pageTest('slider reaches both ends when grabbed off center', async (page) => {
  await open(page, 'slider');
  const slider = page.locator('#example-slider-canary [data-slot="slider"]');
  const track = slider.locator('[data-slot="slider-track"]');
  const handle = slider.locator('[data-slot="slider-thumb"]');
  const input = slider.locator('[data-slot="slider-thumb-input"]');
  await track.scrollIntoViewIfNeeded();
  const rail = (await track.boundingBox())!;
  for (const [grab, end, value] of [[0.8, 1, '100'], [0.2, 0, '0']] as const) {
    const thumb = (await handle.boundingBox())!;
    const middle = thumb.y + thumb.height / 2;
    await page.mouse.move(thumb.x + thumb.width * grab, middle);
    await page.mouse.down();
    await page.mouse.move(rail.x + rail.width * end + (end ? thumb.width : -thumb.width), middle, { steps: 4 });
    await page.mouse.up();
    expect(await input.inputValue()).toBe(value);
  }
});

pageTest('slider variants keep every handle on its horizontal travel', async (page) => {
  await open(page, 'slider');
  const variants = page.locator('#example-slider-variants [data-slot="slider"]');
  expect(await variants.count()).toBe(3);
  expect(await variants.evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-variant'))))
    .toEqual(['ring', 'line', 'color']);

  for (let index = 0; index < await variants.count(); index++) {
    const slider = variants.nth(index);
    const input = slider.locator('[data-slot="slider-thumb-input"]');
    await input.focus();
    for (const key of ['Home', 'End'] as const) {
      await page.keyboard.press(key);
      const { rail, thumb } = await slider.evaluate((el) => {
        const box = (selector: string) => el.querySelector(selector)!.getBoundingClientRect();
        return { rail: box('[data-slot="slider-track"]'), thumb: box('[data-slot="slider-thumb"]') };
      });
      expect(thumb.left).toBeGreaterThanOrEqual(rail.left - 0.5);
      expect(thumb.right).toBeLessThanOrEqual(rail.right + 0.5);
    }
  }
});

pageTest('progress exposes its value', async (page) => {
  await open(page, 'progress');
  // Scoped by example, not by "the first one on the page": which example the
  // page mounts first is the page's business, and a test that means "the ring"
  // should say so.
  const rings = page.locator('#example-progress-indeterminate [data-shape="circle"]');
  await assertAttribute(rings.first(), 'aria-valuenow', '72');
  // A gauge inside a block is still one progressbar per ring, and the one that
  // reports no value is the indeterminate ring, not whichever renders last.
  const unknown = page.locator('#example-progress-indeterminate [data-shape="circle"][data-indeterminate]');
  await assertVisible(unknown.locator('[data-slot="progress-indicator"]'));
  expect(await unknown.getAttribute('aria-valuenow')).toBeNull();
  expect(await unknown.getAttribute('data-indeterminate')).not.toBeNull();

  const bar = page.locator('#example-progress-uploading [data-slot="progress"]');
  await assertAttribute(bar, 'aria-valuenow', '64');
  await assertAttribute(bar, 'aria-valuemax', '100');
});

pageTest('toasts show their type, keep a short stack, and dismiss', async (page) => {
  await open(page, 'toasts');
  // Each example owns a separate queue.
  const feedback = page.locator('#example-toasts-feedback');
  const undo = page.locator('#example-toasts-undo');

  const successButton = feedback.getByRole('button', { name: '保存成功' });
  await successButton.scrollIntoViewIfNeeded();
  await successButton.click();
  // A toast lands in a named live region, and an empty one is not drawn.
  const region = feedback.locator('[data-slot="toast-region"]');
  await assertVisible(region);
  expect(await region.getAttribute('aria-label')).toBe('通知');
  const first = feedback.locator('[data-slot="toast"]').first();
  await assertVisible(first);
  expect(await first.getAttribute('data-type')).toBe('success');
  expect(await first.getAttribute('data-front')).not.toBeNull();
  await assertVisible(first.getByText('设置已保存'));
  await assertVisible(first.getByText('工作区设置已同步给 3 位成员。'));

  await first.getByRole('button', { name: '关闭通知' }).click();
  await assertHidden(first);

  // The undo example is the one whose toast carries an action: running it
  // closes the toast and replaces it with a confirmation.
  await undo.getByRole('button', { name: '保存设置' }).click();
  const saved = undo.locator('[data-slot="toast"]').first();
  await assertVisible(saved);
  await saved.getByRole('button', { name: '撤销' }).click();
  // The toast is replaced, so identity comes from its text, not its position.
  await waitFor(() => undo.locator('[data-slot="toast"]').count(), (count) => count === 1);
  await assertHidden(undo.getByText('设置已保存'));
  await assertVisible(undo.getByText('已撤销保存'));
  await undo.locator('[data-slot="toast"]').getByRole('button', { name: '关闭通知' }).first().click();
  await waitFor(() => undo.locator('[data-slot="toast"]').count(), (count) => count === 0);

  for (const name of ['新版本', '空间不足', '同步失败']) {
    await feedback.getByRole('button', { name }).click();
  }
  await waitFor(() => feedback.locator('[data-slot="toast"]').count(), (count) => count === 3);
  // CSS scope, not the region locator: Firefox crashes its renderer when the
  // role-scoped locator is evaluated right after the third toast mounts.
  const types = await feedback
    .locator('[data-slot="toast"]')
    .evaluateAll((items) => items.map((item) => item.getAttribute('data-type')));
  expect(types).toEqual(['error', 'warning', 'info']);

  for (let index = 0; index < 3; index += 1) {
    await waitFor(() => feedback.locator('[data-slot="toast"]').count(), (count) => count === 3 - index);
    await feedback.locator('[data-slot="toast"]').first().getByRole('button', { name: '关闭通知' }).click();
  }
  await waitFor(() => feedback.locator('[data-slot="toast"]').count(), (count) => count === 0);
});

pageTest('the table keeps its selection and density state', async (page) => {
  await open(page, 'table');
  // Two tables on the page; the density control belongs to the second example.
  const density = page.locator('#example-table-density');
  const table = density.locator('.table');
  const rows = table.locator('tbody tr');
  const check = rows.nth(0).locator('.checkbox');
  await density.locator('[data-slot="segmented-control-item"]', { hasText: '舒适' }).click();
  // The comfortable density is the CSS default, so it leaves no attribute behind.
  expect(await table.getAttribute('data-density')).toBeNull();

  expect(await check.isChecked()).toBe(true);
  await check.uncheck();
  expect(await check.isChecked()).toBe(false);
  await check.check();
  expect(await check.isChecked()).toBe(true);

  await density.locator('[data-slot="segmented-control-item"]', { hasText: '紧凑' }).click();
  await assertAttribute(table, 'data-density', 'compact');
  await density.locator('[data-slot="segmented-control-item"]', { hasText: '舒适' }).click();
  expect(await table.getAttribute('data-density')).toBeNull();

  const numeric = table.locator('.table-num').first();
  expect(await numeric.evaluate((el) => getComputedStyle(el).textAlign)).toBe('end');
});

pageTest('table selection spans filters and undo restores the deleted selection', async (page) => {
  await open(page, 'table');
  const example = page.locator('#example-table-density');
  const query = example.getByRole('textbox', { name: '筛选项目' });
  const checked = example.locator('tbody .checkbox:checked');
  await query.fill('周野');
  await example.getByRole('checkbox', { name: '选择所有匹配项目' }).click();
  expect(await checked.count()).toBe(2);
  await assertVisible(example.getByRole('button', { name: '导出已选（4）' }));
  await query.clear();
  expect(await checked.count()).toBe(4);
  await example.getByRole('button', { name: '预算（元）' }).click();
  await assertAttribute(example.locator('[aria-sort]'), 'aria-sort', 'ascending');
  await example.getByRole('button', { name: '设计系统的操作' }).click();
  await example.getByRole('menuitem', { name: '删除' }).click();
  await assertVisible(example.getByRole('button', { name: '导出已选（3）' }));
  await example.getByRole('button', { name: '撤销' }).click();
  expect(await checked.count()).toBe(4);
  await assertVisible(example.getByRole('button', { name: '设计系统的操作' }));
});

pageTest('Atlas moves a new task across views and keeps it after reload', async (page) => {
  await page.goto(server.url.origin + '/templates/apps/projects/preview');
  await page.getByRole('button', { name: '新建任务' }).click();
  const task = '核对发布清单与回滚窗口';
  await page.getByLabel('任务名称').fill(task);
  await page.getByRole('button', { name: '创建任务' }).click();
  await page.getByRole('button', { name: task }).click();
  await page.getByRole('combobox', { name: '阶段' }).selectOption({ label: '已完成' });
  await page.getByRole('button', { name: '保存更改' }).click();
  await page.locator('.kanban-card').filter({ hasText: task }).waitFor();
  await page.reload();
  await page.getByRole('button', { name: /任务列表/ }).click();
  await page.getByRole('searchbox', { name: '搜索任务' }).fill(task);
  await assertVisible(page.getByRole('row').filter({ hasText: task }).getByText('已完成'));
});

pageTest('Atlas mobile project shortcut closes the drawer and filters the board', async (page) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto(server.url.origin + '/templates/apps/settings/preview');
  await page.getByRole('button', { name: '切换导航' }).click();
  const drawer = page.getByRole('dialog');
  await drawer.getByRole('button', { name: /计费后台/ }).click();
  await drawer.waitFor({ state: 'hidden' });
  await assertVisible(page.getByRole('heading', { name: '看板', exact: true }));
  expect(await page.getByLabel('按项目筛选').inputValue()).toBe('计费后台');
});

pageTest('the template gallery and sidebar list the same apps and blocks exactly once', async (page) => {
  await page.goto(server.url.origin + '/templates');
  await assertVisible(page.locator('.gallery-index'));
  const cards = page.locator('.gallery-card');
  const paths = await cards.evaluateAll(links => links.map(link => (link as HTMLAnchorElement).pathname));
  const sidebar = await page.locator('.side-nav a[href^="/templates/"]').evaluateAll(links =>
    links.map(link => (link as HTMLAnchorElement).pathname));
  expect(paths).toEqual(sidebar);
  expect(new Set(paths).size).toBe(paths.length);
  expect(await page.locator('iframe').count()).toBe(0);
  await page.getByLabel('搜索模板').fill('会话');
  await cards.filter({ hasText: /^会话$/ }).click();
  await page.waitForURL('**/templates/blocks/chat');
  await assertVisible(page.locator('#chat-title'));
  await page.goBack();
  await assertVisible(page.getByLabel('搜索模板'));
  expect(await page.getByLabel('搜索模板').inputValue()).toBe('会话');
  await cards.filter({ hasText: 'AI 会话' }).click();
  await page.waitForURL('**/templates/apps/chat');
  await assertVisible(page.getByRole('heading', { level: 1, name: 'AI 会话' }));
});

pageTest('Atlas gallery opens an app detail with a preview and downloadable sources', async (page) => {
  await page.goto(server.url.origin + '/templates');
  await page.getByLabel('搜索模板').fill('收件箱');
  await page.locator('.gallery-card').filter({ hasText: '收件箱' }).click();
  await page.waitForURL('**/templates/apps/inbox');
  expect(await page.getByRole('link', { name: '独立打开' }).getAttribute('href')).toBe('/templates/apps/inbox/preview');
  await page.getByRole('button', { name: '手机', exact: true }).click();
  await assertVisible(page.frameLocator('iframe[title="收件箱"]').getByRole('button', { name: '写邮件' }));
  await page.getByRole('button', { name: '源码', exact: true }).click();
  await page.getByLabel('源码文件').selectOption('apps/messages.tsx');
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: '下载 ZIP' }).click();
  expect((await download).suggestedFilename()).toBe('atlas-inbox.zip');
});

pageTest('the release panel reads its blockers as data', async (page) => {
  await open(page, 'release-panel');
  const ready = page.locator('#example-release-panel-ready');
  const blocked = page.locator('#example-release-panel-blocked');
  expect(await ready.locator('.release-panel-status .badge').textContent()).toBe('可发布');
  expect(await ready.getByRole('button', { name: '立即发布' }).isDisabled()).toBe(false);
  expect(await blocked.locator('.release-panel-status .badge').textContent()).toBe('被阻塞');
  // The same blocker array drives the status, the footer and this disabled action.
  expect(await blocked.getByRole('button', { name: '立即发布' }).isDisabled()).toBe(true);
  const blockers = blocked.locator('.release-panel-blocker');
  expect(await blockers.count()).toBeGreaterThan(1);
  const departed = blockers.filter({ hasText: '吴桐' });
  await assertVisible(departed);
  expect(await departed.getByRole('button').isDisabled()).toBe(true);
});

pageTest('a conversation groups its runs and answers the line you quote', async (page) => {
  await open(page, 'chat');
  const frame = page.locator('#example-chat-release');
  const runs = frame.locator('.chat-run');

  // 林知 writes twice and gets one avatar: four messages, three runs.
  expect(await runs.count()).toBe(3);
  expect(await frame.locator('.chat-day').count()).toBe(1);
  expect(await runs.first().locator('.chat-text').count()).toBe(2);

  await runs.nth(2).getByRole('button', { name: '引用 周野 的消息' }).click();
  const chip = frame.locator('.chat-reply-chip');
  await assertVisible(chip);
  expect(await chip.textContent()).toContain('回复 周野');

  const field = frame.getByLabel('发送消息');
  await field.fill('附件收了，我核一下 80% 那条。');
  await field.press('Meta+Enter');

  // Sending adds the person to the log, carries the quote, and clears both the
  // field and the chip: one state change, not three.
  await waitFor(() => runs.count(), (count) => count === 4);
  const sent = runs.last();
  expect(await sent.locator('.chat-author').textContent()).toBe('你');
  expect(await sent.locator('.chat-quote-author').textContent()).toBe('周野：');
  expect(await sent.locator('.chat-text').textContent()).toBe('附件收了，我核一下 80% 那条。');
  expect(await field.inputValue()).toBe('');
  await assertHidden(chip);
});

pageTest('a table row menu runs its action', async (page) => {
  await open(page, 'table');
  const frame = page.locator('#example-table-density .table-frame');
  await frame.scrollIntoViewIfNeeded();
  const trigger = page.getByRole('button', { name: '设计系统的操作' });
  await trigger.click();
  const menu = page.locator('[data-slot="menu-content"]');
  await assertVisible(menu);
  await page.getByRole('menuitem', { name: '打开' }).click();
  await assertHidden(menu);
  // The row action closes its menu and hands focus back to the row's trigger.
  await assertAttribute(trigger, 'aria-expanded', 'false');
  expect(await trigger.evaluate((el) => el === document.activeElement)).toBe(true);
});

heavy('Markdown links open the same section on click and in a new tab', async () => {
  const docs = await browser.newPage();
  try {
    const search = '?skin=soft';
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

heavy('skipping navigation keeps the shared anchor and starts Tab in the reading column', async () => {
  const docs = await browser.newPage({ viewport: { width: 390, height: 800 } });
  try {
    const skip = docs.locator('.docs-skip');
    await docs.goto(server.url.href);
    await skip.press('Enter');
    expect(await docs.evaluate(() => document.activeElement?.id)).toBe('docs-content');
    await docs.keyboard.press('Tab');
    expect(await docs.locator('.docs-scroll :focus').count()).toBe(1);
    expect(new URL(docs.url()).hash).toBe('');

    await docs.goto(server.url.origin + '/reference#公开类');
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

heavy('both sidebar controls stay in the header and the contents follow the current route', async () => {
  const docs = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  try {
    await docs.goto(`${server.url.origin}/accessibility`);
    const bar = docs.locator('.docs-bar');
    const left = bar.locator('#docs-open');
    const right = bar.locator('#docs-contents');
    const contents = docs.getByRole('navigation', { name: '本页目录' });
    await assertVisible(docs.locator('.prose .code-highlighted'));
    await assertVisible(docs.locator('.snowdrop-brand-mark.kubai-icon-snowflake'));
    await assertAttribute(left, 'aria-expanded', 'true');
    await left.press('Enter');
    await assertAttribute(left, 'aria-expanded', 'false');
    await left.press('Enter');
    await assertAttribute(left, 'aria-expanded', 'true');
    await right.press('Enter');
    await assertHidden(contents);
    await right.press('Enter');
    const keyboard = contents.getByRole('link', { name: '只用键盘检查' });
    await keyboard.click();
    await assertAttribute(keyboard, 'aria-current', 'true');
    await docs.locator('.side-nav').getByRole('link', { name: '按钮', exact: true }).click();
    await assertVisible(contents.getByRole('link', { name: '用法' }));
    await assertHidden(keyboard);
    await docs.setViewportSize({ width: 390, height: 844 });
    await assertHidden(contents);
    await right.press('Enter');
    const drawer = docs.getByRole('dialog', { name: '本页目录' });
    await assertVisible(drawer);
    await docs.keyboard.press('Escape');
    await assertHidden(drawer);
    await waitFor(() => right.evaluate((el) => document.activeElement === el), Boolean);
    await right.press('Enter');
    await drawer.getByRole('link', { name: '尺寸', exact: true }).click();
    await assertHidden(drawer);
    await assertVisible(docs.locator('#example-buttons-sizes[data-anchor]'));
    expect(new URL(docs.url()).search).toBe('');
    await docs.locator('.docs-foot-link[rel="next"]').click();
    await assertVisible(docs.locator('#toggle-title'));
  } finally {
    await docs.close();
  }
});

heavy('a shared reference link opens at its heading and keeps the preview on navigation', async () => {
  const docs = await browser.newPage({ viewport: { width: 1440, height: 800 } });
  try {
    // Static hosts redirect directory indexes to a URL ending in a slash.
    await docs.goto(`${server.url.origin}/reference/?skin=soft#公开类`);
    await assertVisible(docs.locator('.docs-foot'));
    expect(await docs.locator('.docs-crumb-current').textContent()).toBe('Token 参考');
    const current = docs.locator('.docs-toc-link[aria-current]');
    await waitFor(() => current.textContent(), (text) => text === '公开类');
    const scroll = docs.locator('.docs-scroll');
    expect(await scroll.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
    await docs.locator('.docs-toc-link', { hasText: 'Token' }).click();
    await docs.waitForURL('**/reference?skin=soft#token');
    await docs.locator('.prose a[data-route="/theming"]').click();
    await docs.waitForURL('**/theming?skin=soft');
    await docs.locator('.prose a[data-route="/skins"]').click();
    await docs.waitForURL('**/skins?skin=soft');
    await docs.getByRole('button', { name: '高级设置' }).click();
    await docs.getByText('保留日常浅阴影').click();
    await docs.getByRole('button', { name: '获取代码' }).click();
    await assertVisible(docs.locator('.skins-output .code-highlighted'));
    expect(await docs.locator('.skins-output code').last().textContent()).not.toContain('--shadow-small-raised');
  } finally {
    await docs.close();
  }
});

heavy('resizing across the drawer breakpoint preserves the draft and selection', async () => {
  const docs = await browser.newPage({ viewport: { width: 1200, height: 850 }, reducedMotion: 'reduce' });
  try {
    await docs.goto(`${server.url.origin}/components/fields`);
    // Two examples on this page carry a field called `projectName`, and which one
    // the DOM lists first is the page's business: the draft is typed into the one
    // in the text-field example, so the test names that example.
    const input = docs.locator('#example-fields-text input[name="projectName"]');
    await input.waitFor();
    await docs.evaluate(() => document.fonts.ready);
    await input.fill('draft-2026');
    await input.evaluate((el: HTMLInputElement) => el.setSelectionRange(2, 6));
    for (const width of [320, 861, 860, 1200]) {
      await docs.setViewportSize({ width, height: 850 });
      await assertVisible(docs.locator(width <= 860 ? '.docs-drawer' : '.docs[data-nav="expanded"]'));
      // The draft and the caret are both this library's: the field is the same
      // field on both sides of the breakpoint, so neither moves.
      await waitFor(
        () => input.evaluate((el: HTMLInputElement) => [
          el === document.activeElement, el.value, el.selectionStart, el.selectionEnd,
        ]),
        (state) => state.join(' ') === 'true draft-2026 2 6',
      );
    }
  } finally {
    await docs.close();
  }
});

heavy('the drawer keeps keyboard focus inside the panel', async () => {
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
    await assertVisible(docs.locator('.props-frame').first());
  } finally {
    await docs.close();
  }
});

pageTest('gallery search keeps fast keystrokes and restores the filter on Back', async (page) => {
  await page.goto(`${server.url.origin}/components`);
  const query = page.getByRole('textbox', { name: '筛选组件' });
  const result = page.locator('.gallery-card').filter({ hasText: '组合框' });
  await query.pressSequentially('combobox');
  expect(await query.inputValue()).toBe('combobox');
  await page.waitForURL((url) => url.searchParams.get('q') === 'combobox');
  await result.click();
  await assertVisible(page.locator('#combobox-title'));
  await page.goBack();
  await assertVisible(result);
  expect(await query.inputValue()).toBe('combobox');
  await page.getByRole('button', { name: '清除筛选' }).click();
  await assertVisible(page.locator('.gallery-card').filter({ hasText: '日历与日期选择' }));
  expect(await page.locator('.gallery-card').filter({ hasText: '日程' }).count()).toBe(0);
});

heavy('gallery photos follow the selected scheme and the system setting', async () => {
  const gallery = await browser.newPage({ colorScheme: 'dark' });
  try {
    await gallery.addInitScript(() => localStorage.setItem('snowdrop-ui:theme', 'light'));
    await gallery.goto(`${server.url.origin}/components`);
    const photo = gallery.locator('.gallery-card img').first();
    const source = () => photo.evaluate((img: HTMLImageElement) => img.naturalWidth ? img.currentSrc : '');
    const light = await waitFor(source, (src) => src.includes('/shots/') && !src.includes('/shots/dark/'));
    await gallery.getByRole('button', { name: /^配色/ }).click();
    await gallery.getByRole('menuitemradio', { name: '系统' }).click();
    await waitFor(source, (src) => src === light.replace('/shots/', '/shots/dark/'));
    await gallery.emulateMedia({ colorScheme: 'light' });
    await waitFor(source, (src) => src === light);
    await gallery.getByRole('button', { name: /^配色/ }).click();
    await gallery.getByRole('menuitemradio', { name: '深色' }).click();
    await waitFor(source, (src) => src.includes('/shots/dark/'));
  } finally {
    await gallery.close();
  }
});

pageTest('usage controls update the preview and the copyable code, then reset together', async (page) => {
  await open(page, 'buttons');
  const example = page.locator('#example-buttons-usage');
  const button = example.getByRole('button', { name: '保存项目' });
  const preview = example.getByRole('button', { name: '预览', exact: true });
  const source = example.getByRole('button', { name: '代码', exact: true });
  const reset = example.getByRole('button', { name: '重置参数' });
  const code = example.locator('.code code');
  await assertAttribute(preview, 'aria-pressed', 'true');
  await assertAttribute(example.getByRole('button', { name: '调节参数' }), 'aria-expanded', 'true');
  expect(await reset.isDisabled()).toBe(true);
  await example.getByRole('combobox', { name: 'variant' }).click();
  await example.getByRole('option', { name: 'outline' }).click();
  await example.getByRole('radio', { name: 'lg' }).click();
  await example.getByRole('switch', { name: 'disabled' }).click();
  await assertAttribute(button, 'data-variant', 'outline');
  await assertAttribute(button, 'data-size', 'lg');
  expect(await button.isDisabled()).toBe(true);

  await source.click();
  await assertAttribute(source, 'aria-pressed', 'true');
  await assertHidden(example.locator('.example-live'));
  await assertVisible(code);
  expect(await code.textContent()).toMatch(/variant = ['"]outline['"], size = ['"]lg['"], disabled = true/);
  await example.getByRole('button', { name: '展开' }).click();
  await assertAttribute(example.getByRole('button', { name: '收起' }), 'aria-expanded', 'true');
  await preview.click();
  await assertHidden(code);
  await assertAttribute(button, 'data-size', 'lg');
  await reset.click();
  await assertAttribute(button, 'data-variant', 'primary');
  await assertAttribute(button, 'data-size', 'md');
  expect(await button.isEnabled()).toBe(true);
  await source.click();
  await assertAttribute(example.getByRole('button', { name: '展开' }), 'aria-expanded', 'false');
  expect(await code.textContent()).toMatch(/variant = ['"]primary['"], size = ['"]md['"], disabled = false/);
});

heavy('narrow usage keeps form values through parameter and code toggles', async () => {
  const docs = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await docs.goto(`${server.url.origin}/components/fields`);
    const example = docs.locator('#example-fields-text');
    const input = example.locator('input[name="projectName"]');
    const toggle = example.getByRole('button', { name: '调节参数' });
    await assertAttribute(toggle, 'aria-expanded', 'false');
    await input.fill('发布面板');
    await toggle.press('Enter');
    await example.getByRole('switch', { name: 'readOnly' }).click();
    expect(await input.isEditable()).toBe(false);
    await example.getByRole('button', { name: '代码', exact: true }).press('Enter');
    await assertVisible(example.locator('.code code'));
    await assertHidden(input);
    await example.getByRole('button', { name: '预览', exact: true }).press('Enter');
    await assertAttribute(toggle, 'aria-expanded', 'true');
    await toggle.click();
    await assertHidden(example.getByRole('group', { name: '示例参数' }));
    expect(await input.inputValue()).toBe('发布面板');
    expect(await input.isEditable()).toBe(false);
  } finally {
    await docs.close();
  }
});

pageTest('the docs sidebar marks the component you are reading', async (page) => {
  await page.goto(`${server.url.origin}/components/choices`);

  const row = page.locator('.nav-view[aria-current="page"]');
  await waitFor(() => row.count(), (count) => count === 1);
  expect((await row.textContent())?.trim()).toBe('选择控件');
  // The group that holds it is open on arrival: twenty components behind a
  // collapsed disclosure make the site look like it has four pages.
  expect(await page.locator('.nav-view').count()).toBeGreaterThan(20);
  expect(await page.locator('.docs-nav').getByText('基础', { exact: true }).count()).toBe(1);
  await page.goto(`${server.url.origin}/components`);
  // The index is a wall of cards; every card links to the page the sidebar
  // also lists, so the two ways into a section cannot drift apart.
  await assertVisible(page.locator('.gallery-index'));
  const cards = await page.locator('.gallery-card').evaluateAll((nodes) =>
    nodes.map((node) => (node as HTMLAnchorElement).pathname));
  const links = await page.locator('.side-nav a[href^="/components/"]').evaluateAll((nodes) =>
    nodes.map((node) => (node as HTMLAnchorElement).pathname));
  expect(links.sort()).toEqual(cards.sort());
});

pageTest('the narrow layout is a drawer: it opens, and a press outside closes it', async (page) => {
  await open(page, 'buttons');
  await page.setViewportSize({ width: 390, height: 844 });
  try {
    const drawer = page.locator('.docs-drawer .docs-nav');
    await page.locator('#docs-open').click();
    await waitFor(() => page.locator('.docs').getAttribute('data-drawer'), (value) => value === 'open');

    // A press *inside* the drawer keeps it open. The containment check used to read
    // the desktop panel's ref, which is null at this width, so every press looked
    // like a press outside and the drawer closed on its own rows.
    const group = page.locator('.docs-nav .nav-group').first();
    const groupBox = (await group.boundingBox())!;
    await page.mouse.click(groupBox.x + 8, groupBox.y + groupBox.height / 2);
    await settle(page);
    expect(await page.locator('.docs').getAttribute('data-drawer')).toBe('open');

    // Following a link navigates and takes the drawer with it.
    await drawer.getByRole('link', { name: '选择控件', exact: true }).click();
    await waitFor(() => page.evaluate(() => location.pathname), (value) => value === '/components/choices');
    await waitFor(() => page.locator('.docs').getAttribute('data-drawer'), (value) => value === null);

    await page.goto(`${server.url.origin}/components/buttons`);
    await page.locator('.nav-view').first().waitFor();
    await page.locator('#docs-open').click();
    await waitFor(() => page.locator('.docs').getAttribute('data-drawer'), (value) => value === 'open');

    // A press on the scrim is a press outside the panel.
    await page.mouse.click(370, 400);
    await waitFor(() => page.locator('.docs').getAttribute('data-drawer'), (value) => value === null);

    // Escape closes it too.
    await page.locator('#docs-open').click();
    await waitFor(() => page.locator('.docs').getAttribute('data-drawer'), (value) => value === 'open');
    await page.keyboard.press('Escape');
    await waitFor(() => page.locator('.docs').getAttribute('data-drawer'), (value) => value === null);
  } finally {
    await page.setViewportSize({ width: 1200, height: 900 });
  }
});

pageTest('the palette opens with the keyboard, filters, and navigates', async (page) => {
  await open(page, 'buttons');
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

heavy('a missing route or search chunk leaves the current handbook usable', async () => {
  const docs = await browser.newPage({ viewport: { width: 1200, height: 800 }, reducedMotion: 'reduce' });
  try {
    const url = `${server.url.origin}/components/buttons?skin=soft#Button`;
    // Every component page is one chunk now: break that chunk, not a section's.
    await docs.route('**/assets/ComponentPage-*.js', (route) => route.abort());
    await docs.goto(url);
    await assertVisible(docs.getByRole('alert'));
    await docs.locator('.docs-nav').getByText('快速开始', { exact: true }).click();
    await assertVisible(docs.locator('.prose'));
    await docs.goBack();
    await assertVisible(docs.getByRole('alert'));
    await docs.unroute('**/assets/ComponentPage-*.js');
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

heavy('a second search in the same table stays at the focused result after the dialog closes', async () => {
  const docs = await browser.newPage({ viewport: { width: 1200, height: 900 }, reducedMotion: 'reduce' });
  try {
    await docs.goto(`${server.url.origin}/?skin=soft`);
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
      // WebKit may restore the old offset after the first correct paint. The
      // landing place is the assertion; wait for it instead of sampling once.
      await waitFor(() => target.boundingBox(), (box) => !!box && box.y >= 44 && box.y < 900);
      expect(await target.evaluate((node) => node === document.activeElement)).toBe(true);
    }
  } finally {
    await docs.close();
  }
});

heavy('exact search results reveal the SDK part or token and preserve the preview', async () => {
  const docs = await browser.newPage({ viewport: { width: 320, height: 640 }, reducedMotion: 'reduce' });
  try {
    await docs.goto(`${server.url.origin}/?skin=soft`);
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
      // is the assertion, not the timing, so wait for it instead of sampling once.
      await waitFor(() => target.boundingBox(), (box) => !!box && box.y < 620);
      expect(new URL(docs.url()).search).toBe('?skin=soft');
      expect(new URL(docs.url()).hash).toBe('#' + name);
      if (name === 'SwitchThumb') {
        await target.locator('summary').press('Enter');
        await assertVisible(target.locator('dt').getByText('className'));
      }
    }
    // Repeating a search should work even if the URL is already correct.
    const scroller = docs.locator('.docs-scroll');
    await scroller.evaluate((el) => { el.scrollTop = 180; });
    await docs.getByRole('button', { name: /^配色/ }).click();
    await docs.getByRole('menuitemradio', { name: '浅色' }).click();
    await assertAttribute(docs.locator('html'), 'data-theme', 'light');
    await docs.waitForURL('**/reference?skin=soft#--control-sm');
    expect(await scroller.evaluate((el) => el.scrollTop)).toBeCloseTo(180, 0);
    await docs.keyboard.press('Control+k');
    await input.fill('--control-sm');
    await assertVisible(palette.getByText('--control-sm', { exact: true }));
    await input.press('Enter');
    await assertHidden(palette);
    await waitFor(() => docs.locator('[id="--control-sm"]').evaluate((el) => el.getBoundingClientRect().top),
      (top) => top >= 44 && top < 100);
    expect(new URL(docs.url()).search).toBe('?skin=soft');
    await docs.keyboard.press('Control+k');
    await input.fill('no-such-component');
    await assertVisible(palette.locator('[data-slot="command-empty"]'));
    await input.press('Escape');
    await assertHidden(palette);
  } finally {
    await docs.close();
  }
});

heavy('narrow prop lists keep the type, default and inline identifiers with their description', async () => {
  const docs = await browser.newPage({ viewport: { width: 320, height: 640 }, reducedMotion: 'reduce' });
  try {
    await docs.goto(`${server.url.origin}/components/buttons#Button`);
    const part = docs.locator('#Button');
    const disabled = part.locator('.props-row').filter({ has: docs.locator('dt').getByText('disabled', { exact: true }) });
    await assertVisible(disabled.locator('dt'));
    expect(await disabled.locator('.props-type').textContent()).toBe('boolean');
    expect(await disabled.locator('.props-default code').textContent()).toBe('false');
    expect(await disabled.locator('.props-summary code').textContent()).toBe('focusableWhenDisabled');
    await assertVisible(part.locator('dt').getByText('focusableWhenDisabled'));
    expect(await part.locator('.props-frame').first().getAttribute('tabindex')).toBeNull();
    const summary = part.locator('summary');
    const children = part.locator('dt').getByText('children');
    await assertHidden(children);
    await summary.press('Enter');
    await assertVisible(children);
    await summary.press('Space');
    await assertHidden(children);
  } finally {
    await docs.close();
  }
});

pageTest('a drawer names itself, dims the page, and gives the focus back to its trigger', async (page) => {
  await open(page, 'drawer');
  const example = page.locator('#example-drawer-members');
  const trigger = example.getByRole('button', { name: '查看成员' });
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();

  // The sheet is the same node the SDK positions, and the same role a dialog has.
  const sheet = page.locator('[data-slot="drawer-content"]');
  await assertVisible(sheet);
  expect(await sheet.getAttribute('role')).toBe('dialog');
  expect(await sheet.getAttribute('aria-modal')).toBe('true');
  expect(await sheet.getAttribute('data-side')).toBe('right');
  await assertVisible(page.locator('[data-slot="drawer-backdrop"]'));
  await assertVisible(sheet.getByText('项目成员'));
  expect(await sheet.getByText('吴桐').count()).toBe(1);

  // A drawer is dismissed like a dialog, and the page gets its caret back.
  await page.keyboard.press('Escape');
  await assertHidden(sheet);
  expect(await page.evaluate(() => document.activeElement?.textContent?.trim())).toBe('查看成员');
});

pageTest('a long drawer scrolls its body and keeps its answers on screen', async (page) => {
  await open(page, 'drawer');
  const example = page.locator('#example-drawer-long');
  const trigger = example.getByRole('button', { name: '编辑项目' });
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  const sheet = page.locator('[data-slot="drawer-content"]');
  await assertVisible(sheet);

  // One scroll container, and it is the middle: the sheet itself never scrolls,
  // so the title and both answers stay while the fields move.
  const overflow = await sheet.evaluate((node) => {
    const body = node.querySelector('.drawer-body') as HTMLElement;
    return { body: body.scrollHeight - body.clientHeight, sheet: node.scrollHeight - node.clientHeight };
  });
  expect(overflow.body).toBeGreaterThan(0);
  expect(overflow.sheet).toBe(0);

  const save = sheet.getByRole('button', { name: '保存修改' });
  const before = await save.boundingBox();
  await sheet.locator('.drawer-body').evaluate((node) => { (node as HTMLElement).scrollTop = node.scrollHeight; });
  const after = await save.boundingBox();
  expect(after!.y).toBeCloseTo(before!.y, 0);
  await assertVisible(save);
});

pageTest('a grouped palette keeps every result above the fold', async (page) => {
  await open(page, 'command');
  const grouped = page.locator('#example-command-grouped');
  await grouped.scrollIntoViewIfNeeded();

  const items = grouped.locator('[data-slot="command-item"]:visible');
  expect(await items.count()).toBe(3);
  expect(await grouped.locator('[data-slot="command-group-label"]:visible').allTextContents())
    .toEqual(['项目', '成员', '文件']);

  // The list's height budget counts the headings above the rows, so nothing
  // sits below a scroll the panel never shows.
  expect(
    await grouped.locator('[data-slot="command-list"]').evaluate((list) => list.scrollHeight - list.clientHeight),
  ).toBe(0);

  // The top hit is what Enter would run, so it is highlighted before any key,
  // and the caret belongs in the field rather than on a row.
  expect(await grouped.locator('[data-slot="command-item"][data-highlighted]').count()).toBe(1);
  await grouped.locator('[data-slot="command-input"]').focus();
  expect(await page.evaluate(() => document.activeElement?.getAttribute('aria-label'))).toBe('搜索命令');

  // A shortcut is announced through the row, not read from the hint.
  expect(await items.first().getAttribute('aria-keyshortcuts')).not.toBeNull();
  expect(await items.first().locator('[data-slot="command-shortcut"]').getAttribute('aria-hidden')).toBe('true');
});

pageTest('a month grid reads its own labels and moves by the keyboard', async (page) => {
  await open(page, 'dates');
  const example = page.locator('#example-dates-inline');
  const grid = example.locator('[data-slot="calendar-grid"]');
  await assertVisible(grid);

  // The grid and the visible heading name the same month, in the reader's locale,
  // and the selected day is the one the form would submit.
  expect(await grid.getAttribute('role')).toBe('grid');
  const heading = await example.locator('[data-slot="calendar-heading"]').textContent();
  expect(await grid.getAttribute('aria-label')).toBe((heading ?? '').trim());
  const selected = example.locator('[data-slot="calendar-day"][data-selected]');
  expect(await selected.getAttribute('data-value')).toBe('2026-11-12');
  expect(await selected.getAttribute('aria-selected')).toBe('true');
  expect(await selected.getAttribute('tabindex')).toBe('0');

  // A day before the minimum is closed but still announced: disabling it must
  // not remove it from the grid the arrow keys walk.
  const closed = example.locator('[data-slot="calendar-day"][data-value="2026-11-09"]');
  expect(await closed.getAttribute('aria-disabled')).toBe('true');
  // Intl puts a space before the weekday in some engines, so the label is matched
  // for its parts rather than as one string.
  expect(await closed.getAttribute('aria-label')).toMatch(/^2026年11月9日\s*星期一$/);

  // Outside days are off in this example, so every cell belongs to the month.
  expect(await example.locator('[data-slot="calendar-day"][data-outside]').count()).toBe(0);

  // The caret starts on the selected day and the arrow keys walk the cells from
  // there. Focus rather than a click: the figure below can sit over the grid's
  // centre at some heights, and the keyboard path is what is being tested.
  await selected.focus();
  await page.keyboard.press('ArrowRight');
  await waitFor(
    () => page.evaluate(() => document.activeElement?.getAttribute('aria-label')),
    (label) => /^2026年11月13日\s*星期五$/.test(label ?? ''),
  );
});

pageTest('a reference table stays inside its column instead of widening the page', async (page) => {
  await page.setViewportSize({ width: 900, height: 900 });
  await page.goto(`${server.url.origin}/reference`);
  await page.locator('.table-scroll').first().waitFor();

  const frames = await page.locator('.table-scroll').evaluateAll((nodes) =>
    nodes.map((node) => ({
      overflows: node.scrollWidth > node.clientWidth + 1,
      tabindex: node.getAttribute('tabindex'),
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
  const order = readFileSync(join(root, 'styles/index.css'), 'utf8').split(';')[0]!;
  const html = readFileSync(join(outDir, 'index.html'), 'utf8');
  expect(html).toContain('<style>' + order + '; @layer app;</style>');
  expect(html.indexOf(order)).toBeLessThan(html.indexOf('rel="stylesheet"'));
  expect(sheets.some((css) => css.includes('@layer ui-sdk'))).toBe(true);
});

pageTest('touch baseline drops the native tap flash and keeps gestures native', async (page) => {
  await open(page, 'buttons');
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
  for (const file of ['styles/base.css', 'styles/components/button.css', 'styles/primitives/collection.css']) {
    expect(readFileSync(join(root, file), 'utf8')).toContain('-webkit-touch-callout: none');
  }
  // Notches and the home indicator must stay outside dialogs, overlays and toasts.
  expect(readFileSync(join(root, 'styles/components/dialog.css'), 'utf8'))
    .toContain('env(safe-area-inset-bottom)');
  expect(readFileSync(join(root, 'styles/components/toast.css'), 'utf8'))
    .toContain('max(var(--space-4), env(safe-area-inset-top))');
  expect(readFileSync(join(root, 'styles/components/tabs.css'), 'utf8'))
    .toContain('overflow-x: auto');
});

test('every hover rule sits behind a hover-capable pointer', () => {
  const folders = ['styles', 'styles/primitives', 'styles/components', 'styles/compositions', 'styles/skins'];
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
    heavy(`calendar and range slider show keyboard focus inside the active target (${colorScheme}, forced colors ${forcedColors})`, async () => {
      const target = await browser.newPage({ colorScheme, forcedColors, reducedMotion: 'reduce' });
      const checkInset = async (locator: Locator) => {
        await assertStyle(locator, 'outline-style', 'solid');
        expect(await computed(locator, 'outline-width')).toBe('1px');
        expect(parseFloat(await computed(locator, 'outline-offset'))).toBeLessThanOrEqual(-1);
        expect(await computed(locator, 'outline-color')).not.toBe(await computed(locator, 'background-color'));
      };
      try {
        // One component per page now: the calendar and the slider live on
        // different addresses, so each gets its own load.
        await target.goto(`${server.url.origin}/components/dates`);
        const calendar = target.locator('#dates [data-slot="calendar"]');
        await calendar.waitFor();
        const selected = calendar.locator('[data-slot="calendar-day"][data-selected]');
        const next = calendar.locator('[data-value="2026-11-13"]');
        await selected.press('ArrowRight');
        await checkInset(next);
        expect(await computed(selected, 'outline-style')).toBe('none');
        await target.keyboard.press('ArrowLeft');
        await checkInset(selected);
        expect(await computed(next, 'outline-style')).toBe('none');

        await target.goto(`${server.url.origin}/components/slider`);
        const range = target.locator('#slider [data-slot="slider"]').nth(1);
        await range.waitFor();
        const thumbs = range.locator('[data-slot="slider-thumb"]');
        await target.getByRole('slider', { name: '最低价' }).press('ArrowRight');
        await checkInset(thumbs.first());
        expect(await computed(thumbs.last(), 'outline-style')).toBe('none');
        // WebKit on macOS skips range controls with plain Tab.
        await target.keyboard.press(browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab');
        await checkInset(thumbs.last());
        expect(await computed(thumbs.first(), 'outline-style')).toBe('none');
      } finally {
        await target.close();
      }
    });
  }

  heavy(`forced colors preserve choice marks, the active tab and listbox highlight (${colorScheme})`, async () => {
    const target = await browser.newPage({ colorScheme, forcedColors: 'active', reducedMotion: 'reduce' });
    try {
      // The canvas colour comes from the calendar, one page at a time.
      await target.goto(`${server.url.origin}/components/dates`);
      const calendar = target.locator('#example-dates-inline [data-slot="calendar"]');
      await calendar.waitFor();
      const canvas = await computed(calendar, 'background-color');
      const selected = calendar.locator('[data-slot="calendar-day"][data-selected]').first();
      expect(await computed(selected, 'background-color')).not.toBe(canvas);

      await target.goto(`${server.url.origin}/components/choices`);
      const choices = target.locator('#choices .example-preview');
      await choices.first().waitFor();
      for (const selector of ['.radio:checked', '.checkbox:indeterminate', '[data-slot="checkbox-indicator"][data-indeterminate]']) {
        const mark = choices.filter({ has: target.locator(selector) }).first().locator(selector).first();
        const fill = await mark.evaluate((el) => getComputedStyle(el, '::after').backgroundColor);
        expect(fill).not.toBe(canvas);
      }

      await target.goto(`${server.url.origin}/components/tabs`);
      const indicator = target.locator('#tabs [data-slot="tabs-indicator"]').first();
      await indicator.waitFor();
      expect(await computed(indicator, 'background-color')).not.toBe(canvas);

      // The select example starts open for the card wall: close it so the
      // keyboard still gets to open the listbox.
      await target.goto(`${server.url.origin}/components/select`);
      const owner = target.locator('#example-select-owner');
      const selectTrigger = owner.locator('[data-slot="select-trigger"]');
      await selectTrigger.waitFor();
      await target.keyboard.press('Escape');
      await assertHidden(owner.locator('[data-slot="select-content"]'));
      await selectTrigger.press('Enter');
      const items = owner.locator('[data-slot="select-item"]');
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

heavy('token-input edits text and removes the file as one unit', async () => {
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
    expect(await editor.evaluate((el) => el === document.activeElement)).toBe(true);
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
