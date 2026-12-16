import { chromium } from 'playwright';
import { serveHandbook } from '../tests/handbook.ts';
const server = serveHandbook();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
const errors: string[] = [];
page.on('pageerror', (e) => errors.push(String(e)));
for (const id of ['field', 'drawer', 'tree', 'separator']) {
  await page.goto(`${server.url.origin}/components/${id}`, { waitUntil: 'networkidle' });
  await page.waitForSelector('.example');
  console.log(id, await page.locator('.example').count(), await page.locator('.example-label').allInnerTexts(),
    'previews', await page.locator('.example-preview').evaluateAll((els) => els.map((el) => [Math.round(el.getBoundingClientRect().width), Math.round(el.getBoundingClientRect().height)])),
    'scrollW', await page.evaluate(() => document.documentElement.scrollWidth));
  await page.locator('.example-preview').first().screenshot({ path: `/tmp/ex-${id}.png` });
}
console.log('errors', errors);
await browser.close(); server.stop(true);
