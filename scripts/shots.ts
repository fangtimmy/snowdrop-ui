/**
 * The thumbnails on the component index: one JPEG per section, and nothing else
 * in the picture.
 *
 * Each card is the section's first example — the component itself, centred on
 * the page colour, at 880×600 (3:2). No sidebar, no labels, no page frame: a
 * card is meant to look like the component, the way a catalogue shows the object
 * rather than the page that describes it. Because it is rendered from the same
 * example file the page renders, the picture cannot outlive the component.
 *
 * Run with `bun run build && bun run shots`, and commit `public/shots/`.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { inspectSection } from './section-metadata';
import { outDir, serveHandbook } from '../tests/handbook';

const root = new URL('..', import.meta.url).pathname;
const shotsDir = join(root, 'public/shots');
mkdirSync(shotsDir, { recursive: true });

// Read the sections the same way the static-entry build does: off the source, so
// this script does not need the Vite module graph.
const sections = readdirSync(join(root, 'src/sections'))
  .filter((name) => name.endsWith('.tsx'))
  .flatMap((name) => {
    const path = join(root, 'src/sections', name);
    const { meta } = inspectSection(path, readFileSync(path, 'utf8'));
    // A section without examples has nothing to photograph; skip it before
    // paying for a page load that would only time out.
    const id = String(meta?.id);
    if (!meta || !existsSync(join(root, 'src/examples', id))) return [];
    return [{ id, title: String(meta.title) }];
  });

const server = serveHandbook();
const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1000, height: 700 },
  deviceScaleFactor: 1,
  reducedMotion: 'reduce',
});
const page = await context.newPage();
let written = 0;

try {
  for (const { id, title } of sections) {
    await page.goto(`${server.url.origin}/shot/${id}`);
    const plate = page.locator('.shot-plate');
    await plate.waitFor({ timeout: 5000 });
    // Fonts settle before the pixels do; a fallback stack would bake the wrong
    // metrics into the thumbnail.
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => document.querySelector('.example-pending') === null);
    await plate.screenshot({ path: join(shotsDir, `${id}.jpg`), type: 'jpeg', quality: 80 });
    written += 1;
    console.log(`${id.padEnd(16)} ${title}`);
  }
} finally {
  await browser.close();
  server.stop(true);
}

console.log(`Wrote ${written} shots to public/shots, built from ${outDir}`);
