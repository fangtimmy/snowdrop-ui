/**
 * Screenshot regression for the handbook.
 *
 * This library is CSS: a wrong `--color-line`, a `1px` that became `2px` or a
 * radius that leaked from a skin does not throw, does not fail `tsc` and does not
 * fail an assertion about a measured box — it only changes what the page looks
 * like. `tests/browser.ts` already pins the geometry and the tokens it can name;
 * the gap it cannot cover is "the same rules produced a different picture", which
 * is exactly what a stylesheet edit does. So: capture the composite result.
 *
 * Runner: Playwright Test, not `bun test`. `toHaveScreenshot()` needs Playwright's
 * testInfo for snapshot paths, `--update-snapshots` and diff artifacts, and throws
 * `toHaveScreenshot() must be called during the test` under any other runner.
 * Run it as:
 *
 *   bun run build && bunx --bun playwright test tests/visual.ts
 *   bun run build && bunx --bun playwright test tests/visual.ts --update-snapshots
 *
 * `--bun` is required: the file serves `dist/` with `Bun.serve`, so under Node the
 * setup dies with `Bun is not defined`. `playwright.config.ts` matches this one
 * file, and Bun only discovers names containing `.test`/`_test_`/`.spec`/`_spec`,
 * so neither runner can pick up the other's files — in fact a bare `bun test` at
 * the repository root discovers nothing at all; every Bun suite here is invoked
 * with an explicit path (`package.json` → `test`).
 *
 * Baselines live in `tests/visual.ts-snapshots/` (Playwright's default
 * `<test-file>-snapshots/<name>-<platform>.png`) and only `<name>-linux.png` is
 * committed. They must be generated on ubuntu-latest — a `workflow_dispatch` run
 * with `--update-snapshots` — and committed from there. Do not accept a baseline
 * produced on darwin: Chromium rasterises text with the platform's font backend
 * (FreeType on Linux, CoreText on macOS), so every glyph edge differs, and a
 * darwin baseline makes CI red on its first run for a reason that has nothing to
 * do with the change under review. `*-darwin.png` and `*-win32.png` are ignored
 * on purpose: a local run may write them, they must never be committed.
 *
 * The two numbers, spelled out because they are the whole contract:
 *
 * - `threshold: 0.2` — how different one channel of one pixel must be to count as
 *   "different" at all (0-1 scale). 0.2 absorbs the colour jitter that survives
 *   inside antialiased text and subpixel-rendered edges, while a real token change
 *   (a grey moving one step on the ramp) moves a channel by far more than 0.2.
 * - `maxDiffPixelRatio: 0.003` — how many pixels may differ after the threshold:
 *   0.3% of the image. It is relative to each capture, so the budgets differ by
 *   an order of magnitude: the 1280x900 overlay shots allow ~3450 px (one short
 *   line of 13px text), the 1280x21782 full pages allow ~84000 px, about a
 *   1280x65 band. A spacing change moves boxes by multiples of 4px, a radius or
 *   skin-token change repaints whole surfaces; those blow both budgets.
 *   Its measured blind spot, so nobody reads more into a green run than there is:
 *   swapping the accent hue changes 0.13% of a full-page capture and stays green
 *   there. Colour values are pinned by the token assertions in
 *   `tests/browser.ts`; these captures guard composition and geometry.
 *
 * Why not 0: at 0 the baselines would be locked to the exact machine that wrote
 * them (GPU vs software rasterisation, OS font backend, hinting) and the suite
 * would be red for every reviewer who did not generate it — the usual ending for
 * a zero-tolerance screenshot test is that somebody deletes it. 0.3% is small
 * enough to catch a changed --space, a control that moved or a skin that swapped
 * a surface, large enough to survive a different ubuntu image.
 */
import { join } from 'node:path';
import { chromium, type Browser, type Locator, type Page } from 'playwright';
import { expect, test } from 'playwright/test';
import { serveHandbook } from './handbook';

const root = new URL('..', import.meta.url).pathname;
// Same escape hatch as `tests/browser.ts`: the harness has to run on the engine
// build Chromium was installed for, and CI may point at a system one.
const chromiumPath = process.env.CHROMIUM_PATH;

// Wide is the handbook's design width; 320 is the narrow case that has to prove
// the toolbar wraps and the tables scroll inside their own box.
const WIDE = { width: 1280, height: 900 };
const NARROW = { width: 320, height: 800 };

let server: ReturnType<typeof serveHandbook>;
let browser: Browser;

test.beforeAll(async () => {
  server = serveHandbook();
  // Chromium inherits the runner's system CJK fallback. Restrict this one
  // browser to the font families installed by Playwright on Linux.
  browser = await chromium.launch({
    executablePath: chromiumPath,
    env: process.platform === 'linux'
      ? { ...process.env, FONTCONFIG_FILE: join(root, 'tests/visual-fonts.conf') }
      : undefined,
  });
});

test.afterAll(async () => {
  await browser?.close();
  server?.stop(true);
});

// Capture options are declared once so the two numbers above have exactly one
// spelling. `animations: 'disabled'` fast-forwards finite CSS transitions and
// freezes infinite ones, which is what keeps a mid-animation frame out of the
// baseline; `caret: 'hide'` keeps a blinking text cursor out of input fields.
const shotOptions = {
  animations: 'disabled',
  caret: 'hide',
  maxDiffPixelRatio: 0.003,
  threshold: 0.2,
} as const;

type Handbook = {
  theme: 'light' | 'dark';
  skin?: 'soft';
  viewport?: typeof WIDE;
  route?: string;
};

type Session = { page: Page; close: () => Promise<void> };

/**
 * Opens the handbook the way a visitor would: theme through the `snowdrop-ui:theme`
 * localStorage key `src/App.tsx` reads on mount, skin through the `?skin=` query
 * parameter `src/main.tsx` uses to import the stylesheet. No new parameters.
 *
 * `route` is the page under test: the card wall, or one component's page. A
 * component page renders the examples and nothing else, so a capture is of that
 * component rather than of a section in a long list.
 */
async function openHandbook({ theme, skin, viewport = WIDE, route = '/components' }: Handbook): Promise<Session> {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    // Light/dark is decided by the stored theme, not by the media query, but the
    // media colour scheme still reaches scrollbars and native controls.
    colorScheme: theme,
    locale: 'zh-CN',
    timezoneId: 'UTC',
  });
  const page = await context.newPage();
  await page.addInitScript((value) => localStorage.setItem('snowdrop-ui:theme', value), theme);
  // The gallery is the card wall; a component page is its own address.
  await page.goto(`${server.url.origin}${route}${skin ? `?skin=${skin}` : ''}`);
  // Scoped to the page under test: the shell also has controls, and a hidden
  // first match would wait forever.
  if (route === '/components') await page.locator('.gallery-card').first().waitFor();
  else await page.locator('.example-preview').first().waitFor();
  if (skin) await waitForSkinStylesheet(page, skin);
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
  await waitForStableLayout(page);
  await parkPointer(page);
  return { page, close: () => context.close() };
}

async function withHandbook(options: Handbook, capture: (page: Page) => Promise<void>) {
  const session = await openHandbook(options);
  try {
    await capture(session.page);
  } finally {
    await session.close();
  }
}

/**
 * `src/main.tsx` loads a skin with a dynamic `import()`, so `soft.css` arrives as a
 * second stylesheet after the app has mounted. A `<link>` whose `sheet` is set has
 * finished loading; the layout wait below then covers the recalc that follows.
 */
async function waitForSkinStylesheet(page: Page, skin: string) {
  await page.waitForFunction(
    (name) =>
      [...document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')].some(
        (link) => link.href.includes(`/assets/${name}-`) && link.sheet !== null,
      ),
    skin,
    { timeout: 10_000 },
  );
}

/**
 * Two identical measurements in a row mean nothing is still resizing: the skin
 * arrived, the fonts settled, and the Resizable demo finished measuring its panes.
 * This replaces `waitForTimeout`, which only guesses at that moment.
 */
async function waitForStableLayout(page: Page) {
  await page.waitForFunction(
    () => {
      const measure = () => {
        const doc = document.documentElement;
        const sections = [...document.querySelectorAll('main section')].map((section) =>
          Math.round(section.getBoundingClientRect().height),
        );
        return `${doc.scrollWidth}x${doc.scrollHeight}:${sections.join(',')}`;
      };
      const state = window as unknown as { __visualLayout?: string };
      const current = measure();
      const settled = state.__visualLayout === current;
      state.__visualLayout = current;
      return settled;
    },
    undefined,
    { polling: 100, timeout: 10_000 },
  );
}

/**
 * Every capture parks the pointer in the top-left corner of the padding, where no
 * `:hover` rule applies. Otherwise the trigger clicked to open an overlay keeps
 * the hover fill in the baseline, and whether that fill shows depends on where the
 * pointer happened to end up.
 */
async function parkPointer(page: Page) {
  await page.mouse.move(0, 0);
}

/** Opens an overlay through its trigger and waits until its own panel is painted. */
async function openOverlay(page: Page, trigger: Locator, panel: Locator) {
  await trigger.scrollIntoViewIfNeeded();
  if ((await trigger.getAttribute('aria-expanded')) !== 'true') await trigger.click();
  await panel.waitFor({ state: 'visible' });
  await waitForStableLayout(page);
  await parkPointer(page);
  // Moving the pointer must not have dismissed what we are about to capture.
  await expect(panel).toBeVisible();
}

// The gallery scrolls inside the shell. A capture taller than that pane can
// silently show the top of the page. Keep the table's code outside the shot.
const SCENES = [
  ['light, flat', { theme: 'light' }, 'light-flat'],
  ['dark, flat', { theme: 'dark' }, 'dark-flat'],
  ['light, soft skin', { theme: 'light', skin: 'soft' }, 'light-soft'],
  ['dark, soft skin', { theme: 'dark', skin: 'soft' }, 'dark-soft'],
] as const;

for (const [label, options, name] of SCENES) {
  // The wall is the index now, so it gets its own capture: the grid, the group
  // labels and the card pictures are what a reader sees first.
  test(`gallery, ${label}`, async () => {
    await withHandbook({ ...options, route: '/components' }, async (page) => {
      await parkPointer(page);
      await waitForStableLayout(page);
      await expect(page).toHaveScreenshot(`gallery-${name}.png`, shotOptions);
    });
  });

  test(`controls and table, ${label}`, async () => {
    await withHandbook({ ...options, route: '/components/buttons' }, async (page) => {
      const target = page.locator('#buttons .examples');
      const height = await target.evaluate((element) => Math.ceil(element.getBoundingClientRect().bottom));
      if (height > WIDE.height) await page.setViewportSize({ ...WIDE, height });
      await target.scrollIntoViewIfNeeded();
      await parkPointer(page);
      await waitForStableLayout(page);
      await expect(target).toBeInViewport({ ratio: 0.99 });
      await expect(target).toHaveScreenshot(`buttons-${name}.png`, shotOptions);
    });
    await withHandbook({ ...options, route: '/components/table' }, async (page) => {
      // The first example is the one the card wall photographs: six rows of
      // real data, which is what a density or cell-padding change moves.
      const target = page.locator('#table .example-preview').first();
      await target.scrollIntoViewIfNeeded();
      await parkPointer(page);
      await waitForStableLayout(page);
      await expect(target).toBeInViewport({ ratio: 0.99 });
      await expect(target.locator('thead')).toBeInViewport();
      await expect(target.locator('tbody tr').first()).toBeInViewport();
      await expect(target).toHaveScreenshot(`table-${name}.png`, shotOptions);
    });
  });
}

test('overlay open: menu (light)', async () => {
  await withHandbook({ theme: 'light', route: '/components/menu' }, async (page) => {
    // The files example opens with the page, because it is also the card
    // photo; there is no trigger to press.
    const panel = page.locator('[data-slot="menu-content"]').first();
    await panel.waitFor({ state: 'visible' });
    await parkPointer(page);
    await waitForStableLayout(page);
    await expect(panel).toBeVisible();
    await expect(page).toHaveScreenshot('overlay-menu-light.png', shotOptions);
  });
});

test('overlay open: select panel (light)', async () => {
  await withHandbook({ theme: 'light', route: '/components/select' }, async (page) => {
    await openOverlay(
      page,
      page.locator('[data-slot="select-trigger"]').first(),
      page.locator('[data-slot="select-content"]').first(),
    );
    await expect(page).toHaveScreenshot('overlay-select-light.png', shotOptions);
  });
});

test('overlay open: dialog with backdrop (light)', async () => {
  await withHandbook({ theme: 'light', route: '/components/dialog' }, async (page) => {
    await openOverlay(
      page,
      page.locator('[data-slot="dialog-trigger"]').first(),
      page.locator('[data-slot="dialog-content"]').first(),
    );
    await expect(page).toHaveScreenshot('overlay-dialog-light.png', shotOptions);
  });
});

test('overlay open: toolbar filter popover (light)', async () => {
  await withHandbook({ theme: 'light', route: '/components/toolbar' }, async (page) => {
    await openOverlay(
      page,
      page.locator('[data-slot="popover-trigger"]').first(),
      page.locator('[data-slot="popover-content"]').first(),
    );
    await expect(page).toHaveScreenshot('overlay-toolbar-filter-light.png', shotOptions);
  });
});

test('narrow viewport: the toolbar wraps and nothing pushes the page wider', async () => {
  await withHandbook({ theme: 'light', viewport: NARROW, route: '/components/toolbar' }, async (page) => {
    // The capture gets wider if anything pushes past the viewport, but it does not
    // say which element did it; this says it in one line. `<=` because a classic
    // vertical scrollbar costs a few pixels on Linux and none on macOS.
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth).toBeLessThanOrEqual(NARROW.width);
    const toolbar = page.locator('#toolbar');
    await toolbar.scrollIntoViewIfNeeded();
    await parkPointer(page);
    await waitForStableLayout(page);
    await expect(toolbar).toHaveScreenshot('toolbar-narrow-light-flat.png', shotOptions);
  });
});
