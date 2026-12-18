import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';
import { serveHandbook } from '../tests/handbook';
import { catalog } from '../templates/apps/catalog';
import { appPath } from '../src/docs/nav';

const ids = process.argv.slice(2);
const directory = 'public/shots/templates';
await mkdir(directory, { recursive: true });
await mkdir('public/shots/dark/templates', { recursive: true });
const browser = await chromium.launch();
const server = serveHandbook();
try {
  for (const { id } of catalog) {
    if (ids.length && !ids.includes(id)) continue;
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 0.65, reducedMotion: 'reduce', colorScheme: 'light' });
    await page.goto(server.url.origin + appPath(id) + '/preview');
    await page.locator('.atlas-content').waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: directory + '/' + id + '.jpg', quality: 86 });
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.screenshot({ path: 'public/shots/dark/templates/' + id + '.jpg', quality: 86 });
    await page.close();
  }
} finally {
  await browser.close();
  server.stop(true);
}
