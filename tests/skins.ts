import { afterAll, beforeAll, expect, test } from 'bun:test';
import { chromium, firefox, webkit, type Browser, type Page } from 'playwright';
import { serveHandbook } from './handbook';

let browser: Browser;
let server: ReturnType<typeof serveHandbook>;

beforeAll(async () => {
  server = serveHandbook();
  const name = process.env.BROWSER ?? 'chromium';
  const engine = [chromium, firefox, webkit].find((item) => item.name() === name);
  if (!engine) throw new Error(`Unknown BROWSER: ${name}`);
  browser = await engine.launch({ executablePath: engine === chromium ? process.env.CHROMIUM_PATH : undefined });
});

afterAll(async () => {
  await browser?.close();
  server?.stop(true);
});

test('the document uses the requested or saved theme before React mounts', async () => {
  const page = await browser.newPage({ colorScheme: 'light' });
  try {
    await page.addInitScript(() => localStorage.setItem('snowdrop-ui:theme', 'dark'));
    await page.route('**/*.js', (route) => route.abort());
    for (const [query, expected] of [['', 'dark'], ['?theme=light', 'light'], ['?theme=system', null]] as const) {
      await page.goto(`${server.url.origin}/${query}`);
      expect(await page.locator('html').getAttribute('data-theme')).toBe(expected);
      expect(await page.locator('#root').innerHTML()).toBe('');
    }
  } finally {
    await page.close();
  }
});

test('an unsupported or unavailable skin keeps the default workshop usable', async () => {
  const page = await browser.newPage();
  try {
    await page.route('**/soft-*.css', (route) => route.abort());
    for (const skin of ['soft', '__proto__']) {
      await page.goto(`${server.url.origin}/skins?skin=${skin}&theme=dark`);
      expect(await page.locator('.skins-preview-head .skin-hint').textContent()).toBe('基于默认皮肤');
      expect(await page.locator('.skins-output-note').innerText()).not.toContain('soft.css');
      expect(await page.locator('html').getAttribute('data-theme')).toBe('dark');
    }
  } finally {
    await page.close();
  }
});

async function previewStyles(page: Page) {
  const preview = page.locator('[data-skin-preview]');
  const save = preview.getByRole('button', { name: '保存' });
  await page.mouse.move(0, 0);
  const controls = await preview.locator('.skin-card, [data-slot=input], button').evaluateAll((elements) => elements.map((el) => {
    const { backgroundColor, color, borderColor, borderRadius, height, boxShadow } = getComputedStyle(el);
    return { backgroundColor, color, borderColor, borderRadius, height, boxShadow };
  }));
  await save.hover();
  const hover = await save.evaluate((el) => getComputedStyle(el).backgroundColor);
  const roles = await preview.evaluate((el) => {
    const probe = document.createElement('span');
    el.append(probe);
    const colors = ['accent-text', 'accent-active', 'accent-soft', 'accent-line', 'focus-line'].map((role) => {
      probe.style.color = `var(--color-${role})`;
      return getComputedStyle(probe).color;
    });
    probe.remove();
    return colors;
  });
  return { controls, hover, roles };
}

for (const skin of ['flat', 'soft']) {
  test(`Skins preview matches the exported :root CSS over ${skin} in both themes`, async () => {
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    try {
      await page.goto(`${server.url.origin}/skins?skin=${skin}&theme=light`);
      const note = await page.locator('.skins-output-note').innerText();
      expect(note.includes('snowdrop-ui/skins/soft.css')).toBe(skin === 'soft');
      await page.getByRole('button', { name: '青瓷' }).click();
      await page.getByRole('slider', { name: '通用圆角' }).fill('1.6');
      await page.getByRole('slider', { name: '间距密度' }).fill('0.75');
      await page.getByRole('slider', { name: '整体缩放' }).fill('1.1');
      await page.getByRole('radio', { name: '跟随圆角' }).click();
      const frame = page.getByRole('checkbox', { name: '面板描边' });
      const shadow = page.getByRole('checkbox', { name: '保留日常浅阴影' });
      expect(await frame.isChecked()).toBe(skin === 'soft');
      expect(await shadow.isChecked()).toBe(skin === 'soft');
      if (skin === 'flat') {
        await frame.press('Space');
        await shadow.press('Space');
      }
      await page.getByRole('checkbox', { name: '浮层描边' }).press('Space');
      const code = page.locator('.skins-output .code-highlighted code');
      const css = await code.filter({ hasText: '--color-overlay-line: var(--color-line)' }).innerText();
      expect(css).toContain('--color-frame: var(--color-line);');
      expect(css).toContain('--shadow-small: 0');
      expect(css).toContain('--ui-roundness: 1.6;');
      expect(css).toContain('--ui-density: 0.75;');
      expect(css).toContain('--ui-scale: 1.1;');
      expect(css).toContain('--radius-button: var(--radius-control);');
      expect(css).toContain('--color-overlay-line: var(--color-line);');
      const light = await previewStyles(page);
      await page.getByRole('button', { name: /^配色/ }).click();
      await page.getByRole('menuitemradio', { name: '深色' }).click();
      expect(await code.innerText()).toBe(css);
      const dark = await previewStyles(page);
      expect(dark.hover).not.toBe(light.hover);

      // Replay without the inline overrides or locally rebound accent roles.
      await page.locator('[data-skin-preview]').evaluate((el) => {
        el.removeAttribute('style');
        el.removeAttribute('data-ui-theme');
        el.classList.remove('skins-preview');
      });
      await page.addStyleTag({ content: css });
      expect(await previewStyles(page)).toEqual(dark);
      await page.getByRole('button', { name: /^配色/ }).click();
      await page.getByRole('menuitemradio', { name: '浅色' }).click();
      expect(await previewStyles(page)).toEqual(light);
    } finally {
      await page.close();
    }
  });
}

test('the selection preference travels from the workshop to the linked example and resets', async () => {
  const page = await browser.newPage();
  try {
    await page.goto(`${server.url.origin}/skins?compare=feedback`);
    const selection = page.locator('[aria-label="选中行"]');
    await selection.getByRole('radio', { name: '主题色' }).click();
    const code = page.locator('.skins-output code').filter({ hasText: '--color-table-selection' });
    expect(await code.innerText()).toContain('--color-table-selection: var(--color-selection);');
    await page.locator('.skin-comparisons').getByRole('link', { name: '表格' }).click();
    const preview = page.locator('#example-table-projects .example-preview:not(.example-pending)');
    expect(await preview.getAttribute('style')).toContain('--color-table-selection: var(--color-selection)');
    await page.getByRole('button', { name: '恢复默认皮肤' }).click();
    expect(await preview.getAttribute('data-ui-theme')).toBeNull();
    await page.locator('.compare-link').click();
    expect(await code.innerText()).toContain('--color-table-selection: var(--color-current-neutral);');
  } finally {
    await page.close();
  }
});

test('density changes padding, not type; roundness leaves the choice mark alone', async () => {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  try {
    await page.goto(`${server.url.origin}/skins`);
    const panel = page.locator('[data-skin-preview]');
    const measure = () => panel.evaluate((root) => {
      const input = root.querySelector('[data-slot="input"]')!;
      const check = root.querySelector('[data-slot="checkbox"]')!;
      return {
        height: input.getBoundingClientRect().height,
        font: parseFloat(getComputedStyle(input).fontSize),
        radius: parseFloat(getComputedStyle(check).borderRadius),
      };
    });
    await panel.waitFor();
    const normal = await measure();
    await page.getByRole('slider', { name: '间距密度' }).fill('0.75');
    await page.getByRole('slider', { name: '通用圆角' }).fill('0');
    const dense = await measure();
    expect(dense.height).toBeLessThan(normal.height);
    expect(dense.font).toBeCloseTo(normal.font);
    expect(dense.radius).toBeCloseTo(normal.radius);
    await page.getByRole('slider', { name: '整体缩放' }).fill('1.25');
    const larger = await measure();
    expect(larger.height).toBeCloseTo(dense.height * 1.25);
    expect(larger.font).toBeCloseTo(dense.font * 1.25);
    await page.getByRole('slider', { name: '复选框圆角' }).fill('2');
    expect((await measure()).radius).toBeCloseTo(2 * 1.25);
  } finally {
    await page.close();
  }
});

test('Skins sliders keep exact steps, keyboard focus and reset values on mobile', async () => {
  const page = await browser.newPage({ viewport: { width: 320, height: 800 }, reducedMotion: 'reduce' });
  try {
    await page.goto(`${server.url.origin}/skins?theme=light`);
    const code = page.locator('.skins-output .code-highlighted code');
    const initial = await code.innerText();
    const project = page.getByRole('textbox', { name: /项目名称/ });
    const height = () => project.evaluate((el) => el.getBoundingClientRect().height);
    const initialHeight = await height();
    expect(initial).toContain('oklch(0.6204 0.195 254)');
    const hue = page.getByRole('slider', { name: '强调色色相' });
    const chroma = page.getByRole('slider', { name: '强调色色度' });
    expect(await chroma.inputValue()).toBe('0.195');
    await chroma.press('ArrowRight');
    expect(await chroma.inputValue()).toBe('0.2');
    expect(await chroma.evaluate((el) => getComputedStyle(el).outlineStyle)).toBe('solid');
    await chroma.press('ArrowLeft');
    expect(await page.getByRole('button', { name: '雪蓝' }).getAttribute('aria-pressed')).toBe('true');
    await page.getByRole('button', { name: '青瓷' }).press('Enter');
    await chroma.press('End');
    const save = page.getByRole('button', { name: '保存', exact: true });
    const contrast = await save.evaluate((el) => {
      const ctx = document.createElement('canvas').getContext('2d')!;
      function luminance(color: string) {
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, 1, 1);
        const linear = Array.from(ctx.getImageData(0, 0, 1, 1).data, (byte) => {
          const c = byte / 255;
          return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * linear[0]! + 0.7152 * linear[1]! + 0.0722 * linear[2]!;
      }
      const { color, backgroundColor } = getComputedStyle(el);
      return (luminance(color) + 0.05) / (luminance(backgroundColor) + 0.05);
    });
    expect(contrast).toBeGreaterThanOrEqual(4.5);
    await hue.press('Home');
    expect(await hue.inputValue()).toBe('0');
    await hue.press('End');
    await page.getByRole('slider', { name: '间距密度' }).press('ArrowLeft');
    expect(await code.filter({ hasText: '--ui-density: 0.99' }).innerText()).toContain('0.26 360)');
    expect(await page.locator('.docs-scroll').evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
    await page.getByRole('button', { name: '恢复默认' }).press('Enter');
    expect(await code.filter({ hasText: '0.195 254' }).innerText()).toBe(initial);
    expect(await height()).toBeCloseTo(initialHeight);
    expect(await chroma.inputValue()).toBe('0.195');
    expect(await hue.inputValue()).toBe('254');
  } finally {
    await page.close();
  }
});
