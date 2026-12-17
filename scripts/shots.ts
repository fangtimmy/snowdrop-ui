/**
 * The thumbnails on the component index: a light and a dark JPEG per section.
 *
 * Each card uses the example with order 1, centred on a
 * soft surface at 3:2, zoomed until it fills the frame. No sidebar, no labels,
 * no page frame: a card is meant to look like the component, the way a
 * catalogue shows the object rather than the page that describes it. Because it
 * is rendered from the same example file the page renders, the picture cannot
 * outlive the component.
 *
 * Run with `bun run build && bun run shots`, and commit `public/shots/`.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { inspectSection } from './section-metadata';
import { outDir, serveHandbook } from '../tests/handbook';
import { framePlate } from './shot-frame';

const root = new URL('..', import.meta.url).pathname;
const shotsDir = join(root, 'public/shots');
mkdirSync(join(shotsDir, 'dark'), { recursive: true });

// Read the sections the same way the static-entry build does: off the source, so
// this script does not need the Vite module graph.
const requested = new Set(process.argv.slice(2));
const sections = readdirSync(join(root, 'src/sections'))
  .filter((name) => name.endsWith('.tsx'))
  .filter((name) => !requested.size || requested.has(name.slice(0, -4)))
  .flatMap((name) => {
    const path = join(root, 'src/sections', name);
    const { meta } = inspectSection(path, readFileSync(path, 'utf8'));
    // A section without examples has nothing to photograph; skip it before
    // paying for a page load that would only time out.
    const id = String(meta?.id);
    if (!meta || !existsSync(join(root, 'src/examples', id))) return [];
    return [{ id, title: String(meta.title) }];
  });

for (const id of requested) {
  if (!sections.some((section) => section.id === id)) throw new Error(`No component examples found for: ${id}`);
}

const server = serveHandbook();
const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1000, height: 700 },
  // A card shows the plate at about a third of 720, so one device pixel per
  // screen pixel would be a soft picture on every laptop that has a retina
  // screen. 2× is enough for the 240–320px slot and keeps the JPEG near 60 kB.
  deviceScaleFactor: 2,
  reducedMotion: 'reduce',
});
async function capture(scheme: 'light' | 'dark') {
  const page = await context.newPage();
  await page.emulateMedia({ colorScheme: scheme });
  const folder = scheme === 'light' ? shotsDir : join(shotsDir, 'dark');
  for (const { id, title } of sections) {
    await page.goto(`${server.url.origin}/shot/${id}`);
    const plate = page.locator('.shot-plate');
    await plate.waitFor({ timeout: 5000 });
    // A lazy example may introduce fonts after the empty plate has painted.
    await plate.locator(':scope > *').first().waitFor({ timeout: 5000 });
    await page.evaluate(() => document.fonts.ready);
    // Frame the example: see `shot-frame.ts`. The return value is printed so a
    // thumbnail that looks wrong can be traced to the numbers that made it.
    const fit = await page.evaluate(framePlate);
    if (process.env.SHOT_DEBUG) console.log(`${id.padEnd(16)} ${JSON.stringify(fit)}`);
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    await plate.screenshot({ path: join(folder, `${id}.jpg`), type: 'jpeg', quality: 78 });
    console.log(`${scheme} ${id.padEnd(16)} ${title}`);
  }
  await page.close();
}

try {
  await Promise.all([capture('light'), capture('dark')]);
} finally {
  await browser.close();
  server.stop(true);
}

console.log(`Wrote ${sections.length * 2} shots to public/shots, built from ${outDir}`);
