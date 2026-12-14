/**
 * Playwright Test config for `tests/visual.ts` only.
 *
 * The rest of the suite stays on `bun test` (`tests/browser.ts`, `tests/docs.ts`),
 * because they assert measured boxes and generated docs, not pixels. This runner
 * exists for one reason: `expect(page).toHaveScreenshot()` needs Playwright's own
 * testInfo (snapshot paths, `--update-snapshots`, diff artifacts), and that API
 * throws `toHaveScreenshot() must be called during the test` under any other
 * runner. `testMatch` is an explicit single file, so `bun test` and this config
 * never fight over the same file.
 *
 * `tests/visual.ts` starts its own `Bun.serve` and its own Chromium, so it must
 * run under the Bun runtime: `bunx --bun playwright test tests/visual.ts`.
 * Without `--bun`, bunx executes the CLI on Node and setup fails with
 * `Bun is not defined`.
 */
import { defineConfig } from 'playwright/test';

export default defineConfig({
  testDir: 'tests',
  testMatch: ['visual.ts'],
  fullyParallel: false,
  // Screenshots share one static server and one browser; parallel workers would
  // only make failures harder to attribute.
  workers: 1,
  forbidOnly: true,
  reporter: [['list']],
  use: { deviceScaleFactor: 1 },
});
