import { mkdtempSync } from 'node:fs';
import { sectionPath } from '../src/docs/nav';
import { inspectSection } from './section-metadata';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { serveHandbook } from '../tests/handbook';

const [id, slug, ...extra] = process.argv.slice(2);
if (!id || extra.length || ![id, slug ?? 'all'].every((part) => /^[a-z0-9-]+$/.test(part))) {
  throw new Error('Usage: bun run look <component> [example]');
}

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const server = serveHandbook();
const folder = mkdtempSync(join(tmpdir(), 'snowdrop-look-'));
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 }, reducedMotion: 'reduce' });
  const file = 'src/sections/' + id + '.tsx';
  const { meta } = inspectSection(file, await Bun.file(file).text());
  await page.goto(server.url.origin + sectionPath(id, !!meta?.block));
  const examples = page.locator(slug ? `#example-${id}-${slug}` : `#${id} .example`);
  await examples.first().waitFor({ timeout: 5000 });
  await page.locator(`#${id} .example-pending`).first().waitFor({ state: 'detached' });
  await page.evaluate(() => document.fonts.ready);
  for (const example of await examples.all()) {
    const name = await example.getAttribute('id');
    const path = join(folder, `${name}.png`);
    await example.screenshot({ path, animations: 'disabled' });
    console.log(path);
  }
} finally {
  await browser.close();
  server.stop(true);
}
