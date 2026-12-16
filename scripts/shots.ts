/**
 * Generates the thumbnails on the component index: one JPEG per section, taken
 * from the demo itself so the card cannot describe a component that changed.
 *
 * The shot is the *first* demo body on the section's own page — that is the
 * component in its usual state, not a hand-made illustration. Cards crop it to
 * 16:10 with `object-position: top`, so a tall demo still shows its top edge.
 *
 * Run with `bun run shots` after `bun run build`, and commit `public/shots/`.
 * A missing file is not fatal: the card falls back to an empty plate, which is
 * what a fresh clone looks like until this runs.
 */
import { mkdirSync, readdirSync, readFileSync } from 'node:fs';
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
    return meta ? [{ id: String(meta.id), title: String(meta.title) }] : [];
  });

const server = serveHandbook();
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1120, height: 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
const page = await context.newPage();

try {
  for (const { id, title } of sections) {
    await page.goto(`${server.url.origin}/components/${id}`);
    // Most sections open with a `<Demo>`; the foundation pages are one hand-made
    // block, so fall back to the section frame and finally to skipping.
    const frame = page.locator('.demo-body').first().or(page.locator(`#${id}`)).first();
    await frame.waitFor();
    // Fonts settle before the pixels do; a fallback stack would bake the wrong
    // metrics into the thumbnail.
    await page.evaluate(() => document.fonts.ready);
    await frame.scrollIntoViewIfNeeded();
    if (!(await frame.isVisible())) {
      console.log(`${id.padEnd(16)} skipped (nothing visible)`);
      continue;
    }
    await frame.screenshot({ path: join(shotsDir, `${id}.jpg`), type: 'jpeg', quality: 72 });
    console.log(`${id.padEnd(16)} ${title}`);
  }
} finally {
  await browser.close();
  server.stop(true);
}

console.log(`Wrote ${sections.length} shots to public/shots, built from ${outDir}`);
