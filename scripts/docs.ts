/**
 * Generates docs/reference.md from the stylesheets.
 *
 * Everything that can be read off `styles/` is read off `styles/`: token names and
 * values, skins, public classes, `data-*` values and the `data-slot` parts we style.
 * `tests/docs.ts` regenerates this in memory and fails when the file is stale, so the
 * reference cannot drift away from the CSS.
 *
 * Run with `bun run docs`.
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const referencePath = join(root, 'docs/reference.md');

/** Drops comments so selectors and declarations are scanned without noise. */
const stripComments = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '');

/** Splits on top-level commas, so `rgb(0 0 0 / .5)` and `color-mix(...)` stay whole. */
function splitTopLevel(value: string) {
  const parts: string[] = [];
  let depth = 0;
  let current = '';
  for (const char of value) {
    if (char === '(') depth += 1;
    if (char === ')') depth -= 1;
    if (char === ',' && depth === 0) {
      parts.push(current.trim());
      current = '';
      continue;
    }
    current += char;
  }
  if (current.trim()) parts.push(current.trim());
  return parts;
}

const tidy = (value: string) => value.replace(/\s+/g, ' ').trim();

interface Token {
  name: string;
  light: string;
  dark: string | null;
}

function readTokens(css: string) {
  const tokens = new Map<string, Token>();
  for (const match of stripComments(css).matchAll(/^\s*(--[a-z0-9-]+)\s*:\s*([^;]+);/gim)) {
    const name = match[1]!;
    if (tokens.has(name)) continue;
    const value = tidy(match[2]!);
    const mode = value.match(/^light-dark\(([\s\S]*)\)$/)?.[1];
    const modes = mode === undefined ? [] : splitTopLevel(mode);
    if (modes.length === 2) {
      tokens.set(name, { name, light: modes[0]!, dark: modes[1]! });
      continue;
    }
    tokens.set(name, { name, light: value, dark: null });
  }
  return tokens;
}

/** Selector text is whatever precedes a `{`; declarations never are. */
const selectorsOf = (css: string) => [...stripComments(css).matchAll(/([^{}]+)\{/g)].map((match) => match[1]!);

interface StyleFile {
  path: string;
  css: string;
}

function styleFiles(directory: string): StyleFile[] {
  const folder = join(root, 'styles', directory);
  return readdirSync(folder)
    .filter((name) => name.endsWith('.css'))
    .sort()
    .map((name) => ({ path: `${directory}/${name}`, css: readFileSync(join(folder, name), 'utf8') }));
}

const skinFiles = () =>
  readdirSync(join(root, 'styles/skins'))
    .filter((name) => name.endsWith('.css'))
    .sort()
    .map((name) => ({ name, css: readFileSync(join(root, 'styles/skins', name), 'utf8') }));

/** `data-attribute` → first-seen values (null means "presence is enough"). */
function dataAttributes(files: StyleFile[]) {
  const attributes = new Map<string, { values: Set<string | null>; sources: Set<string> }>();
  for (const file of files) {
    for (const selector of selectorsOf(file.css)) {
      for (const match of selector.matchAll(/\[(data-[a-z-]+)(?:=['"]?([^'"\]]+)['"]?)?\]/gi)) {
        const name = match[1]!;
        const entry = attributes.get(name) ?? { values: new Set<string | null>(), sources: new Set<string>() };
        entry.values.add(match[2] ?? null);
        entry.sources.add(file.path);
        attributes.set(name, entry);
      }
    }
  }
  return attributes;
}

/** `data-slot` value → files that style it. */
function slotUsage(files: StyleFile[]) {
  const slots = new Map<string, Set<string>>();
  for (const file of files) {
    for (const selector of selectorsOf(file.css)) {
      for (const match of selector.matchAll(/\[data-slot=['"]?([a-z][a-z0-9-]*)['"]?\]/gi)) {
        const sources = slots.get(match[1]!) ?? new Set<string>();
        sources.add(file.path);
        slots.set(match[1]!, sources);
      }
    }
  }
  return slots;
}

function classes(files: StyleFile[]) {
  const found = new Map<string, Set<string>>();
  for (const file of files) {
    for (const selector of selectorsOf(file.css)) {
      for (const match of selector.matchAll(/\.([a-z][a-z0-9-]*)/gi)) {
        const source = found.get(match[1]!) ?? new Set<string>();
        source.add(file.path);
        found.set(match[1]!, source);
      }
    }
  }
  return found;
}

export function buildReference() {
  const tokens = readTokens(readFileSync(join(root, 'styles/tokens.css'), 'utf8'));
  const files = [...styleFiles('primitives'), ...styleFiles('components'), ...styleFiles('compositions')];
  const slots = slotUsage(files);
  const attributes = dataAttributes(files);
  const lines: string[] = [];

  lines.push(
    '# 样式参考',
    '',
    '> 这一页的每个值都从 `styles/` 直接读出，不是手写的：改 token 就改这里。',
    '',
    '## 皮肤',
    '',
    '默认外观没有单独的文件，它写在 `styles/tokens.css` 里：其他皮肤只覆盖其中一部分变量。导入顺序见[主题与皮肤](theming.md)。',
    '',
    '| 文件 | 覆盖的变量 |',
    '| --- | --- |',
  );
  for (const skin of skinFiles()) {
    const covered = [...readTokens(skin.css).keys()].map((name) => `\`${name}\``).join('、');
    lines.push(`| \`snowdrop-ui/skins/${skin.name}\` | ${covered} |`);
  }

  lines.push(
    '',
    '## Token',
    '',
    '浅色与深色同时给出的变量随系统配色切换；只有一列的变量与配色无关。',
    '',
    '| 变量 | 浅色或固定值 | 深色 |',
    '| --- | --- | --- |',
  );
  for (const token of tokens.values()) {
    lines.push(`| \`${token.name}\` | \`${token.light}\` | ${token.dark ? `\`${token.dark}\`` : '—'} |`);
  }

  lines.push(
    '',
    '## 公开类',
    '',
    '可以写在标记里的类名；组件其余内部类名不属于对外接口。',
    '',
    '| 类名 | 定义位置 |',
    '| --- | --- |',
  );
  for (const [name, sources] of classes(files)) {
    lines.push(`| \`.${name}\` | ${[...sources].map((path) => `\`${path}\``).join('、')} |`);
  }

  lines.push(
    '',
    '## data 属性',
    '',
    '除 `data-slot` 外，样式会读取的属性及其取值；`（存在即可）` 表示只看属性在不在。根元素使用 `data-ui` 和可选的 `data-theme`，局部主题使用 `data-ui-theme`。',
    '',
    '| 属性 | 取值 | 定义位置 |',
    '| --- | --- | --- |',
  );
  for (const [name, entry] of attributes) {
    const values = [...entry.values].map((value) => (value === null ? '（存在即可）' : `\`${value}\``)).join('、');
    lines.push(`| \`${name}\` | ${values} | ${[...entry.sources].map((path) => `\`${path}\``).join('、')} |`);
  }

  lines.push(
    '',
    '## 已样式化的 SDK 部件',
    '',
    '按 `data-slot` 列出当前有外观规则的 SDK 部件；没有列出的部件会保持 SDK 的原始 DOM，没有本主题的视觉。',
    '',
    '| `data-slot` | 定义位置 |',
    '| --- | --- |',
  );
  for (const [value, sources] of slots) {
    lines.push(`| \`${value}\` | ${[...sources].map((path) => `\`${path}\``).join('、')} |`);
  }

  return `${lines.join('\n')}\n`;
}

if (import.meta.main) {
  writeFileSync(referencePath, buildReference());
  console.log(`wrote ${referencePath.replace(root, '')}`);
}
