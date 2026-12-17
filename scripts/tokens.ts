/**
 * Checks the two mistakes a stylesheet can make without failing to parse.
 *
 * 1. A `var(--name)` that nothing declares. The property is then invalid at
 *    computed-value time, so the component silently falls back to `inherit` or
 *    `initial` — the classic "why is this border 4px" bug, and invisible in a
 *    screenshot until it is not.
 * 2. A colour literal outside the palette layer. A colour spelled in a component
 *    cannot be re-themed by a token override, which is the whole product.
 *
 * The palette layer is `styles/tokens.css` and `styles/skins/`. Everything else
 * reads roles. Properties that the SDK — or `motion/resizable-sidebar.js` — writes
 * at runtime are declared in RUNTIME_PROPERTIES, which is the written-down half of
 * that contract; `@property` registrations in `styles/` count as declarations too.
 *
 * Run with `bun run tokens`.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;

/** Set by @ui-sdk on the trigger/panel before it paints. */
const RUNTIME_PROPERTIES = new Set([
  '--accordion-panel-height',
  '--active-tab-height',
  '--active-tab-left',
  '--active-tab-top',
  '--active-tab-width',
  '--anchor-width',
  '--available-height',
  '--collapsible-panel-height',
  '--color-slider-thumb-position',
  '--progress-value',
  '--resizable-sidebar-content-width',
  '--scroll-area-overflow-x-end',
  '--scroll-area-overflow-x-start',
  '--scroll-area-overflow-y-end',
  '--scroll-area-overflow-y-start',
  '--segmented-control-indicator-height',
  '--segmented-control-indicator-left',
  '--segmented-control-indicator-top',
  '--segmented-control-indicator-width',
  '--toast-count',
  '--toast-front-height',
  '--toast-height',
  '--toast-index',
  '--toast-offset',
  '--toast-stack-height',
  '--toast-swipe-x',
  '--toast-swipe-y',
  '--transform-origin',
  '--viewport-height',
]);

/** The only sheets that may name a colour directly. */
const PALETTE = /^styles\/(tokens\.css|skins\/[^/]+\.css)$/;

const walk = (dir: string): string[] =>
  readdirSync(join(root, dir), { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? walk(join(dir, entry.name))
      : entry.name.endsWith('.css')
        ? [join(dir, entry.name)]
        : [],
  );

const stripComments = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '');
const colour = /#[0-9a-fA-F]{3,8}\b|(?:^|[^-\w])(?:rgba?|hsla?|oklch|oklab|lab|lch)\(/;

const files = walk('styles');
const declared = new Set<string>();
const used = new Map<string, string[]>();
const literals: string[] = [];

for (const file of files) {
  const css = stripComments(readFileSync(join(root, file), 'utf8'));
  for (const match of css.matchAll(/(--[a-zA-Z0-9_-]+)\s*:/g)) declared.add(match[1]!);
  for (const match of css.matchAll(/@property\s+(--[a-zA-Z0-9_-]+)/g)) declared.add(match[1]!);
  for (const match of css.matchAll(/var\(\s*(--[a-zA-Z0-9_-]+)/g)) {
    const name = match[1]!;
    const seen = used.get(name) ?? [];
    if (!seen.includes(file)) seen.push(file);
    used.set(name, seen);
  }
  if (PALETTE.test(file)) continue;
  css.split('\n').forEach((line, index) => {
    if (colour.test(line)) literals.push(`${relative('styles', file).replace(/\\/g, '/')}:${index + 1} ${line.trim()}`);
  });
}

const missing = [...used.keys()].filter((name) => !declared.has(name) && !RUNTIME_PROPERTIES.has(name)).sort();
const stale = [...RUNTIME_PROPERTIES].filter((name) => !used.has(name)).sort();

let failed = false;
if (missing.length > 0) {
  failed = true;
  console.error('Undeclared custom properties:');
  for (const name of missing) console.error(`  ${name} used in ${used.get(name)!.join(', ')}`);
}
if (literals.length > 0) {
  failed = true;
  console.error('Colour literals outside styles/tokens.css and styles/skins/:');
  for (const line of literals) console.error(`  ${line}`);
}
if (stale.length > 0) {
  failed = true;
  console.error('RUNTIME_PROPERTIES lists properties nothing reads any more:');
  for (const name of stale) console.error(`  ${name}`);
}
if (failed) process.exit(1);

console.log(`tokens: ${used.size} custom properties resolved across ${files.length} stylesheets`);
