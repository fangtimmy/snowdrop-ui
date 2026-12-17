import { afterAll, beforeAll, expect } from 'bun:test';
import { chromium, firefox, webkit, type Browser, type Page } from 'playwright';
import { serveHandbook } from './handbook';
import { browserTest as workshopTest } from './browser-pool';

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

workshopTest('the document uses the saved theme before React mounts', async () => {
  const page = await browser.newPage({ colorScheme: 'light' });
  try {
    await page.addInitScript(() => localStorage.setItem('snowdrop-ui:theme', 'dark'));
    await page.route('**/*.js', (route) => route.abort());
    for (const query of ['', '?theme=light', '?theme=system']) {
      await page.goto(`${server.url.origin}/${query}`);
      expect(await page.locator('html').getAttribute('data-theme')).toBe('dark');
      expect(new URL(page.url()).search).toBe('');
      expect(await page.locator('#root').innerHTML()).toBe('');
    }
  } finally {
    await page.close();
  }
});

workshopTest('an unsupported or unavailable skin keeps the default workshop usable', async () => {
  const page = await browser.newPage();
  try {
    await page.addInitScript(() => localStorage.setItem('snowdrop-ui:theme', 'dark'));
    await page.route('**/soft-*.css', (route) => route.abort());
    for (const skin of ['soft', '__proto__']) {
      await page.goto(`${server.url.origin}/skins?skin=${skin}`);
      expect(await page.getByRole('combobox', { name: '皮肤预设' }).innerText()).toContain('Snowdrop');
      await page.getByRole('button', { name: '获取代码' }).click();
      expect(await page.locator('.skins-output-note').innerText()).not.toContain('soft.css');
      expect(await page.locator('html').getAttribute('data-theme')).toBe('dark');
    }
  } finally {
    await page.close();
  }
});

async function previewStyles(page: Page) {
  const preview = page.locator('[data-skin-preview]');
  const save = preview.locator('[data-widget="project"]').getByRole('button', { name: '保存', exact: true }).first();
  await page.mouse.move(0, 0);
  const controls = await preview.locator('[data-widget="project"], [data-widget="project"] [data-slot=input], [data-widget="project"] button').evaluateAll((elements) => elements.map((el) => {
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
  workshopTest(`Skins preview matches the exported :root CSS over ${skin} in both themes`, async () => {
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    try {
      await page.goto(`${server.url.origin}/skins?skin=${skin}`);
      await page.getByRole('button', { name: '获取代码' }).click();
      const note = await page.locator('.skins-output-note').innerText();
      expect(note.includes('snowdrop-ui/skins/soft.css')).toBe(skin === 'soft');
      await page.getByRole('button', { name: '关闭导出' }).click();
      await page.getByRole('button', { name: '青瓷' }).click();
      await page.getByRole('slider', { name: '通用圆角' }).fill('1.6');
      await page.getByRole('slider', { name: '间距密度' }).fill('0.75');
      await page.getByRole('button', { name: '高级设置' }).click();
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
      await page.getByRole('button', { name: '获取代码' }).click();
      await page.getByRole('checkbox', { name: '包含默认值' }).check();
      const code = page.locator('.skins-output .code-highlighted code');
      const css = await code.filter({ hasText: '--color-overlay-line: var(--color-line)' }).innerText();
      expect(css).toContain('--color-frame: var(--color-line);');
      expect(css).toContain('--shadow-small: 0');
      expect(css).toContain('--ui-roundness: 1.6;');
      expect(css).toContain('--ui-density: 0.75;');
      expect(css).toContain('--ui-scale: 1.1;');
      expect(css).toContain('--radius-button: var(--radius-control);');
      expect(css).toContain('--color-overlay-line: var(--color-line);');
      await page.getByRole('button', { name: '关闭导出' }).click();
      const light = await previewStyles(page);
      await page.getByRole('button', { name: /^配色/ }).click();
      await page.getByRole('menuitemradio', { name: '深色' }).click();
      await page.getByRole('button', { name: '获取代码' }).click();
      expect(await code.innerText()).toBe(css);
      await page.getByRole('button', { name: '关闭导出' }).click();
      const dark = await previewStyles(page);
      expect(dark.hover).not.toBe(light.hover);

      // Replay without the inline overrides or locally rebound accent roles.
      await page.locator('[data-skin-preview]').evaluate((el) => {
        el.removeAttribute('style');
        el.removeAttribute('data-ui-theme');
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

workshopTest('the selection preference travels from the workshop to the linked example and resets', async () => {
  const page = await browser.newPage();
  try {
    await page.goto(`${server.url.origin}/skins?compare=feedback`);
    await page.getByRole('button', { name: '高级设置' }).click();
    const selection = page.locator('[aria-label="选中行"]');
    await selection.getByRole('radio', { name: '主题色' }).click();
    await page.getByRole('button', { name: '获取代码' }).click();
    const code = page.locator('.skins-output code').filter({ hasText: '--color-table-selection' });
    expect(await code.innerText()).toContain('--color-table-selection: var(--color-selection);');
    await page.getByRole('button', { name: '关闭导出' }).click();
    await page.locator('.skin-comparisons').getByRole('link', { name: '表格' }).click();
    const preview = page.locator('#example-table-projects .example-preview:not(.example-pending)');
    expect(await preview.getAttribute('style')).toContain('--color-table-selection: var(--color-selection)');
    await page.getByRole('button', { name: '恢复默认皮肤' }).click();
    expect(await preview.getAttribute('data-ui-theme')).toBeNull();
    await page.locator('.compare-link').click();
    await page.getByRole('button', { name: '获取代码' }).click();
    expect(await code.innerText()).toContain('--color-table-selection: var(--color-current-neutral);');
  } finally {
    await page.close();
  }
});

workshopTest('density changes padding, not type; roundness leaves the choice mark alone', async () => {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  try {
    await page.goto(`${server.url.origin}/skins`);
    const panel = page.locator('[data-skin-preview]');
    const measure = () => panel.evaluate((root) => {
      const input = root.querySelector('[data-widget="project"] [data-slot="input"]')!;
      const check = root.querySelector('[data-widget="tasks"] [data-slot="checkbox"]')!;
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
    await page.getByRole('button', { name: '高级设置' }).click();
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

workshopTest('Skins sliders keep exact steps, keyboard focus and reset values on mobile', async () => {
  const page = await browser.newPage({ viewport: { width: 320, height: 800 }, reducedMotion: 'reduce' });
  try {
    await page.goto(`${server.url.origin}/skins`);
    const code = page.locator('.skins-output .code-highlighted code');
    const readCode = async () => {
      await page.getByRole('button', { name: '获取代码' }).click();
      const value = await code.innerText();
      await page.getByRole('button', { name: '关闭导出' }).click();
      return value;
    };
    const initial = await readCode();
    const project = page.locator('[data-widget="cover"]').getByRole('button', { name: '参加活动' }).first();
    const height = () => project.evaluate((el) => el.getBoundingClientRect().height);
    const initialHeight = await height();
    expect(initial).toContain('oklch(0.6204 0.195 254)');
    await page.getByRole('button', { name: '打开皮肤参数' }).click();
    const hue = page.getByRole('slider', { name: '强调色色相' });
    const chroma = page.getByRole('slider', { name: '强调色色度' });
    expect(await chroma.inputValue()).toBe('0.195');
    await hue.press('Tab');
    await chroma.press('ArrowRight');
    expect(await chroma.inputValue()).toBe('0.2');
    expect(await chroma.getAttribute('aria-valuetext')).toBe('0.200');
    expect(await chroma.evaluate((el) => el.matches(':focus-visible'))).toBe(true);
    await chroma.press('ArrowLeft');
    expect(await page.getByRole('button', { name: '雪蓝' }).getAttribute('aria-pressed')).toBe('true');
    await page.getByRole('button', { name: '青瓷' }).press('Enter');
    await chroma.press('End');
    const save = project;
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
    const changes = await readCode();
    expect(changes).toContain('--ui-density: 0.99');
    expect(changes).toContain('0.26 360)');
    expect(await page.locator('.workshop').evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
    await page.getByRole('button', { name: '恢复默认' }).press('Enter');
    expect(await readCode()).toBe(initial);
    expect(await height()).toBeCloseTo(initialHeight);
    expect(await chroma.inputValue()).toBe('0.195');
    expect(await hue.inputValue()).toBe('254');
  } finally {
    await page.close();
  }
});

workshopTest('business previews keep a dragged width across scenes and reset to the desktop preset', async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 850 }, reducedMotion: 'reduce' });
  try {
    await page.goto(server.url.origin + '/skins?scene=workspace');
    const handle = page.getByRole('separator', { name: '调整画布宽度' });
    const devices = page.getByRole('group', { name: '预览宽度' });
    const desktop = devices.getByRole('button', { name: '桌面' });
    const width = () => handle.getAttribute('aria-valuetext');
    await devices.getByRole('button', { name: '平板' }).click();
    expect(await width()).toBe('768 px');
    await devices.getByRole('button', { name: '手机' }).click();
    expect(await width()).toBe('390 px');
    const box = (await handle.boundingBox())!;
    const x = box.x + box.width / 2;
    const y = box.y + box.height / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + 60, y, { steps: 4 });
    await page.mouse.up();
    expect(await width()).toBe('510 px');
    expect(await devices.locator('[aria-pressed="true"]').count()).toBe(0);
    await page.getByRole('radio', { name: '看板', exact: true }).click();
    await page.waitForURL((url) => url.searchParams.get('scene') === 'board');
    expect(await width()).toBe('510 px');
    await handle.press('ArrowRight');
    expect(await width()).toBe('511 px');
    await handle.dblclick();
    expect(await desktop.getAttribute('aria-pressed')).toBe('true');
  } finally {
    await page.close();
  }
});

workshopTest('changing the skin preserves the wall and its inputs, including across a saved draft', async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 850 }, reducedMotion: 'reduce' });
  try {
    await page.goto(server.url.origin + '/skins');
    const task = page.locator('[data-widget="tasks"] .choice').filter({ hasText: '检查键盘交互' }).first();
    await task.click();
    const field = page.locator('[data-widget="project"] input').first();
    await field.fill('无障碍检查');
    const controls = page.locator('#skin-panel');
    const color = controls.getByRole('textbox', { name: '主题色 HEX 或 OKLCH' });
    for (const hex of ['#FFFFFF', '#FF0000']) {
      await color.fill(hex);
      await color.press('Enter');
      expect(await color.getAttribute('aria-invalid')).toBeNull();
      expect(await color.inputValue()).toBe(hex);
    }
    await controls.getByRole('button', { name: '丁香' }).click();
    const purple = controls.getByRole('button', { name: '丁香' });
    await page.getByRole('button', { name: '撤销', exact: true }).click();
    expect(await purple.getAttribute('aria-pressed')).toBe('false');
    await page.getByRole('button', { name: '重做', exact: true }).click();
    expect(await purple.getAttribute('aria-pressed')).toBe('true');
    await controls.getByRole('button', { name: '锁定主题色' }).click();
    await controls.getByRole('button', { name: '随机皮肤' }).click();
    expect(await purple.getAttribute('aria-pressed')).toBe('true');
    expect(await field.inputValue()).toBe('无障碍检查');
    expect(await task.getByRole('checkbox').isChecked()).toBe(true);
    await page.getByRole('button', { name: '换一批' }).click();
    await page.waitForURL((url) => url.searchParams.has('wall'));
    await page.reload();
    expect(await purple.getAttribute('aria-pressed')).toBe('true');
    await page.getByRole('button', { name: '恢复默认' }).click();
    expect(await purple.getAttribute('aria-pressed')).toBe('false');
  } finally {
    await page.close();
  }
});
