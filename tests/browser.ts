import assert from 'node:assert/strict';
import { join } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { chromium } from 'playwright';
import type { Page } from 'playwright';

const root = join(import.meta.dir, '..');
const build = Bun.spawnSync(['bun', 'run', 'build'], { cwd: root, stdout: 'inherit', stderr: 'inherit' });
assert.equal(build.exitCode, 0, 'the production handbook must build');

// Serve the built handbook and an isolated consumer that imports the library directly.
const server = Bun.serve({
  hostname: '127.0.0.1',
  port: 0,
  async fetch(request) {
    const { pathname } = new URL(request.url);
    if (pathname === '/css-only') return new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><title>CSS consumer</title>
      <link rel="stylesheet" href="/styles/index.css">
      <button type="button" class="button" id="out">Outside</button>
      <main data-ui data-theme="light"><button type="button" id="plain">Plain</button>
      <div class="button-group" id="group"><button type="button" class="button" id="default">Cancel</button><button type="button" class="button" data-variant="secondary" id="secondary">Later</button><button type="button" class="button" data-variant="primary" id="inside">Save</button></div>
      <div class="button-group" id="hidden-group" hidden><button class="button">Hidden</button></div>
      <label class="choice"><input id="radio" class="radio" type="radio"> Radio</label>
      <label class="choice"><input id="checkbox" class="checkbox" type="checkbox"> Checkbox</label>
      <label class="choice"><input id="switch" class="toggle" type="checkbox" role="switch"> Switch</label>
      <label dir="rtl"><input id="rtl-switch" class="toggle" type="checkbox" role="switch" checked> RTL switch</label>
      <section data-ui data-theme="dark"><button type="button" id="dark" class="button">Nested theme</button></section></main></html>`, {
      headers: { 'content-type': 'text/html; charset=utf-8' },
    });
    if (pathname === '/tokens-only') return new Response(`<!doctype html><html lang="en" data-ui data-theme="dark"><meta charset="utf-8"><title>Token consumer</title>
      <link rel="stylesheet" href="/styles/tokens.css"><button class="button" style="background:var(--color-surface)">Save</button></html>`, {
      headers: { 'content-type': 'text/html; charset=utf-8' },
    });
    if (pathname === '/calendar-behavior') return new Response(Bun.file(join(root, 'behaviors/calendar.js')), { headers: { 'content-type': 'text/javascript' } });
    const path = pathname.startsWith('/styles/') ? join(root, pathname.slice(1)) : join(root, 'dist/handbook', pathname.slice(1), pathname.endsWith('/') ? 'index.html' : '');
    const file = Bun.file(path);
    return await file.exists() ? new Response(file) : new Response('Not found', { status: 404 });
  },
});

const origin = `http://127.0.0.1:${server.port}`;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH }).catch((error: unknown) => { server.stop(true); throw error; });
const errors: string[] = [];
const desktop = await browser.newContext({ viewport: { width: 1440, height: 960 }, colorScheme: 'light', reducedMotion: 'reduce' });
const page = await desktop.newPage();
page.on('pageerror', (error) => { errors.push(error.message); });
page.on('response', (response) => { if (!response.ok() && response.status() !== 304) errors.push(`${response.status()} ${response.url()}`); });

async function checkAccessibility(target: Page, label: string) {
  // Static swatches of disabled/loading button states are visual examples, not controls.
  const { violations } = await new AxeBuilder({ page: target }).exclude('.state-matrix').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  assert.deepEqual(violations.map(({ id, nodes }) => ({ id, selectors: nodes.map((node) => node.target) })), [], label);
}

try {
  await page.goto(origin);
  await page.locator('#title').waitFor();
  const chapters = await page.locator('main > .chapter').evaluateAll((sections) => sections.map((section) => section.id));
  assert.equal(chapters[0], 'foundations');
  assert(chapters.indexOf('templates') > chapters.indexOf('input-group'));
  assert.equal(await page.locator('a[download]').count(), 0);
  assert.equal(await Bun.file(join(root, 'dist/handbook/downloads/chat.tar.gz')).exists(), false);
  await page.evaluate(() => document.fonts.ready);
  const normal = page.getByRole('button', { name: '保存更改' });
  const heightOf = (selector: string) => page.locator(selector).evaluate((el) => el.getBoundingClientRect().height);
  assert.equal(await heightOf('.topbar'), 46);
  assert.equal(await page.locator('.sidebar').evaluate((el) => el.getBoundingClientRect().width), 252);
  assert.equal(await heightOf('.swatch-color >> nth=0'), 44);
  assert.equal(await page.locator('.swatch').count(), 14);
  assert.equal(await normal.evaluate((el) => getComputedStyle(el).height), '30px');
  assert.equal(await normal.evaluate((el) => getComputedStyle(el).fontSize), '12.5px');
  assert.equal(await heightOf('#sample-name'), 30);
  assert.equal(await heightOf('.task-row'), 40);
  const surfaceRoles = ['canvas', 'sidebar', 'surface', 'subtle', 'hover', 'sunken'] as const;
  const assertNeutralSurfaces = async () => {
    const colors = await page.locator('html').evaluate((root, roles) => {
      const probe = document.createElement('span');
      root.querySelector('body')!.append(probe);
      const samples = roles.map((role) => {
        probe.style.backgroundColor = `var(--color-${role})`;
        return getComputedStyle(probe).backgroundColor;
      });
      probe.remove();
      return samples;
    }, surfaceRoles);
    for (const [index, color] of colors.entries()) assert.match(color, /^rgb\((\d+), \1, \1\)$/, `surface role: ${surfaceRoles[index]}`);
    assert.equal(new Set(colors).size, surfaceRoles.length, 'neutral surface roles remain visually distinct');
  };
  await assertNeutralSurfaces();
  await checkAccessibility(page, 'light theme');
  if (process.env.SCREENSHOT_DIR) await page.screenshot({ path: join(process.env.SCREENSHOT_DIR, 'design-system-desktop.png') });

  const dark = page.getByRole('radio', { name: '深色', exact: true });
  await dark.locator('..').click();
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
  assert.equal(await normal.evaluate((element) => getComputedStyle(element).backgroundColor), 'rgb(142, 154, 243)');
  await assertNeutralSurfaces();
  await checkAccessibility(page, 'default dark theme');
  const darkOpener = page.getByRole('button', { name: '删除记录…' });
  await darkOpener.click();
  const darkDialog = page.getByRole('dialog', { name: '删除演示记录？' });
  await darkDialog.waitFor();
  await checkAccessibility(page, 'default dark confirmation dialog');
  await page.keyboard.press('Escape');
  await darkDialog.waitFor({ state: 'hidden' });
  if (process.env.SCREENSHOT_DIR) await page.screenshot({ path: join(process.env.SCREENSHOT_DIR, 'design-system-dark.png') });
  await page.getByText('显示偏好', { exact: true }).click();
  await page.getByLabel('对比度', { exact: true }).selectOption('more');
  await checkAccessibility(page, 'dark theme with enhanced contrast');
  await page.getByLabel('内容密度', { exact: true }).selectOption('compact');
  await page.getByLabel('侧栏密度', { exact: true }).selectOption('compact');
  assert.equal(await normal.evaluate((el) => getComputedStyle(el).height), '30px');
  assert.equal(await heightOf('.sidebar .index-link >> nth=0'), 26);
  assert.equal(await heightOf('.task-row'), 34);
  await page.reload();
  assert.equal(await dark.isChecked(), true);
  assert.equal(await page.locator('html').getAttribute('data-density'), 'compact');
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.getByRole('radio', { name: '跟随系统', exact: true }).locator('..').click();
  assert.equal(await normal.evaluate((element) => getComputedStyle(element).backgroundColor), 'rgb(142, 154, 243)');
  await page.getByRole('radio', { name: '浅色', exact: true }).locator('..').click();
  await page.keyboard.press('Control+k');
  const search = page.getByRole('searchbox', { name: '搜索组件或章节' });
  assert.equal(await search.evaluate((el) => getComputedStyle(el).outlineStyle), 'none');
  await search.fill('表单');
  await search.press('Enter');
  await page.waitForURL('**/#fields');
  assert.equal(await page.getByRole('dialog', { name: '搜索组件' }).isVisible(), false);
  const tab = page.getByRole('tab', { name: '概览' });
  await tab.focus();
  await page.keyboard.press('ArrowRight');
  assert.equal(await page.getByRole('tab', { name: '看板' }).getAttribute('aria-selected'), 'true');
  await page.getByRole('tabpanel', { name: '看板' }).waitFor();

  const general = page.locator('#general');
  const dataTable = general.getByRole('table', { name: '示例资料' });
  const measureRow = () => dataTable.locator('tbody tr').first().evaluate((el) => el.getBoundingClientRect().height);
  const regularRow = await measureRow();
  await dataTable.evaluate((el) => { el.dataset.density = 'compact'; });
  assert((await measureRow()) < regularRow);
  await dataTable.evaluate((el) => { delete el.dataset.density; });
  await general.getByRole('button', { name: /显示选项/ }).click();
  await general.getByRole('button', { name: '交替行底色' }).click();
  assert.equal(await general.getByRole('table', { name: '示例资料' }).getAttribute('data-variant'), 'striped');
  await general.getByRole('button', { name: '下一页' }).click();
  assert.equal(await general.getByText('阅读趋势').isVisible(), true);
  await general.getByRole('searchbox', { name: '筛选示例表格' }).fill('没有匹配的关键词');
  await general.getByRole('heading', { name: '没有找到资料' }).waitFor();
  await general.getByRole('button', { name: '清空搜索' }).click();
  await general.getByRole('button', { name: '打开抽屉' }).click();
  const sampleDrawer = general.getByRole('dialog', { name: '资料详情' });
  await sampleDrawer.waitFor();
  await page.keyboard.press('Escape');
  await sampleDrawer.waitFor({ state: 'hidden' });
  const templatePage = await desktop.newPage();
  for (const name of ['打开三栏模板', '打开设置模板', '打开对话模板']) {
    const href = await page.getByRole('link', { name }).getAttribute('href');
    assert(href);
    assert.equal((await templatePage.goto(new URL(href, origin).href))?.status(), 200);
    await templatePage.getByRole('main').waitFor();
  }
  await templatePage.close();

  const busy = page.getByRole('button', { name: '模拟保存' });
  await busy.click();
  assert.equal(await busy.getAttribute('aria-busy'), 'true');
  assert.equal(await busy.evaluate((el) => getComputedStyle(el, '::after').animationName), 'none');
  await page.getByText('模拟保存完成。').waitFor();
  assert.equal(await busy.getAttribute('aria-busy'), null);

  const opener = page.getByRole('button', { name: '删除记录…' });
  await opener.focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  assert.equal(await opener.evaluate((el) => el.matches(':focus-visible')), true);
  assert.equal(await opener.evaluate((el) => getComputedStyle(el).outlineStyle), 'none');
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: '删除演示记录？' });
  await dialog.waitFor();
  assert.equal(await dialog.getByRole('button', { name: '取消' }).evaluate((el) => el === document.activeElement), true);
  await checkAccessibility(page, 'open dialog');
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden' });
  assert.equal(await opener.evaluate((el) => el === document.activeElement), true);
  await opener.click();
  const destructive = dialog.getByRole('button', { name: '删除记录', exact: true });
  await page.mouse.move(0, 0);
  await destructive.focus();
  const restingBackground = await destructive.evaluate((el) => getComputedStyle(el).backgroundColor);
  await page.keyboard.down('Space');
  const pressed = await destructive.evaluate((el) => {
    const { backgroundColor, color } = getComputedStyle(el);
    const [red = 0, green = 0, blue = 0] = backgroundColor.match(/[\d.]+/g)?.map(Number) ?? [];
    return { backgroundColor, color, danger: red > green * 2 && red > blue * 2, active: el.matches(':active') };
  });
  assert.equal(pressed.active, true);
  assert.equal(pressed.danger, true, 'keyboard press must keep the destructive background');
  assert.notEqual(pressed.backgroundColor, restingBackground);
  assert.equal(pressed.color, 'rgb(255, 255, 255)');
  await page.keyboard.up('Space');
  await page.getByText('已确认：没有实际删除数据。').waitFor();

  const settings = page.locator('#settings-form');
  const workspace = settings.getByRole('textbox', { name: '工作区名称' });
  const save = settings.getByRole('button', { name: '保存设置' });
  await workspace.fill('   ');
  await save.click();
  assert.equal(await workspace.getAttribute('aria-invalid'), 'true');
  assert.match(await workspace.getAttribute('aria-describedby') ?? '', /workspace-error/);
  assert.equal(await workspace.evaluate((el) => el === document.activeElement), true);
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  const invalidFocus = await workspace.evaluate((el) => {
    const focused = getComputedStyle(el);
    return { visible: el.matches(':focus-visible'), outline: focused.outlineStyle, border: focused.borderColor, shadow: focused.boxShadow };
  });
  assert.equal(invalidFocus.visible, true);
  assert.equal(invalidFocus.outline, 'none');
  assert.equal(invalidFocus.shadow, 'none');
  await page.keyboard.press('Tab');
  assert.equal(await workspace.evaluate((el) => getComputedStyle(el).boxShadow), 'none');
  assert.equal(await workspace.evaluate((el) => getComputedStyle(el).borderColor), invalidFocus.border);
  await workspace.fill('测试项目');
  await save.click();
  await page.getByText('已模拟保存设置。').waitFor();
  assert.equal(await workspace.getAttribute('aria-invalid'), null);

  const grouped = page.getByRole('textbox', { name: '预算（人民币）' });
  const groupVisuals = () => grouped.evaluate((el) => {
    const field = getComputedStyle(el.parentElement!);
    return { border: field.borderColor, shadow: field.boxShadow, outline: field.outlineStyle, fieldOutline: getComputedStyle(el).outlineStyle };
  });
  const restingGroup = await groupVisuals();
  await grouped.hover();
  assert.notEqual((await groupVisuals()).border, restingGroup.border);
  await grouped.evaluate((el) => el.setAttribute('aria-invalid', 'true'));
  const invalidGroup = await groupVisuals();
  await grouped.focus();
  const focusedGroup = await groupVisuals();
  assert.equal(focusedGroup.border, invalidGroup.border);
  assert.notEqual(invalidGroup.border, restingGroup.border);
  assert.equal(focusedGroup.outline, 'none');
  assert.equal(focusedGroup.fieldOutline, 'none');
  assert.equal(focusedGroup.shadow, 'none');
  assert.equal(invalidGroup.shadow, 'none');
  await grouped.evaluate((el) => { el.removeAttribute('aria-invalid'); (el as HTMLInputElement).disabled = true; });
  assert.equal(await grouped.isDisabled(), true);
  assert.equal((await groupVisuals()).outline, 'none');
  await grouped.evaluate((el) => { (el as HTMLInputElement).disabled = false; });
  for (const forcedColors of ['none', 'active'] as const) {
    await page.emulateMedia({ forcedColors });
    for (const selector of ['#sample-name', '#sample-select', '#sample-textarea', '#sample-search']) {
      const [resting, focused] = await page.locator(selector).evaluate((el, grouped) => {
        const field = el as HTMLElement;
        const edge = grouped ? field.parentElement! : field;
        const read = () => {
          const style = getComputedStyle(edge);
          return { border: style.borderColor, height: edge.getBoundingClientRect().height, shadow: style.boxShadow, outline: style.outlineStyle, fieldOutline: getComputedStyle(field).outlineStyle };
        };
        const resting = read();
        field.focus({ preventScroll: true });
        const focused = read();
        field.blur();
        return [resting, focused] as const;
      }, selector === '#sample-search');
      assert.equal(focused.border, resting.border, `${selector}, forced-colors ${forcedColors}`);
      assert.equal(focused.height, resting.height);
      assert.equal(focused.outline, 'none');
      assert.equal(focused.fieldOutline, 'none');
      assert.equal(focused.shadow, 'none');
    }
  }
  await page.emulateMedia({ forcedColors: 'none' });

  const calendar = page.locator('#calendar-example');
  const calendarDate = page.locator('#calendar-date');
  const day = (date: string) => calendar.locator(`button[data-date="${date}"]`);
  await calendarDate.fill('2024-02-01');
  assert.equal(await calendar.locator('.calendar-day').count(), 29);
  assert.equal(await calendar.locator('[data-calendar-weekdays] span').count(), 7);
  assert.equal(await day('2024-02-01').evaluate((el) => (el as HTMLElement).style.gridColumnStart), '4');
  await calendar.getByRole('button', { name: '下个月' }).click();
  assert.equal(await calendar.locator('.calendar-day').count(), 31);
  await calendar.getByRole('button', { name: '上个月' }).click();
  await calendarDate.evaluate((el) => {
    for (const type of ['input', 'change']) el.closest('form')!.addEventListener(type, () => {
      el.dataset[type] = String(Number(el.dataset[type] || 0) + 1);
    });
  });
  await day('2024-02-29').click();
  assert.equal(await calendarDate.inputValue(), '2024-02-29');
  assert.equal(await day('2024-02-29').getAttribute('aria-pressed'), 'true');
  assert.equal(await calendarDate.getAttribute('data-input'), '1');
  assert.equal(await calendarDate.getAttribute('data-change'), '1');
  assert.equal(await calendarDate.evaluate((el) => new FormData((el as HTMLInputElement).form!).get('date')), '2024-02-29');
  await page.getByRole('button', { name: '清除日期' }).click();
  assert.equal(await calendarDate.inputValue(), '');
  await calendar.locator('.calendar-day[aria-pressed="true"]').waitFor({ state: 'detached' });

  await page.evaluate(async (url) => {
    const { mountCalendar } = await import(url);
    const copy = document.querySelector('#calendar-example')!.cloneNode(true) as HTMLElement;
    copy.id = 'bounded-calendar';
    copy.querySelector('[data-calendar-weekdays]')!.replaceChildren();
    document.querySelector('#calendar')!.append(copy);
    const input = document.createElement('input');
    input.type = 'date';
    input.min = '2024-12-27';
    input.max = '2025-01-03';
    input.step = '2';
    input.value = '2024-12-31';
    const handle = mountCalendar(copy, input, { locale: 'en', onSelect(value: string) { copy.dataset.proposed = value; } });
    copy.addEventListener('calendar-test-commit', () => {
      input.value = copy.dataset.proposed!;
      handle.refresh();
    });
    copy.addEventListener('calendar-test-destroy', handle.destroy, { once: true });
  }, origin + '/calendar-behavior');
  const bounded = page.locator('#bounded-calendar');
  assert.equal(await bounded.getByRole('button', { name: '上个月' }).isDisabled(), true);
  assert.equal(await bounded.locator('[data-date="2024-12-28"]').isDisabled(), true);
  await bounded.getByRole('button', { name: '下个月' }).click();
  assert.equal(await bounded.locator('[data-calendar-month]').textContent(), 'January 2025');
  assert.equal(await bounded.getByRole('button', { name: '下个月' }).isDisabled(), true);
  assert.equal(await bounded.locator('[data-date="2025-01-02"]').isEnabled(), true);
  assert.equal(await bounded.locator('[data-date="2025-01-04"]').isDisabled(), true);
  const proposal = bounded.locator('[data-date="2025-01-02"]');
  await proposal.click();
  assert.equal(await bounded.getAttribute('data-proposed'), '2025-01-02');
  assert.equal(await proposal.getAttribute('aria-pressed'), 'false');
  await bounded.dispatchEvent('calendar-test-commit');
  assert.equal(await proposal.getAttribute('aria-pressed'), 'true');
  await bounded.dispatchEvent('calendar-test-destroy');
  assert.equal(await bounded.isVisible(), false);
  await bounded.evaluate((el) => el.remove());

  const block = page.locator('[data-block="composer"]');
  await block.getByText('查看与复制源码').click();
  assert.match(await block.locator('[data-code="html"]').textContent() ?? '', /textarea/);
  assert.match(await block.locator('[data-code="css"]').textContent() ?? '', /\.composer/);
  await desktop.grantPermissions(['clipboard-read', 'clipboard-write']);
  await block.getByRole('button', { name: '复制会话输入区 HTML' }).click();
  await block.getByText('已复制 HTML。').waitFor();
  assert.equal((await page.evaluate(() => navigator.clipboard.readText())).trimEnd(), await block.locator('[data-code="html"]').textContent());
  await block.getByText('查看与复制源码').click();

  const mobile = await browser.newPage({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1, colorScheme: 'light' });
  await mobile.goto(origin);
  await mobile.evaluate(() => document.fonts.ready);
  assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth), 375);
  assert.equal(await mobile.getByRole('button', { name: '保存更改' }).evaluate((el) => getComputedStyle(el).height), '30px');
  await mobile.getByRole('button', { name: '打开目录' }).click();
  await mobile.getByRole('navigation', { name: '手册目录' }).getByRole('link', { name: '表单控件' }).click();
  await mobile.waitForURL('**/#fields');
  assert.equal(await mobile.getByRole('button', { name: '打开目录' }).getAttribute('aria-expanded'), 'false');
  await mobile.goto(origin);
  if (process.env.SCREENSHOT_DIR) await mobile.screenshot({ path: join(process.env.SCREENSHOT_DIR, 'design-system-mobile.png') });
  await mobile.setViewportSize({ width: 320, height: 720 });
  await mobile.locator('html').evaluate((el) => { el.style.fontSize = '200%'; });
  assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth), 320, 'handbook at narrow width with enlarged text');
  await mobile.close();

  const consumer = await browser.newPage({ javaScriptEnabled: false, colorScheme: 'light' });
  await consumer.goto(origin + '/css-only');
  const style = (selector: string, key: 'borderRadius' | 'backgroundColor') => consumer.locator(selector).evaluate((el, prop) => getComputedStyle(el)[prop], key);
  assert.equal(await style('#out', 'borderRadius'), await style('#plain', 'borderRadius'));
  assert.equal(await style('#inside', 'borderRadius'), '6px');
  assert.equal(await style('#inside', 'backgroundColor'), 'rgb(75, 91, 214)');
  assert.equal(await style('#dark', 'backgroundColor'), 'rgb(29, 29, 29)');
  assert.equal(await style('#default', 'backgroundColor'), await style('#secondary', 'backgroundColor'));
  assert.equal(await consumer.locator('#group').evaluate((el) => getComputedStyle(el).display), 'flex');
  assert.equal(await consumer.locator('#group').evaluate((el) => getComputedStyle(el).columnGap), '8px');
  assert.equal(await consumer.locator('#hidden-group').isVisible(), false);
  const rtlThumb = await consumer.locator('#rtl-switch').evaluate((el) => {
    const style = getComputedStyle(el, '::after');
    return { right: style.right, offset: new DOMMatrix(style.transform).m41 };
  });
  assert.deepEqual(rtlThumb, { right: '2px', offset: -12 });
  await consumer.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  await consumer.locator('#inside').focus();
  assert.equal(await consumer.locator('#inside').evaluate((el) => getComputedStyle(el).outlineStyle), 'none');
  await consumer.emulateMedia({ forcedColors: 'none' });
  await consumer.goto(origin + '/tokens-only');
  assert.equal(await style('.button', 'backgroundColor'), 'rgb(29, 29, 29)');
  assert.notEqual(await style('.button', 'borderRadius'), '6px');
  await consumer.goto(origin);
  assert.equal(await consumer.locator('#calendar-example').isVisible(), false);
  await consumer.locator('#calendar-date').fill('2024-02-29');
  assert.equal(await consumer.locator('#calendar-date').inputValue(), '2024-02-29');
  const density = consumer.getByRole('group', { name: '显示密度' });
  const regular = density.getByRole('radio', { name: '标准' });
  assert.equal(await regular.isChecked(), true);
  await regular.focus();
  await consumer.keyboard.press('ArrowRight');
  assert.equal(await density.getByRole('radio', { name: '宽松' }).isChecked(), true);
  await density.getByRole('radio', { name: '紧凑' }).locator('..').click();
  assert.equal(await density.getByRole('radio', { name: '紧凑' }).isChecked(), true);

  const trigger = consumer.getByRole('button', { name: '悬停看提示' });
  const tooltip = consumer.locator('#sync-tooltip');
  await trigger.hover();
  await tooltip.waitFor({ timeout: 3000 });
  const [triggerRect, tipRect] = await Promise.all([trigger.boundingBox(), tooltip.boundingBox()]);
  assert(triggerRect && tipRect && tipRect.y + tipRect.height <= triggerRect.y);
  await consumer.mouse.move(0, 0);
  await tooltip.waitFor({ state: 'hidden', timeout: 3000 });
  const popover = consumer.locator('#sync-popover');
  await consumer.getByRole('button', { name: '同步详情' }).click();
  await popover.waitFor();
  await consumer.keyboard.press('Escape');
  await popover.waitFor({ state: 'hidden' });
  await consumer.getByRole('button', { name: '同步详情' }).click();
  await popover.getByRole('button', { name: '知道了' }).click();
  await popover.waitFor({ state: 'hidden' });
  await consumer.close();

  const variants = page.locator('#badge-variants .badge');
  const [secondary, outline, ghost, solid] = await variants.evaluateAll((els) => els.map((el) => {
    const { backgroundColor, borderColor, borderRadius } = getComputedStyle(el);
    return { backgroundColor, borderColor, borderRadius };
  }));
  assert.equal(outline!.backgroundColor, 'rgba(0, 0, 0, 0)');
  assert.notEqual(outline!.borderColor, ghost!.borderColor);
  assert.equal(ghost!.borderColor, 'rgba(0, 0, 0, 0)');
  assert.notEqual(secondary!.backgroundColor, solid!.backgroundColor);
  assert.equal(solid!.borderRadius, '999px');
  const badgeEdge = await page.locator('#status .badge').first().evaluate((el) => {
    const probe = document.createElement('span');
    probe.style.borderColor = 'var(--color-line)';
    el.append(probe);
    const expected = getComputedStyle(probe).borderTopColor;
    probe.remove();
    return { actual: getComputedStyle(el).borderTopColor, expected };
  });
  assert.equal(badgeEdge.actual, badgeEdge.expected);
  const motion = await browser.newPage({ reducedMotion: 'no-preference' });
  await motion.goto(origin + '/css-only');
  await motion.locator('#inside').focus();
  await motion.keyboard.down('Space');
  await motion.waitForFunction(() => {
    const matrix = getComputedStyle(document.querySelector('#inside')!).transform;
    return matrix !== 'none' && new DOMMatrix(matrix).a < .99;
  }, undefined, { timeout: 3000 });
  await motion.keyboard.up('Space');
  for (const id of ['radio', 'checkbox', 'switch']) {
    const control = motion.locator(`#${id}`);
    const specs = () => control.evaluate((el) => {
      const styles = getComputedStyle(el);
      return { border: styles.borderColor, fill: styles.backgroundColor, dot: getComputedStyle(el, '::after').backgroundColor };
    });
    const settle = () => control.evaluate(async (el) => {
      await new Promise(requestAnimationFrame);
      await Promise.all(el.getAnimations({ subtree: true }).map((animation) => animation.finished));
    });
    const expected = (active: boolean) => control.evaluate((el, active) => {
      const probe = document.createElement('span');
      probe.style.color = active
        ? 'color-mix(in srgb, var(--color-accent) 88%, black)'
        : 'color-mix(in srgb, var(--color-control-line) 65%, var(--color-icon))';
      el.parentElement!.append(probe);
      const color = getComputedStyle(probe).color;
      probe.remove();
      return color;
    }, active);
    await motion.mouse.move(0, 0);
    await settle();
    const idle = await specs();
    await control.hover();
    await settle();
    const hovered = await specs();
    const restingProp = id === 'switch' ? 'fill' : 'border';
    assert.notEqual(hovered[restingProp], idle[restingProp]);
    assert.equal(hovered[restingProp], await expected(false));
    await motion.mouse.down();
    if (id !== 'switch') {
      await motion.waitForFunction((id) => {
        const matrix = getComputedStyle(document.getElementById(id)!).transform;
        return matrix !== 'none' && new DOMMatrix(matrix).a < .99;
      }, id);
    }
    await motion.mouse.up();
    assert.equal(await control.isChecked(), true);
    await settle();
    const checkedHover = await specs();
    assert.equal(checkedHover[id === 'radio' ? 'dot' : 'fill'], await expected(true));
    if (id !== 'switch') assert.equal(checkedHover.border, await expected(true));
  }

  await motion.goto(origin);
  const animated = motion.locator('#segmented .segmented');
  const indicator = animated.locator('.segment-indicator');
  await indicator.waitFor();
  await motion.mouse.move(0, 0);
  const option = (name: string) => animated.getByRole('radio', { name }).locator('..');
  const first = await indicator.boundingBox();
  const standard = await option('标准').boundingBox();
  assert(first && standard && Math.abs(first.x - standard.x) < 1);
  const compact = option('紧凑');
  await compact.hover();
  await motion.mouse.down();
  await motion.waitForFunction(() => Number(getComputedStyle(document.querySelector('#segmented .segment')!).scale) < .99);
  await animated.evaluate((el) => document.addEventListener('change', () => {
    const slide = el.querySelector('.segment-indicator')!.getAnimations().find((animation) => !(animation instanceof CSSTransition));
    slide?.pause();
    if (slide) slide.currentTime = 30;
  }, { once: true }));
  await motion.mouse.up();
  await animated.getByRole('radio', { name: '紧凑' }).waitFor({ state: 'attached' });
  assert.equal(await animated.getByRole('radio', { name: '紧凑' }).isChecked(), true);
  const middle = await indicator.boundingBox();
  await indicator.evaluate((el) => el.getAnimations().forEach((animation) => animation.finish()));
  await motion.mouse.move(0, 0);
  const last = await indicator.boundingBox();
  assert(middle && last && middle.x < first.x && middle.x > last.x, 'indicator interpolates between the options');
  const compactRect = await compact.boundingBox();
  assert(compactRect && Math.abs(last.x - compactRect.x) < 1);
  await motion.emulateMedia({ reducedMotion: 'reduce' });
  await option('宽松').click();
  assert.equal(await indicator.evaluate((el) => el.getAnimations().length), 0);
  await motion.emulateMedia({ reducedMotion: 'no-preference' });

  const anchoredTrigger = motion.getByRole('button', { name: '同步详情' });
  const anchored = motion.locator('#sync-popover');
  await anchoredTrigger.evaluate((el) => el.scrollIntoView({ block: 'center' }));
  await anchoredTrigger.click();
  await anchored.waitFor();
  await anchoredTrigger.hover();
  const popoverRect = await anchored.boundingBox();
  const triggerBox = await anchoredTrigger.boundingBox();
  const anchor = anchoredTrigger.locator('..');
  const anchorBox = await anchor.boundingBox();
  assert(popoverRect && triggerBox && anchorBox);
  assert.equal(await anchored.evaluate((el) => getComputedStyle(el).positionAnchor), '--popover-trigger');
  assert(Math.abs(popoverRect.x + popoverRect.width - anchorBox.x - anchorBox.width) < 1);
  assert.equal(popoverRect.y, anchorBox.y + anchorBox.height + 4);
  await motion.mouse.down();
  assert.equal(await anchoredTrigger.evaluate((el) => el.matches(':active')), true);
  await anchoredTrigger.evaluate((el) => Promise.all(el.getAnimations().map((animation) => animation.finished)));
  const pressedBox = await anchoredTrigger.boundingBox();
  assert(pressedBox && pressedBox.width < triggerBox.width && pressedBox.height < triggerBox.height);
  assert.deepEqual(await anchor.boundingBox(), anchorBox);
  assert.deepEqual(await anchored.boundingBox(), popoverRect);
  await motion.mouse.up();
  await motion.close();
  assert.deepEqual(errors, []);
  console.log('Passed: production handbook, WCAG axe scans, styles without JavaScript, keyboard, forms and mobile.');
} finally {
  await browser.close();
  server.stop(true);
}
