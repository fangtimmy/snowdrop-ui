import { afterAll, beforeAll, expect, test } from 'bun:test';
import { chromium, firefox, webkit, type Browser, type Page } from 'playwright';

let browser: Browser;
let server: ReturnType<typeof Bun.serve>;

beforeAll(async () => {
  server = Bun.serve({
    port: 0,
    async fetch(request) {
      const file = Bun.file(`dist${new URL(request.url).pathname}`);
      return new Response(await file.exists() ? file : Bun.file('dist/index.html'));
    },
  });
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
      await page.goto(`http://localhost:${server.port}/${query}`);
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
      await page.goto(`http://localhost:${server.port}/skins?skin=${skin}&theme=dark`);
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
      await page.goto(`http://localhost:${server.port}/skins?skin=${skin}&theme=light`);
      const note = await page.locator('.skins-output-note').innerText();
      expect(note.includes('snowdrop-ui/skins/soft.css')).toBe(skin === 'soft');
      await page.getByRole('button', { name: '青瓷' }).click();
      await page.getByRole('radio', { name: '圆润' }).click();
      await page.getByRole('radio', { name: '紧凑' }).click();
      await page.getByRole('checkbox', { name: '给面板和浮层描边' }).press('Space');
      await page.getByRole('checkbox', { name: '保留日常浅阴影' }).press('Space');
      const code = page.locator('.skins-output .code-highlighted code');
      const css = await code.filter({ hasText: '--shadow-small: 0' }).innerText();
      expect(css).toContain('--radius-control: 10px;');
      expect(css).toContain('--control-md: 30px;');
      expect(css).toContain('--color-overlay-line: var(--color-line);');
      const light = await previewStyles(page);
      await page.getByRole('radio', { name: '深色' }).click();
      expect(await code.innerText()).toBe(css);
      const dark = await previewStyles(page);
      expect(dark.hover).not.toBe(light.hover);

      // Replay without the inline overrides or locally rebound accent roles.
      await page.locator('[data-skin-preview]').evaluate((el) => {
        el.removeAttribute('style');
        el.classList.remove('skins-preview');
      });
      await page.addStyleTag({ content: css });
      expect(await previewStyles(page)).toEqual(dark);
      await page.getByRole('radio', { name: '浅色' }).click();
      expect(await previewStyles(page)).toEqual(light);
    } finally {
      await page.close();
    }
  });
}

test('Skins sliders keep exact steps, keyboard focus and reset values on mobile', async () => {
  const page = await browser.newPage({ viewport: { width: 320, height: 800 }, reducedMotion: 'reduce' });
  try {
    await page.goto(`http://localhost:${server.port}/skins?theme=light`);
    const code = page.locator('.skins-output .code-highlighted code');
    const initial = await code.innerText();
    expect(initial).toContain('light-dark(oklch(0.55 0.185 262), oklch(0.74 0.14 262))');
    const hue = page.getByRole('slider', { name: '强调色色相' });
    const chroma = page.getByRole('slider', { name: '强调色色度' });
    expect(await chroma.inputValue()).toBe('0.185');
    await chroma.press('ArrowRight');
    expect(await chroma.inputValue()).toBe('0.19');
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
    await page.getByRole('radio', { name: '紧凑' }).press('Space');
    expect(await code.filter({ hasText: '--control-md: 30px' }).innerText()).toContain('0.26 360)');
    expect(await page.locator('.docs-scroll').evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
    await page.getByRole('button', { name: '恢复默认' }).press('Enter');
    expect(await code.filter({ hasText: '0.185 262' }).innerText()).toBe(initial);
    expect(await page.getByRole('textbox', { name: /项目名称/ }).evaluate((el) => getComputedStyle(el).height)).toBe('32px');
    expect(await chroma.inputValue()).toBe('0.185');
    expect(await hue.inputValue()).toBe('262');
  } finally {
    await page.close();
  }
});
