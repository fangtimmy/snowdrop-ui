import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import type { Page } from 'playwright';

const source = process.env.REFERENCE_HTML;
assert(source, 'Set REFERENCE_HTML to the standalone design reference');
const candidate = process.env.HANDBOOK_URL ?? 'http://127.0.0.1:5173/';
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const context = await browser.newContext({ viewport: { width: 1440, height: 960 }, reducedMotion: 'reduce' });
const original = await context.newPage();
const current = await context.newPage();
const style = (page: Page, selector: string, keys: string[], index = 0) => page.locator(selector).nth(index).evaluate((el, properties) => {
  const computed = getComputedStyle(el);
  return Object.fromEntries(properties.map((key) => [key, computed.getPropertyValue(key)]));
}, keys);
const rect = (page: Page, selector: string, index = 0) => page.locator(selector).nth(index).evaluate((el) => {
  const { x, y, width, height } = el.getBoundingClientRect();
  return [x, y, width, height];
});
const buttons = ['height', 'font-size', 'font-weight', 'gap', 'padding-inline-start', 'border-radius', 'border-color', 'background-color', 'color', 'box-shadow'];

try {
  // The comparison uses the supplied HTML on disk, without requesting remote fonts or assets.
  await original.route(/^https?:/, (route) => route.abort());
  for (const theme of ['light', 'dark'] as const) {
    await original.emulateMedia({ colorScheme: theme });
    await current.emulateMedia({ colorScheme: theme });
    const url = pathToFileURL(source);
    url.hash = 'system';
    await original.goto(url.href);
    await current.goto(candidate);
    await original.locator('.ds-tok').first().waitFor({ timeout: 5000 });
    await current.locator('.swatch').first().waitFor({ timeout: 5000 });
    await current.evaluate(() => document.fonts.ready);

    async function compare(originalSelector: string, currentSelector: string, keys: string[], i = 0) {
      assert.deepEqual(await style(current, currentSelector, keys, i), await style(original, originalSelector, keys, i), `${theme}: ${currentSelector} / ${i}`);
    }
    assert.deepEqual(await rect(current, '.topbar'), await rect(original, '.topbar'), `${theme}: topbar`);
    assert.equal((await rect(current, '.sidebar'))[2], (await rect(original, '.side'))[2]);
    for (let i = 0; i < 14; i++) {
      await compare('.ds-tok .c', '.swatch-color', ['height', 'background-color', 'border-bottom-color'], i);
      const actual = await rect(current, '.swatch', i);
      const expected = await rect(original, '.ds-tok', i);
      assert(actual.every((coordinate, index) => Math.abs(coordinate - (expected[index] ?? Infinity)) <= 1), `${theme}: swatch ${i} geometry`);
    }
    for (const variant of ['primary', 'secondary', 'ghost', 'danger']) {
      const sample = `#buttons .button[data-variant="${variant}"][data-demo-state="default"]`;
      await compare(`.ds-row .btn-${variant}`, sample, buttons);
    }
    for (const state of ['hover', 'active']) {
      await compare(`.ds-row .btn-primary.state-${state}`, `#buttons .button[data-variant="primary"][data-demo-state="${state}"]`, ['background-color']);
    }
    await compare('#ds-1', '#sample-name', ['height', 'font-size', 'border-radius', 'padding-inline-start', 'border-color', 'background-color', 'color']);
    await compare('#ds-3', '#sample-slug', ['border-color', 'box-shadow']);
    await compare('.ph .seg', '.theme-control', ['height', 'border-radius', 'background-color', 'gap']);
    await compare('.ds-sec .badge.green', '#feedback .badge[data-tone="success"]', ['height', 'border-radius', 'background-color', 'color', 'font-size']);
    await compare('.ds-sec .alert.warn', '#feedback .notice[data-tone="warning"]', ['height', 'border-radius', 'background-color', 'color', 'font-size']);
    if (process.env.SCREENSHOT_DIR) {
      await original.screenshot({ path: `${process.env.SCREENSHOT_DIR}/reference-system-${theme}.png` });
      await current.screenshot({ path: `${process.env.SCREENSHOT_DIR}/design-system-${theme}.png` });
    }
  }
  console.log('Reference parity: light/dark workbench geometry, 14 swatches, buttons/states, fields, segmented control, badge and notice.');
} finally {
  await browser.close();
}
