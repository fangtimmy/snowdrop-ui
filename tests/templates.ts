import assert from 'node:assert/strict';
import { cp, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { chromium } from 'playwright';
import type { Page } from 'playwright';

const project = join(import.meta.dir, '..');
const temp = await mkdtemp(join(tmpdir(), 'design-system-consumer-'));
function run(args: string[], cwd = temp) {
  const result = Bun.spawnSync(args, { cwd, stdout: 'pipe', stderr: 'pipe' });
  assert.equal(result.exitCode, 0, [...args, result.stdout.toString(), result.stderr.toString()].join('\n'));
  return result.stdout.toString();
}
async function a11y(page: Page, label: string) {
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  assert.deepEqual(violations.map(({ id, nodes }) => ({ id, selectors: nodes.map((node) => node.target) })), [], label);
}

try {
  // Build copies of the template sources in a separate project using the actual tarball.
  const packed = run(['bun', 'pm', 'pack', '--filename', join(temp, 'library.tgz')], project);
  assert.doesNotMatch(packed, /packed[^\n]+(?:blocks\/|templates\/|src\/|handbook)/);
  await writeFile(join(temp, 'package.json'), '{"name":"test-consumer","private":true,"type":"module","dependencies":{"design-system":"file:./library.tgz"}}');
  run(['bun', 'install']);
  assert(!(await Bun.file(join(temp, 'node_modules/design-system/templates/three-column/index.html')).exists()));
  await cp(join(project, 'templates'), join(temp, 'templates'), { recursive: true });
  await writeFile(join(temp, 'vite.config.mjs'), `export default {base: './', build: { rolldownOptions: { input: ['templates/three-column/index.html','templates/settings/index.html','templates/chat/index.html'] } }}`);
  run(['bun', '--bun', join(project, 'node_modules/vite/bin/vite.js'), 'build']);

  // Test the actual downloadable projects with their own manifests and vendored styles.
  const downloads = ['three-column', 'settings', 'chat'];
  for (const id of downloads) {
    const bytes = await Bun.file(join(project, 'dist/handbook/downloads', `${id}.tar.gz`)).arrayBuffer();
    const starter = join(temp, `${id}-starter`);
    await new Bun.Archive(bytes).extract(temp);
    assert.doesNotMatch(await Bun.file(join(starter, 'index.html')).text(), /data-handbook-link|\.\.\/\.\.\//);
    run(['bun', 'install', '--prefer-offline'], starter);
    run(['bun', 'run', 'build'], starter);
  }

  const server = Bun.serve({ hostname: '127.0.0.1', port: 0, async fetch(request) {
    const { pathname } = new URL(request.url);
    const starter = pathname.match(/^\/starters\/([a-z-]+)\/(.*)$/);
    const file = starter && downloads.includes(starter[1]!)
      ? Bun.file(join(temp, `${starter[1]}-starter`, 'dist', starter[2] || 'index.html'))
      : Bun.file(join(temp, 'dist', pathname.slice(1), pathname.endsWith('/') ? 'index.html' : ''));
    return await file.exists() ? new Response(file) : new Response('Not found', { status: 404 });
  } });
  const origin = `http://127.0.0.1:${server.port}`;
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH }).catch((error: unknown) => { server.stop(true); throw error; });
  try {
    const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: 'light', reducedMotion: 'reduce' });
    const page = await desktop.newPage();
    page.setDefaultTimeout(5000);
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(origin + '/templates/three-column/');
    await page.getByRole('table', { name: '资料列表' }).waitFor();
    const display = (selector: string, property: string) => page.locator(selector).evaluate((el, key) => getComputedStyle(el).getPropertyValue(key), property);
    assert.equal(await display('.workspace', 'display'), 'grid');
    assert.equal(await display('.workspace', 'grid-template-columns').then((columns) => columns.split(' ').length), 3);
    assert.equal(await display('.list-toolbar .input-group', 'height'), '30px');
    assert.equal(await display('thead th:first-child', 'border-inline-end-width'), '1px');
    assert.equal(await page.getByRole('row').count(), 6);
    await a11y(page, 'three-column desktop');
    if (process.env.SCREENSHOT_DIR) await page.screenshot({ path: join(process.env.SCREENSHOT_DIR, 'template-three-column.png') });

    const options = page.getByRole('button', { name: /显示选项/ });
    await options.focus();
    await page.keyboard.press('Enter');
    const popover = page.getByRole('group', { name: '显示选项' });
    await popover.waitFor();
    const [triggerRect, menuRect] = await Promise.all([options.boundingBox(), popover.boundingBox()]);
    assert(triggerRect && menuRect && Math.abs(triggerRect.x + triggerRect.width - menuRect.x - menuRect.width) < 2);
    await page.keyboard.press('Tab');
    assert.equal(await page.getByRole('button', { name: '最近更新' }).evaluate((el) => el === document.activeElement), true);
    await page.keyboard.press('Escape');
    await popover.waitFor({ state: 'hidden' });
    await options.click();
    await page.getByRole('button', { name: '按标题排序' }).click();
    assert.equal(await page.getByRole('heading', { name: '全部资料' }).isVisible(), true);
    await options.click();
    await page.getByRole('button', { name: '重新加载' }).click();
    assert.equal(await page.locator('#list-region').getAttribute('aria-busy'), 'true');
    await page.locator('.skeleton-group').waitFor({ state: 'hidden' });
    assert.equal(await page.locator('#list-region').getAttribute('aria-busy'), 'false');

    await page.getByRole('button', { name: '下一页' }).click();
    await page.getByText('第 2 / 2 页').waitFor();
    const search = page.getByRole('searchbox', { name: '搜索资料' });
    await search.fill('没有匹配的测试内容');
    await page.getByRole('heading', { name: '没有符合条件的资料' }).waitFor();
    await page.getByRole('button', { name: '清空筛选' }).click();
    await page.getByRole('button', { name: '报告', exact: true }).click();
    assert.equal(await page.getByRole('row').count(), 5);
    await page.getByRole('button', { name: '十一月阅读报告' }).click();
    await page.getByRole('heading', { name: '十一月阅读报告' }).waitFor();
    await page.getByRole('tab', { name: '概览' }).focus();
    await page.keyboard.press('ArrowRight');
    await page.getByRole('tabpanel', { name: '属性' }).waitFor();

    await page.goto(origin + '/templates/settings/');
    await a11y(page, 'settings desktop');
    if (process.env.SCREENSHOT_DIR) await page.screenshot({ path: join(process.env.SCREENSHOT_DIR, 'template-settings.png') });
    const name = page.getByRole('textbox', { name: '显示名称' });
    await name.fill('  ');
    await page.getByRole('button', { name: '保存设置' }).click();
    assert.equal(await name.getAttribute('aria-invalid'), 'true');
    await name.fill('测试成员');
    await page.getByRole('switch').uncheck();
    await page.getByLabel('界面主题', { exact: true }).selectOption('dark');
    await page.getByRole('button', { name: '保存设置' }).click();
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
    await page.reload();
    assert.equal(await name.inputValue(), '测试成员');
    assert.equal(await page.getByRole('switch').isChecked(), false);
    await page.getByRole('button', { name: '清除设置', exact: true }).click();
    const confirm = page.getByRole('dialog', { name: '清除本机设置？' });
    await confirm.waitFor();
    assert.equal(await confirm.getByRole('button', { name: '取消' }).evaluate((el) => el === document.activeElement), true);
    await confirm.getByRole('button', { name: '确认清除' }).click();
    await page.getByText('已恢复默认设置。').waitFor();
    assert.equal(await name.inputValue(), '林清');

    await page.goto(origin + '/templates/chat/?demo=fail');
    await page.getByRole('heading', { name: '排版方案' }).waitFor();
    await a11y(page, 'chat desktop');
    if (process.env.SCREENSHOT_DIR) await page.screenshot({ path: join(process.env.SCREENSHOT_DIR, 'template-chat.png') });
    const composer = page.getByRole('form', { name: '撰写消息' });
    const draft = composer.getByRole('textbox', { name: '消息内容' });
    const send = composer.getByRole('button', { name: '发送消息' });
    const sent = page.getByRole('list', { name: '对话消息' });
    await send.click();
    await composer.getByText('请先输入消息或选择附件。').waitFor();
    await draft.fill('保留这段草稿\n第二行');
    await composer.locator('input[type="file"]').setInputFiles({ name: '设计备注.txt', mimeType: 'text/plain', buffer: Buffer.from('demo') });
    await composer.getByText('设计备注.txt', { exact: true }).waitFor();
    await page.getByRole('button', { name: '发布清单', exact: true }).click();
    assert.equal(await draft.inputValue(), '');
    await page.getByRole('button', { name: '排版方案', exact: true }).click();
    assert.equal(await draft.inputValue(), '保留这段草稿\n第二行');
    await composer.getByText('设计备注.txt', { exact: true }).waitFor();
    await send.click();
    assert.equal(await send.getAttribute('aria-busy'), 'true');
    await page.keyboard.press('Space');
    await composer.getByText(/未发送，草稿已保留/).waitFor();
    assert.equal(await draft.inputValue(), '保留这段草稿\n第二行');
    assert.equal(await sent.getByRole('listitem').count(), 2);
    await send.click();
    await sent.getByText('附件：设计备注.txt').waitFor();
    assert.equal(await sent.getByRole('listitem').count(), 4);
    assert.equal(await draft.inputValue(), '');
    await page.emulateMedia({ colorScheme: 'dark' });
    await a11y(page, 'chat default dark');
    await page.getByRole('button', { name: /新会话/ }).click();
    await page.getByRole('heading', { name: '新会话 1' }).waitFor();
    await page.getByText('写下第一条消息，开始这个会话。').waitFor();
    assert.equal(await draft.evaluate((el) => el === document.activeElement), true);
    assert.deepEqual(errors, []);

    const mobile = await browser.newContext({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true, colorScheme: 'light' });
    const small = await mobile.newPage();
    small.setDefaultTimeout(5000);
    await small.goto(origin + '/templates/three-column/');
    assert.equal(await small.evaluate(() => document.documentElement.scrollWidth), 375);
    const directory = small.getByRole('button', { name: '目录', exact: true });
    await directory.click();
    const nav = small.getByRole('dialog', { name: '资料目录' });
    await nav.getByRole('button', { name: '指南', exact: true }).click();
    await nav.waitFor({ state: 'hidden' });
    await small.getByRole('button', { name: '品牌插图使用指南' }).click();
    const detail = small.getByRole('dialog', { name: '资料详情' });
    await detail.getByRole('heading', { name: '品牌插图使用指南' }).waitFor();
    await a11y(small, 'mobile details drawer');
    if (process.env.SCREENSHOT_DIR) await small.screenshot({ path: join(process.env.SCREENSHOT_DIR, 'template-drawer.png') });
    await small.keyboard.press('Escape');
    await detail.waitFor({ state: 'hidden' });
    await small.goto(origin + '/templates/settings/');
    assert.equal(await small.evaluate(() => document.documentElement.scrollWidth), 375);
    await small.goto(origin + '/templates/chat/');
    await small.getByRole('button', { name: '会话', exact: true }).click();
    const threads = small.getByRole('dialog', { name: '会话列表' });
    await threads.getByRole('button', { name: '发布清单', exact: true }).click();
    await threads.waitFor({ state: 'hidden' });
    const threadTitle = small.getByRole('heading', { name: '发布清单' });
    assert.equal(await threadTitle.evaluate((el) => el === document.activeElement), true);
    assert.equal(await small.evaluate(() => document.documentElement.scrollWidth), 375);
    await a11y(small, 'chat mobile');
    if (process.env.SCREENSHOT_DIR) await small.screenshot({ path: join(process.env.SCREENSHOT_DIR, 'template-chat-mobile.png') });
    await small.setViewportSize({ width: 320, height: 720 });
    for (const template of ['three-column', 'settings', 'chat']) {
      await small.goto(origin + `/templates/${template}/`);
      await small.locator('html').evaluate((el) => { el.style.fontSize = '200%'; });
      assert.equal(await small.evaluate(() => document.documentElement.scrollWidth), 320, `${template} at narrow width with enlarged text`);
    }
    for (const [id, text] of [['three-column', '全部资料'], ['settings', '账户设置'], ['chat', '排版方案']] as const) {
      assert.equal((await page.goto(`${origin}/starters/${id}/`))?.status(), 200);
      await page.getByRole('heading', { name: text, exact: true }).waitFor();
      await page.waitForFunction(() => getComputedStyle(document.body).fontSize === '13.5px');
    }
    console.log('Passed: three independent templates and their downloadable starter projects; responsive dialogs, drafts, attachments and axe scans.');
  } finally {
    await browser.close();
    server.stop(true);
  }
} finally { await rm(temp, { recursive: true, force: true }); }
