import { chromium } from 'playwright';
import { serveHandbook } from '../tests/handbook.ts';
const server = serveHandbook();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
const errors: string[] = [];
page.on('pageerror', (e) => errors.push(String(e)));
for (const id of ['foundations', 'typography']) {
  await page.goto(`${server.url.origin}/components/${id}`, { waitUntil: 'networkidle' });
  await page.waitForSelector('.example');
  console.log(id, 'figures', await page.locator('.example').count(),
    'labels', await page.locator('.example-label').allInnerTexts(),
    'preview h', await page.locator('.example-preview').evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().height))),
    'scrollW', await page.evaluate(() => document.documentElement.scrollWidth));
  await page.screenshot({ path: `/tmp/page-${id}.png`, fullPage: true });
  await page.goto(`${server.url.origin}/shot/${id}`, { waitUntil: 'networkidle' });
  await page.waitForSelector('.shot-plate');
  await page.locator('.shot-plate').screenshot({ path: `/tmp/shot-${id}.png` });
}
console.log('errors', errors);
await browser.close(); server.stop(true);
