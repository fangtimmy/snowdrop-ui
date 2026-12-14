/**
 * Guards the documentation against drift. None of these tests need a browser: they
 * compare the generated reference with the stylesheets, check that every path,
 * package entry, token and pixel value the docs mention still exists.
 */
import { expect, test } from 'bun:test';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { buildReference } from '../scripts/docs';
import { inspectSection } from '../scripts/section-metadata';

const root = new URL('..', import.meta.url).pathname;
const read = (path: string) => readFileSync(join(root, path), 'utf8');
const packageJson = JSON.parse(read('package.json')) as {
  name: string;
  exports: Record<string, string | Record<string, string>>;
  dependencies?: Record<string, string>;
  devDependencies: Record<string, string>;
};
// The package name is read, not repeated: a rename must not leave the docs asserting the old one.
const packageName = packageJson.name;
const specifierPattern = new RegExp(`\`(${packageName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:\\/[^\`\\s]+)?)\``, 'g');

function markdownFiles() {
  const files = ['README.md', 'CHANGELOG.md', 'templates/README.md'];
  for (const folder of ['docs', 'docs/history']) {
    const directory = join(root, folder);
    if (!existsSync(directory)) continue;
    for (const name of readdirSync(directory)) {
      if (name.endsWith('.md')) files.push(join(folder, name));
    }
  }
  return files;
}

test('the published theme has no runtime dependency on the docs site', () => {
  for (const name of ['@pierre/highlights', '@pierre/words', 'kubai-icons-react', 'react-router-dom']) {
    expect(packageJson.dependencies?.[name]).toBeUndefined();
  }
});

test('the style reference matches the stylesheets', () => {
  expect(read('docs/reference.md')).toBe(buildReference());
});

test('every relative documentation link resolves', () => {
  const broken: string[] = [];
  for (const file of markdownFiles()) {
    const markdown = read(file);
    for (const match of markdown.matchAll(/\[[^\]]*\]\(([^)\s]+)\)/g)) {
      const target = match[1]!;
      if (/^(https?:|mailto:|#)/.test(target)) continue;
      const path = resolve(root, dirname(file), target.split('#')[0]!);
      if (!existsSync(path)) broken.push(`${file} → ${target}`);
    }
  }
  expect(broken).toEqual([]);
});

test('every documented package entry resolves through package.json exports', () => {
  const resolveExport = (specifier: string) => {
    const subpath = `.${specifier.slice(packageName.length)}` || '.';
    for (const [key, target] of Object.entries(packageJson.exports)) {
      const targetPath = typeof target === 'string' ? target : target.default;
      if (!targetPath) continue;
      if (key === subpath) return targetPath;
      const [prefix, suffix] = key.split('*');
      if (suffix === undefined || !subpath.startsWith(prefix!) || !subpath.endsWith(suffix)) continue;
      return targetPath.replace('*', subpath.slice(prefix!.length, subpath.length - suffix.length));
    }
    return undefined;
  };

  const missing: string[] = [];
  for (const file of markdownFiles()) {
    for (const match of read(file).matchAll(specifierPattern)) {
      const specifier = match[1]!;
      // A documented pattern has to be backed by a wildcard export, not by one file.
      if (specifier.includes('*')) {
        const folder = `.${specifier.slice(packageName.length, specifier.indexOf('*'))}`;
        const covered = Object.keys(packageJson.exports).some((key) => key.includes('*') && key.startsWith(folder));
        if (!covered) missing.push(`${file} → ${specifier}`);
        continue;
      }
      const target = resolveExport(specifier);
      if (!target || !existsSync(join(root, target))) missing.push(`${file} → ${specifier}`);
    }
  }
  expect(missing).toEqual([]);
});

test('the documented SDK version is the pinned one', () => {
  const version = packageJson.devDependencies['@ui-sdk/react'];
  expect(version).toBeString();
  expect(read('README.md')).toContain(version!);
});

test('every theme token mentioned in the docs exists', () => {
  const tokens = new Set(
    [...read('styles/tokens.css').matchAll(/^\s*(--[a-z0-9-]+)\s*:/gm)].map((match) => match[1]!),
  );
  // Only local theme tokens: SDK-written variables and private `--_*` names are not ours.
  const owned = /^--(color|shadow|radius|control|text|space|motion|z|font|opacity)-/;
  const unknown: string[] = [];
  for (const file of markdownFiles()) {
    for (const match of read(file).matchAll(/`(--[a-z0-9-]+)`/g)) {
      const name = match[1]!;
      if (!owned.test(name)) continue;
      if (!tokens.has(name)) unknown.push(`${relative(root, join(root, file))} → ${name}`);
    }
  }
  expect(unknown).toEqual([]);
});

test('every pixel value in the docs exists in the stylesheets', () => {
  const stylesheets: string[] = [];
  const walk = (directory: string) => {
    for (const name of readdirSync(directory)) {
      const path = join(directory, name);
      if (name.endsWith('.css')) stylesheets.push(readFileSync(path, 'utf8'));
      else if (!name.includes('.')) walk(path);
    }
  };
  walk(join(root, 'styles'));

  const values = new Set<number>();
  for (const css of stylesheets) {
    for (const match of css.matchAll(/(\d+(?:\.\d+)?)px/g)) values.add(Number(match[1]));
  }
  // A size may also arrive through a token: rem values resolve against the 16px root.
  for (const css of stylesheets) {
    for (const match of css.matchAll(/^\s*--[a-z0-9-]+\s*:\s*(\d+(?:\.\d+)?)rem\s*;/gm)) {
      values.add(Number(match[1]) * 16);
    }
  }

  // Values that are conditions or template geometry, not stylesheet sizes: the
  // handbook's narrow and desktop viewports (320 / 1200), the template preview
  // heights (620 / 720), and templates/templates.css rail width and breakpoint
  // (184 / 700), which does not ship and is not part of styles/.
  const whitelist = new Set([184, 320, 620, 700, 720, 1200]);

  const unknown: string[] = [];
  for (const file of ['README.md', 'docs/components.md', 'CONTRIBUTING.md']) {
    // Fenced examples carry sample data and element sizes, not design decisions.
    const markdown = read(file).replace(/```[\s\S]*?```/g, '');
    for (const match of markdown.matchAll(/(\d+(?:\.\d+)?)px/g)) {
      const value = Number(match[1]);
      if (values.has(value) || whitelist.has(value)) continue;
      unknown.push(`${file} → ${match[0]}`);
    }
  }
  expect([...new Set(unknown)]).toEqual([]);
});

test('every demonstrated SDK component has a props table', () => {
  const dir = join(root, 'src/generated/props');
  const files = readdirSync(dir).filter((name) => name.endsWith('.json'));
  expect(files.length).toBeGreaterThan(20);

  const sectionsDir = join(root, 'src/sections');
  const missing: string[] = [];
  const reachable = new Set<string>();
  for (const name of readdirSync(sectionsDir).filter((entry) => entry.endsWith('.tsx'))) {
    const path = join(sectionsDir, name);
    const { meta, sdk } = inspectSection(path, readFileSync(path, 'utf8'));
    if (!meta) continue;
    for (const { module, names } of sdk) {
      for (const name of names) reachable.add(module + '#' + name);
      const spec = JSON.parse(readFileSync(join(dir, module + '.json'), 'utf8'));
      for (const part of names) if (!spec[part]) missing.push(name + ': ' + part);
    }
  }
  expect(missing).toEqual([]);
  const generated = files.flatMap((file) => Object.keys(JSON.parse(readFileSync(join(dir, file), 'utf8')))
    .map((name) => file.slice(0, -5) + '#' + name));
  expect(generated.sort()).toEqual([...reachable].sort());
  expect(reachable.has('resizable#ResizablePanel')).toBe(true);

  const tabs = JSON.parse(read('src/generated/props/tabs.json'));
  expect(tabs.TabsTab.props).toContainEqual(expect.objectContaining({ name: 'value', optional: false }));
  const accordion = JSON.parse(read('src/generated/props/accordion.json'));
  expect(accordion.Accordion.props).toContainEqual(expect.objectContaining({ name: 'collapsible', type: 'boolean' }));
  const toggle = JSON.parse(read('src/generated/props/switch.json'));
  expect(toggle.SwitchThumb.native).toBe('span');
  expect(toggle.Switch.props).toContainEqual(expect.objectContaining({ name: 'checked' }));
  expect(toggle.Switch.props).not.toContainEqual(expect.objectContaining({ name: 'pressed' }));

  // A sample row, so the file is checked for content and not only for existing:
  // `Button.disabled` documents `false`, which is only right if the table is read
  // out of the declarations.
  const button = JSON.parse(readFileSync(join(dir, 'button.json'), 'utf8'));
  const disabled = button.Button.props.find((prop: { name: string }) => prop.name === 'disabled');
  expect(disabled.default).toBe('false');
  expect(disabled.summary.length).toBeGreaterThan(10);
});
