/**
 * Guards the documentation against drift. None of these tests need a browser: they
 * compare the generated reference with the stylesheets and check that every path,
 * package entry and token the docs mention still exists.
 */
import { expect, test } from 'bun:test';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { buildReference } from '../scripts/docs';

const root = new URL('..', import.meta.url).pathname;
const read = (path: string) => readFileSync(join(root, path), 'utf8');
const packageJson = JSON.parse(read('package.json')) as {
  name: string;
  exports: Record<string, string | Record<string, string>>;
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
