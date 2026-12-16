// bun scripts/compare/run.mjs — separate bundles and documents, no shared reset.
import { chromium } from 'playwright';
import { resolve } from 'node:path';

const root = resolve(import.meta.dir, '../..');
const out = resolve(root, 'test-results/compare');
const hero = resolve(import.meta.dir, 'hero');
const font = Bun.file(resolve(root, 'node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2'));
const width = Number(process.argv[2] || 1200);
const suite = process.argv[3] || 'controls';
const views = {
  controls: [''],
  menu: ['plain', 'icons', 'description'],
  pickers: ['select', 'combobox', 'suggest', 'search', 'listbox'],
}[suite];
if (!Array.isArray(views)) throw new Error('Expected controls, menu or pickers');
const menus = suite === 'menu';
const pickers = suite === 'pickers';
const height = menus ? 370 : pickers ? 340 : 830;
if (!Number.isInteger(width) || width < 320) throw new Error('Expected a viewport width ≥ 320');

async function bundle(path) {
  const build = await Bun.build({
    entrypoints: [path], target: 'browser', define: { 'process.env.NODE_ENV': '"production"' },
  });
  if (!build.success) throw new AggregateError(build.logs);
  return build.outputs[0].text();
}

const [reference, candidate, css] = await Promise.all([
  bundle(resolve(hero, suite === 'controls' ? 'reference.jsx' : suite + '.jsx')),
  bundle(resolve(import.meta.dir, suite === 'controls' ? 'snowdrop.jsx' : suite + '.jsx')),
  bundle(resolve(root, 'styles/index.css')),
]);
const styles = await Bun.file(resolve(hero, 'node_modules/@heroui/styles/dist/heroui.min.css')).text();
const browser = await chromium.launch();
async function render(theme, isHero, view) {
  const name = isHero ? 'HeroUI' : 'Snowdrop';
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce', colorScheme: theme });
  const errors = [];
  page.setDefaultTimeout(5000);
  page.on('pageerror', error => {
    console.error(name, view, error.message);
    errors.push(error);
  });
  const html = `<!doctype html><html lang="zh" class="${theme}" data-theme="${theme}" ${isHero ? '' : 'data-ui'}>
    <meta charset="utf-8"><style>${isHero ? styles : css}</style>
    <style>
      @font-face {font-family:Geist;src:url(/font.woff2);font-weight:100 900}
      html {font-family:Geist,system-ui,sans-serif;font-feature-settings:'ss01','cv11';-webkit-font-smoothing:antialiased}
      body {background:var(${isHero ? '--background' : '--color-canvas'});margin:0}
      main {box-sizing:border-box;margin:auto;width:min(100%,420px);padding:16px;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:repeat(9, 64px) auto;min-height:830px}
      section {display:flex;align-items:center;gap:clamp(4px, calc(10vw - 27px), 12px);flex-wrap:wrap}
      #field > *, #progress > *, #accordion > * {width:100%}
      #accordion {align-items:start;padding-top:8px}
      ${menus || pickers ? `main {display:block;padding:24px 32px;min-height:${height}px}` : ''}
      ${pickers ? 'main > * {max-width:300px;margin:auto}' : ''}
    </style>
    <body><main></main><script type="module" src="/app.js"></script></body></html>`;
  await page.route('https://compare.test/**', route => {
    const path = new URL(route.request().url()).pathname;
    if (path === '/font.woff2') return font.arrayBuffer().then(data => route.fulfill({ body: Buffer.from(data), contentType: 'font/woff2' }));
    if (path === '/app.js') return route.fulfill({ body: isHero ? reference : candidate, contentType: 'text/javascript' });
    return route.fulfill({ body: html, contentType: 'text/html' });
  });
  await page.goto('https://compare.test/' + view);
  if (pickers) {
    await page.locator('main [data-slot]:visible').first().waitFor();
    await page.evaluate(() => document.fonts.ready);
    if (view !== 'listbox') await page.locator('main [data-slot$="-trigger"]').first().click();
    await page.getByRole('option', { name: '陈默' }).hover();
  } else if (menus) {
    await page.evaluate(() => document.fonts.ready);
    await page.getByRole('button', {name:'Actions'}).click();
    await page.getByRole('menuitem', {name:'Open file'}).hover();
  } else {
    await page.locator('#accordion button').first().waitFor({ timeout: 4000 });
  }
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
  });
  const measure = () => page.evaluate(() => {
    const result = {};
    const collection = document.querySelector('[role=menu], [role=listbox]');
    if (!collection && !document.querySelector('section')) return { value: document.querySelector('main input[placeholder]')?.value ?? document.querySelector('main [data-slot$="-value"]')?.textContent };
    if (collection) {
      const trigger = document.querySelector('main :is(.input-group,[data-slot=combo-box-input-group],[data-slot$="-trigger"])');
      const panel = collection.closest('[data-slot$="-popover"], [data-slot$="-content"]') || collection;
      const { left, top, width, height } = panel.getBoundingClientRect();
      const anchor = trigger?.getBoundingClientRect();
      result.panel = { left, top, width, height, offset: anchor && top - anchor.bottom };
      if (anchor) result.trigger = { left: anchor.left, width: anchor.width, height: anchor.height };
      result.items = [...collection.querySelectorAll('[role=menuitem], [role=option]')].map(item => {
        const { x, y, width, height } = item.getBoundingClientRect();
        const { fontSize, fontWeight, borderRadius, backgroundColor } = getComputedStyle(item);
        return { x, y, width, height, fontSize, fontWeight, borderRadius, backgroundColor };
      });
      return result;
    }
    for (const group of document.querySelectorAll('section')) {
      result[group.id] = [...group.querySelectorAll('*')].flatMap(node => {
        const { width, height } = node.getBoundingClientRect();
        if (width < 2 || height < 2) return [];
        const { fontSize, fontWeight, backgroundColor, color, borderRadius, paddingInline } = getComputedStyle(node);
        return [{ part: node.dataset.slot || node.getAttribute('class') || node.tagName,
          width, height, fontSize, fontWeight, backgroundColor, color, borderRadius, paddingInline }];
      });
    }
    return result;
  });
  const file = `${out}/${name}-${theme}-${width}${view && '-' + view}`;
  async function capture(state) {
    const stem = file + state;
    await Bun.write(stem + '.json', JSON.stringify(await measure(), null, 2));
    return page.locator('main').screenshot({ path: stem + '.png', animations: 'disabled' });
  }

  const rest = await capture('');
  if (pickers) {
    if (view === 'search' || view === 'suggest') {
      await page.locator('input[placeholder]:visible').first().fill('周');
      await page.getByRole('option', {name:'周野'}).waitFor();
    } else {
      await page.getByRole('option', {name:'陈默'}).click();
      if (view !== 'listbox') await page.getByRole('listbox').waitFor({state:'hidden'});
    }
    await page.mouse.move(0, 0);
  } else if (menus) {
    await page.getByRole('menuitem', {name:'Delete file'}).hover();
  } else {
    await page.locator('#accordion button').nth(1).click();
    await page.locator('#tabs').getByText('成员').click();
    await page.locator('#segmented').getByText('成员').click();
    await page.locator('#field input').focus();
    await page.locator('#actions button').first().hover();
  }
  const changed = await capture('-changed');
  await page.close();
  if (errors.length) throw new AggregateError(errors);
  return { rest, changed };
}

try {
  for (const theme of ['light', 'dark']) {
    const pairs = await Promise.all(views.map(view =>
      Promise.all([render(theme, true, view), render(theme, false, view)])));
    const sheet = await browser.newPage({viewport:{width:2 * Math.min(width, 420),height}});
    for (const state of ['rest', 'changed']) {
      await sheet.setContent('<style>body{margin:0;display:grid;grid-template-columns:1fr 1fr;align-items:start}img{display:block}</style>' +
        pairs.flat().map(item => `<img src="data:image/png;base64,${item[state].toString('base64')}">`).join(''));
      const path = `${out}/pair-${suite === 'controls' ? '' : suite + '-'}${theme}-${width}${state === 'rest' ? '' : '-changed'}.png`;
      await sheet.locator('body').screenshot({ path });
      console.log('HeroUI | Snowdrop:', path);
    }
    await sheet.close();
  }
} finally {
  await browser.close();
}
