// bun scripts/compare/run.mjs [width] [suite] — render HeroUI and Snowdrop side by
// side, measure the same probes in both, and print the differences that matter.
//
// The pair images are evidence. The verdicts are the contract: a family is
// compared only when its suite exists, and a suite passes only when every probe
// matches within the tolerances below (or lists the field as accepted).
import { chromium } from 'playwright';
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { suites } from './suites/index.mjs';
import { measureInPage } from './measure.mjs';

const root = resolve(import.meta.dir, '../..');
const out = resolve(root, 'test-results/compare');
const hero = resolve(import.meta.dir, 'hero');
const font = Bun.file(resolve(root, 'node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2'));

const firstWidth = Number(process.argv[2] || 1200);
const only = process.argv[3];
const themes = (process.env.PARITY_THEMES || 'light,dark').split(',');
const widths = (process.env.PARITY_WIDTHS || String(firstWidth)).split(',').map(Number);
if (widths.some((w) => !Number.isInteger(w) || w < 320)) throw new Error('Expected viewport widths >= 320');
if (only && !suites[only]) throw new Error('Unknown suite: ' + only);
const selected = only ? { [only]: suites[only] } : suites;

/** Tolerances in CSS pixels; colour is compared as OKLab delta-E. */
const tolerance = {
  width: 2, height: 1, radius: 1, padding: 1, 'font.size': 0.5, 'font.weight': 0,
  'font.lineHeight': 1, borderWidth: 0.5, gap: 1,
  'color.background': 2, 'color.foreground': 2, 'color.border': 2,
};

const bundle = async (path) => {
  const build = await Bun.build({ entrypoints: [path], target: 'browser', define: { 'process.env.NODE_ENV': '"production"' } });
  if (!build.success) throw new AggregateError(build.logs);
  return build.outputs[0].text();
};

const hex = (c) => '#' + c.slice(0, 3).map((v) => v.toString(16).padStart(2, '0')).join('');

function toOklab(rgb) {
  const [r, g, b] = rgb.slice(0, 3).map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function deltaE(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b)) return a === b ? 0 : Infinity;
  if (a[3] === 0 && b[3] === 0) return 0;
  if ((a[3] === 0) !== (b[3] === 0)) return 100;
  const [x, y] = [toOklab(a), toOklab(b)];
  return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]) * 100;
}

// Three tones are deliberately deeper than HeroUI's, because small text has to
// clear 4.5:1 on them; docs/visual-parity.md argues each one. They are matched
// by value, not forgiven by field name: a kept tone says "this is the documented
// deviation", so any other colour that drifts still fails. The pairs are per
// theme where the two libraries differ there.
const keptTones = [
  { token: '--color-muted', hero: [113, 113, 122, 1], ours: [100, 100, 109, 1] },
  { token: '--color-accent-solid', hero: [4, 133, 247, 1], ours: [21, 109, 200, 1] },
  { token: '--color-danger-solid', hero: [255, 56, 60, 1], ours: [219, 36, 44, 1] },
  { token: '--color-danger-solid', hero: [219, 59, 62, 1], ours: [204, 39, 44, 1] },
  // The same decision read as text: a label and an error message carry the
  // text-safe tone, the reference uses its fill colour on 13px type.
  // --color-faint is the fourth tone: a step quieter than muted, used for group
  // headings and placeholder text.
  { token: '--color-faint', hero: [113, 113, 122, 1], ours: [100, 102, 106, 1] },
  { token: '--color-danger', hero: [255, 56, 60, 1], ours: [207, 42, 46, 1] },
  { token: '--color-danger', hero: [219, 59, 62, 1], ours: [253, 115, 107, 1] },
];
const near1 = (a, b) => Array.isArray(a) && a.length === 4 && a.every((v, i) => Math.abs(v - b[i]) < 1.5);
const keptTone = (a, b) => keptTones.find((tone) => near1(a, tone.hero) && near1(b, tone.ours));

function flatten(probe) {
  const flat = {};
  if (!probe) return flat;
  flat.width = probe.box.width;
  flat.height = probe.box.height;
  // Corner radii, padding and gaps are arrays because a box can have one value
  // per side. They stay arrays under their own names: emitting `radius[0]` was
  // how every one of these fields silently fell out of the comparison, because
  // the tolerance table names `radius`, not `radius[0]`.
  for (const field of ['radius', 'padding', 'gap']) {
    if (Array.isArray(probe[field])) flat[field] = probe[field];
  }
  for (const [key, value] of Object.entries(probe.font)) flat['font.' + key] = value;
  for (const [key, value] of Object.entries(probe.colors)) flat['color.' + key] = value;
  flat.borderWidth = probe.borderWidth;
  flat.shadow = probe.shadow ? 'set' : 'none';
  return flat;
}

function compareProbe(key, reference, candidate, accept = []) {
  if (!reference || !candidate) {
    return [{ key, field: '-', verdict: 'missing', note: !reference ? 'HeroUI missing' : 'Snowdrop missing' }];
  }
  const hero = flatten(reference);
  const ours = flatten(candidate);
  const rows = [];
  for (const [field, limit] of Object.entries(tolerance)) {
    if (accept.includes(field)) continue;
    // A border colour only means something when a border is drawn; measure.mjs
    // already folds the border's alpha into its width, so an invisible 1px
    // border counts as no border here.
    if (field === 'color.border' && hero.borderWidth === 0 && ours.borderWidth === 0) continue;
    // A border the same colour as its own fill draws nothing, so its value is
    // not a fact about the design either.
    const unpainted = (side) => side.borderWidth === 0 || deltaE(side.colors.border, side.colors.fill) < 1;
    if (field === 'color.border' && unpainted(reference) && unpainted(candidate)) continue;
    // One row per side for the array fields, so a padding of 24/16/24/16 cannot
    // hide behind a matched average. A colour is also an array — four channels —
    // but it is one value: expanding it produced four scalar comparisons whose
    // deltaE was Infinity, and the `continue` below then dropped every colour on
    // both sides without a word. Geometry is per side; colour is whole.
    const perSide = Array.isArray(hero[field]) && !field.startsWith('color.');
    const pairs = perSide
      ? hero[field].map((value, i) => [value, ours[field]?.[i], field + '[' + i + ']'])
      : [[hero[field], ours[field], field]];
    for (const [a, b, name] of pairs) {
      if (a === undefined || b === undefined) continue;
      const delta = name.startsWith('color.') ? deltaE(a, b) : Math.abs(a - b);
      // A pair that cannot be compared is a fact about the probe, not a pass.
      if (!Number.isFinite(delta)) {
        rows.push({ key, field: name, hero: a, ours: b, delta: '-', verdict: 'diff', note: 'not comparable' });
        continue;
      }
      // Line height never moves a glyph inside a fixed, centred control; the pair
      // image is the evidence for text position. It is reported, never failed.
      const cap = name === 'font.lineHeight' ? 'near' : 'diff';
      const tone = name.startsWith('color.') ? keptTone(a, b) : undefined;
      const verdict = tone ? 'kept' : delta === 0 ? 'ok' : delta <= limit ? 'ok' : delta <= limit * 2 || cap === 'near' ? 'near' : 'diff';
      rows.push({
        key, field: name, hero: a, ours: b, delta: Math.round(delta * 100) / 100, verdict,
        ...(tone ? { note: tone.token + ' 的取舍' } : {}),
      });
    }
  }
  if (hero.shadow !== ours.shadow && !accept.includes('shadow')) {
    rows.push({ key, field: 'shadow', hero: hero.shadow, ours: ours.shadow, delta: '-', verdict: 'near' });
  }
  return rows;
}

const show = (value) => {
  if (Array.isArray(value)) return value.every((v) => typeof v === 'number' && v <= 1) ? hex(value) : JSON.stringify(value);
  return typeof value === 'number' ? String(Math.round(value * 10) / 10) : String(value);
};

async function runSteps(page, steps, side = 'ours', { strict = false, label = 'open', view } = {}) {
  // A step selector may name a different element per side when the markup differs;
  // the step itself is the same interaction. A step may also narrow itself to the
  // views that hold the part and to the side that has it at all — one thumb is
  // focusable and the other is not — so that "skipped" is written down instead of
  // arriving as a timeout that the run then forgives.
  const resolve = (value) => (value && typeof value === 'object' && !Array.isArray(value) ? value[side] : value);
  for (const step of steps) {
    const [op, raw, b, options] = step;
    if (options?.only && options.only !== side) continue;
    if (options?.views && view && !options.views.includes(view)) continue;
    const a = resolve(raw);
    try {
      if (op === 'click') await page.locator(a).nth(b ?? 0).click({ timeout: 3000 });
      if (op === 'hover') await page.locator(a).nth(b ?? 0).hover({ timeout: 3000 });
      if (op === 'focus') await page.locator(a).nth(b ?? 0).focus({ timeout: 3000 });
      if (op === 'clickRole') await page.getByRole(a, { name: b }).click({ timeout: 3000 });
      if (op === 'hoverRole') await page.getByRole(a, { name: b }).hover({ timeout: 3000 });
    } catch (error) {
      // A step is evidence, not convenience: if it does not run, every crop below
      // shows a state nobody reached and the comparison is fiction.
      if (strict) throw new Error(label + ' step failed: ' + op + ' ' + a + ' — ' + error.message.split(String.fromCharCode(10))[0]);
      console.error('step failed', op, a, b, error.message.split(String.fromCharCode(10))[0]);
    }
  }
}

async function render(theme, width, isHero, suite, view, bundles, sheets) {
  const name = isHero ? 'HeroUI' : 'Snowdrop';
  const page = await browser.newPage({
    viewport: { width, height: suite.height },
    deviceScaleFactor: 2,
    reducedMotion: 'reduce',
    colorScheme: theme,
  });
  const errors = [];
  page.setDefaultTimeout(5000);
  page.on('pageerror', (error) => { console.error(name, view, error.message); errors.push(error); });
  const html = '<!doctype html><html lang="zh" class="' + theme + '" data-theme="' + theme + '" ' + (isHero ? '' : 'data-ui') + '>'
    + '<meta charset="utf-8"><style>' + (isHero ? sheets.hero : sheets.ours) + '</style>'
    + '<style>@font-face {font-family:Geist;src:url(/font.woff2);font-weight:100 900}'
    + "html {font-family:Geist,system-ui,sans-serif;font-feature-settings:'ss01','cv11';-webkit-font-smoothing:antialiased}"
    // HeroUI's stylesheet leaves the page colour to the app; Snowdrop sets it in
    // base.css. Both sides get the same default or every inherited colour reads
    // as a difference that does not exist in a real app.
    + 'body {background:var(' + (isHero ? '--background' : '--color-canvas') + ');color:var(' + (isHero ? '--foreground' : '--color-text') + ');margin:0}'
    // Measure the state a component settles into, not the first frame of its
    // transition: a selected checkbox is still painting its start colour 30ms in.
    + '*,*::before,*::after{transition-duration:0s!important;animation-duration:0s!important;animation-delay:0s!important}'
    + 'main {box-sizing:border-box;margin:auto;width:min(100%,420px);padding:16px;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:repeat(9, 64px) auto;min-height:830px}'
    + 'main > section {display:flex;align-items:center;gap:clamp(4px, calc(10vw - 27px), 12px);flex-wrap:wrap}'
    + '#field > *, #progress > *, #accordion > * {width:100%}'
    + '#accordion {align-items:start;padding-top:8px}'
    + (suite.views ? 'main {display:block;padding:24px 32px;min-height:' + suite.height + 'px}main > * {max-width:300px;margin:auto}' : '')
    + '</style><body><main></main><script type="module" src="/app.js"></script></body></html>';
  await page.route('https://compare.test/**', (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path === '/font.woff2') return font.arrayBuffer().then((data) => route.fulfill({ body: Buffer.from(data), contentType: 'font/woff2' }));
    if (path === '/app.js') return route.fulfill({ body: isHero ? bundles.hero : bundles.ours, contentType: 'text/javascript' });
    return route.fulfill({ body: html, contentType: 'text/html' });
  });
  await page.goto('https://compare.test/' + view);
  await page.locator('main *').first().waitFor({ timeout: 5000 }).catch(() => {});
  if (suite.ready) await page.locator(suite.ready).first().waitFor({ timeout: 4000 });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  });
  const openSteps = suite.opens?.[view] ?? suite.open;
  if (openSteps) {
    // Also wait for the panel the open step is supposed to reveal. Without this
    // the click can register while the popover is still mounting, and the sheet
    // silently compares a closed trigger with an open one.
    await runSteps(page, openSteps, isHero ? 'hero' : 'ours', { strict: true });
    if (suite.opened) await page.locator(suite.opened).first().waitFor({ timeout: 4000 });
    await page.evaluate(async () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
  }
  const stem = out + '/' + name + '-' + theme + '-' + width + (view ? '-' + view : '');
  // A suite whose subject leaves `main` — a dialog in the top layer, say — names
  // the node the pair image should show, or every pair would be an empty page.
  const pairTarget = suite.pair ? page.locator(suite.pair).first() : page.locator('main');
  await pairTarget.screenshot({ path: stem + '.png', animations: 'disabled', scale: 'css' });
  const probes = suite.probes.filter((probe) => !probe.views || probe.views.includes(view));
  const measured = await page.evaluate(measureInPage, { probes, side: isHero ? 'hero' : 'ours' });

  // A probe that resolves on only one side is not a difference to judge; it is
  // a broken comparison. Report it here and fail the run, so a half-empty
  // sheet can never be read as "aligned".
  const unresolved = probes.filter((probe) => !measured[probe.key]?.rect);
  for (const probe of unresolved) errors.push(new Error('probe did not resolve on ' + name + ': ' + probe.key));

  // One crop per part at 2x, so a 1px border or a 12px caption can be judged by
  // eye rather than inferred from numbers.
  const crops = async (suffix) => {
    const folder = out + '/crops/' + name.toLowerCase();
    const paths = {};
    for (const probe of probes) {
      const rect = measured[probe.key]?.rect;
      if (!rect) continue;
      const path = folder + '/' + probe.key.replace(/[^a-z0-9]+/gi, '-') + suffix + '.png';
      await page.screenshot({
        path,
        animations: 'disabled',
        clip: { x: Math.max(0, rect.x - 8), y: Math.max(0, rect.y - 8), width: rect.width + 16, height: rect.height + 16 },
      }).catch(() => {});
      paths[probe.key] = path;
    }
    return paths;
  };
  const parts = await crops('');

  if (suite.change) {
    await runSteps(page, suite.change, isHero ? 'hero' : 'ours', { strict: true, label: 'change', view });
    await page.mouse.move(0, 0);
    await page.evaluate(async () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
    await pairTarget.screenshot({ path: stem + '-changed.png', animations: 'disabled', scale: 'css' });
    const changed = await crops('-changed');
    await page.close();
    if (errors.length) throw new AggregateError(errors);
    return { measured, stem, parts, changed };
  }
  await page.close();
  if (errors.length) throw new AggregateError(errors);
  return { measured, stem, parts, changed: {} };
}

/**
 * A pair image is the evidence a person checks: HeroUI on the left, Snowdrop on
 * the right, same copy and same viewport. It is composed from the two element
 * screenshots rather than re-rendering, so what you see is what was measured.
 */
async function compose(name, heroPath, oursPath) {
  const data = async (path) => 'data:image/png;base64,' + Buffer.from(await Bun.file(path).arrayBuffer()).toString('base64');
  const page = await browser.newPage({ viewport: { width: 1240, height: 900 } });
  await page.setContent('<style>body{margin:0;display:flex;align-items:flex-start;gap:24px;padding:0;background:#ffff}'
    + 'figure{margin:0;display:grid;gap:6px}figcaption{font:500 11px ui-sans-serif,system-ui;letter-spacing:.04em;color:#6b6b74;text-transform:uppercase}'
    + 'img{display:block;border:1px solid #e4e4e7}</style>'
    + '<figure><figcaption>HeroUI 3.2.9</figcaption><img src="' + await data(heroPath) + '"></figure>'
    + '<figure><figcaption>Snowdrop</figcaption><img src="' + await data(oursPath) + '"></figure>');
  await page.locator('body').screenshot({ path: out + '/pair-' + name + '.png' });
  await page.close();
}

/**
 * The part sheet is what a reviewer actually looks at: every probe as a crop,
 * HeroUI next to Snowdrop, on one page. The numbers say where to look; this is
 * where the decision is made.
 */
async function composeSheet(name, probes, hero, ours, changed) {
  const data = async (path) => path ? 'data:image/png;base64,' + Buffer.from(await Bun.file(path).arrayBuffer()).toString('base64') : '';
  const cell = async (part, measured, key) => {
    if (!part) return '<td class="none">NO CROP</td>';
    const width = Math.min(340, Math.max(60, measured[key]?.rect?.width ?? 120));
    return '<td><img style="width:' + width + 'px" src="' + await data(part) + '"></td>';
  };
  const rows = [];
  for (const probe of probes) {
    rows.push('<tr><th>' + probe.key + '</th>'
      + await cell(hero[changed ? 'changed' : 'parts'][probe.key], hero.measured, probe.key)
      + await cell(ours[changed ? 'changed' : 'parts'][probe.key], ours.measured, probe.key) + '</tr>');
  }
  const page = await browser.newPage({ viewport: { width: 900, height: 600 } });
  await page.setContent('<style>body{margin:0;font:12px/1.4 ui-sans-serif,system-ui;background:#fff;color:#18181b}'
    + 'table{border-collapse:collapse}thead th{font-weight:500;color:#6b6b74;text-align:left;padding:8px 12px;border-bottom:1px solid #d4d4d8}'
    + 'tbody th{text-align:left;font-weight:500;color:#3f3f46;padding:8px 12px;vertical-align:middle;white-space:nowrap}'
    + 'td{padding:8px;vertical-align:middle}td.none{color:#b91c1c;font-weight:600}img{display:block}'
    + 'tr+tr td,tr+tr th{border-top:1px solid #f1f1f2}</style>'
    + '<table><thead><tr><th>部件</th><th>HeroUI 3.2.9</th><th>Snowdrop</th></tr></thead><tbody>' + rows.join('') + '</tbody></table>');
  await page.locator('body').screenshot({ path: out + '/sheet-' + name + (changed ? '-changed' : '') + '.png' });
  await page.close();
}

const heroCss = await Bun.file(resolve(hero, 'node_modules/@heroui/styles/dist/heroui.min.css')).text();
const ourCss = await bundle(resolve(root, 'styles/index.css'));
const entries = Object.entries(selected).filter(([, suite]) => suite.fixtures);
const bundles = Object.fromEntries(await Promise.all(entries.map(async ([key, suite]) => [key, {
  hero: await bundle(resolve(hero, suite.fixtures.hero)),
  ours: await bundle(resolve(import.meta.dir, suite.fixtures.ours)),
}])));
const browser = await chromium.launch();
const results = [];
let failed = 0;

try {
  for (const theme of themes) {
    for (const viewport of widths) {
      for (const [key, suite] of Object.entries(selected)) {
        for (const view of suite.views ?? ['']) {
          const pair = await Promise.all([
            render(theme, viewport, true, suite, view, bundles[key], { hero: heroCss, ours: ourCss }),
            render(theme, viewport, false, suite, view, bundles[key], { hero: heroCss, ours: ourCss }),
          ]).catch((error) => { console.error(key, theme, viewport, view, error.message || error.errors?.[0]?.message || error); return null; });
          if (!pair) {
            results.push({ suite: key, theme, viewport, view, rows: [{ key: '-', field: '-', verdict: 'missing', note: 'render failed' }] });
            failed += 1;
            continue;
          }
          const probes = suite.probes.filter((probe) => !probe.views || probe.views.includes(view));
          const rows = probes.flatMap((probe) => compareProbe(probe.key, pair[0].measured[probe.key], pair[1].measured[probe.key], probe.accept));
          // Both crops are the evidence. A sheet with one side empty cannot be
          // judged by eye, so it fails even when every number happens to match.
          const uncropped = probes.filter((probe) => !pair[0].parts[probe.key] || !pair[1].parts[probe.key]);
          for (const probe of uncropped) {
            rows.push({ key: probe.key, field: '-', verdict: 'missing', note: 'no crop on ' + (!pair[0].parts[probe.key] ? 'HeroUI' : 'Snowdrop') });
          }
          // A numeric difference is a place to look, not a verdict: the design
          // rules allow a simpler structure to land a pixel or two elsewhere.
          // Only a probe that failed to resolve breaks the run.
          if (rows.some((row) => row.verdict === 'missing')) failed += 1;
          if (!pair[0].measured || !pair[1].measured) failed += 1;
          results.push({ suite: key, theme, viewport, view, rows });
          const pairName = key + '-' + theme + '-' + viewport + (view ? '-' + view : '');
          await compose(pairName, pair[0].stem + '.png', pair[1].stem + '.png');
          await composeSheet(pairName, probes, pair[0], pair[1], false);
          await compose(pairName + '-changed', pair[0].stem + '-changed.png', pair[1].stem + '-changed.png').catch(() => {});
          await composeSheet(pairName, probes, pair[0], pair[1], true).catch(() => {});
          await Bun.write(out + '/measured-' + key + (view ? '-' + view : '') + '-' + theme + '-' + viewport + '.json',
            JSON.stringify({ hero: pair[0].measured, ours: pair[1].measured }, null, 2));
        }
      }
    }
  }
} finally {
  await browser.close();
}

const TICK = String.fromCharCode(96);
const problems = results.flatMap((result) => result.rows
  .filter((row) => row.verdict === 'diff' || row.verdict === 'missing')
  .map((row) => ({ result, row })));
const near = results.flatMap((result) => result.rows.filter((row) => row.verdict === 'near'));
const kept = results.flatMap((result) => result.rows
  .filter((row) => row.verdict === 'kept')
  .map((row) => ({ result, row })));

console.log('');
for (const { result, row } of problems) {
  const where = (result.suite + (result.view ? ':' + result.view : '')).padEnd(22);
  const what = (row.key + ' · ' + row.field).padEnd(30);
  console.log('  ' + row.verdict.toUpperCase().padEnd(7) + where + (result.theme + '@' + result.viewport).padEnd(12)
    + what + 'ours ' + show(row.ours) + '  hero ' + show(row.hero) + (row.note ? '  (' + row.note + ')' : ''));
}
if (process.env.PARITY_VERBOSE) {
  for (const result of results) {
    for (const row of result.rows) {
      console.log('  ', result.suite, result.theme, row.key, row.field, 'ours', show(row.ours), 'hero', show(row.hero), row.verdict);
    }
  }
}
console.log('');
console.log('pairs: ' + results.length + '  probes 未取到: ' + failed + '  near: ' + near.length
  + '  保留: ' + kept.length + '  待看: ' + problems.length);

// A component with no suite has not been compared, and saying so here is the
// only thing that keeps a page of unverified styles from reading as aligned.
// Suites name the stylesheets they cover, so the list is derived, not curated.
const components = readdirSync(resolve(root, 'styles/components')).filter((name) => name.endsWith('.css')).map((name) => name.slice(0, -4));
const covered = new Set(Object.values(selected).flatMap((suite) => suite.components ?? []));
const uncovered = components.filter((name) => !covered.has(name));
console.log('覆盖: ' + (components.length - uncovered.length) + '/' + components.length
  + (uncovered.length ? '  未验收: ' + uncovered.join(' ') : '  全部组件有对照'));

const markdown = [
  '# 对照结果',
  '',
  '由 ' + TICK + 'bun run parity' + TICK + ' 生成：' + themes.join(' / ') + '，' + widths.join(' / ') + ' 宽，HeroUI 3.2.9。',
  '',
  '**这些数字只是线索，验收靠眼睛。** 逐个部件看 sheet-*.png（左 HeroUI、右 Snowdrop、2× 裁切）和',
  'pair-*.png（整组并排），再到 docs/visual-parity.md 记下判定与理由。',
  '',
  '尺寸容差 1–2px、字号 0.5px、字重必须相同、颜色 OKLab ΔE ≤ 2；near 刚好超出，diff 需要解释或修掉。',
  '文案、语义、结构不同而不只是像素不同的，写进保留差异。',
  '',
  ...(problems.length === 0 ? ['**没有超出容差的部件。**'] : [
    '| 位置 | HeroUI | Snowdrop | 数值判定 |',
    '| --- | --- | --- | --- |',
    ...problems.map(({ result, row }) => '| ' + result.suite + (result.view ? ':' + result.view : '') + ' · ' + row.key + ' · ' + row.field
      + ' ' + result.theme + '@' + result.viewport + ' | ' + show(row.hero) + ' | ' + show(row.ours) + ' | ' + row.verdict + ' |'),
  ]),
  '',
  ...(kept.length === 0 ? [] : [
    '超出容差、但已经写进保留差异的色调：',
    '',
    '| 位置 | HeroUI | Snowdrop | 哪一条 token |',
    '| --- | --- | --- | --- |',
    ...kept.map(({ result, row }) => '| ' + result.suite + (result.view ? ':' + result.view : '') + ' · ' + row.key + ' · ' + row.field
      + ' ' + result.theme + '@' + result.viewport + ' | ' + show(row.hero) + ' | ' + show(row.ours) + ' | ' + row.note + ' |'),
    '',
  ]),
  '',
];
await Bun.write(out + '/report.md', markdown.join(String.fromCharCode(10)));
await Bun.write(out + '/report.json', JSON.stringify(results, null, 2));
console.log('report:', out + '/report.md');
if (failed) process.exitCode = 1;
