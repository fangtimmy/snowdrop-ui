import { expect, test } from 'bun:test';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { SPECIMENS } from '../src/specimens/manifest';
import { sectionPaths, sectionSpec } from '../scripts/section-metadata';

/**
 * The catalogue contract.
 *
 * A specimen claims to show every value of every attribute its stylesheets style.
 * This test reads the CSS and compares, so a variant that ships without a cell —
 * or a cell that shows a value the CSS dropped — fails here instead of surviving
 * as a page nobody looked at closely.
 */
const root = join(import.meta.dir, '..');

function styledValues(css: string, attribute: string) {
  const values = new Set<string>();
  const pattern = new RegExp("data-" + attribute + "=['\"]?([a-z0-9-]+)", 'g');
  for (const match of css.matchAll(pattern)) values.add(match[1]!);
  return values;
}

test('every specimen belongs to a component page', () => {
  const ids = new Set(sectionPaths(join(root, 'src/sections')).map((path) => sectionSpec(path).meta.id));
  const orphans = SPECIMENS.map((specimen) => specimen.id).filter((id) => !ids.has(id));
  expect(orphans).toEqual([]);
  expect(new Set(SPECIMENS.map((specimen) => specimen.id)).size).toBe(SPECIMENS.length);
});

test('a specimen shows exactly the values its stylesheets style', () => {
  const mismatches: string[] = [];
  for (const specimen of SPECIMENS) {
    const css = specimen.css.map((path) => readFileSync(join(root, path), 'utf8')).join('\n');
    for (const attribute of ['variant', 'size', 'tone', 'shape'] as const) {
      const styled = styledValues(css, attribute);
      const covered = new Set(specimen.covers[attribute] ?? []);
      for (const value of styled) if (!covered.has(value)) mismatches.push(specimen.id + ': missing ' + attribute + '=' + value);
      for (const value of covered) if (!styled.has(value)) mismatches.push(specimen.id + ': stale ' + attribute + '=' + value);
    }
  }
  expect(mismatches).toEqual([]);
});

/**
 * The specimen is an inventory, not a home.
 *
 * A variant that only exists on a specimen page has no reader: nobody can see
 * what it is for, and it was added to mirror another library rather than to
 * answer a real screen. Every shipped variant or tone must appear in at least
 * one example or block, where a reader can copy it.
 */
function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { recursive: true })
    .map((entry) => join(dir, String(entry)))
    .filter((path) => /\.(tsx|css)$/.test(path) && statSync(path).isFile());
}

const usage = [...sourceFiles(join(root, 'src/examples')), ...sourceFiles(join(root, 'templates'))]
  .map((path) => readFileSync(path, 'utf8'))
  .join('\n');

test('every shipped variant or tone appears in an example or a block', () => {
  const orphans: string[] = [];
  for (const specimen of SPECIMENS) {
    for (const attribute of ['variant', 'tone'] as const) {
      for (const value of specimen.covers[attribute] ?? []) {
        const pattern = new RegExp('(data-|\\b)' + attribute + '=["\']' + value + '["\']');
        const used = pattern.test(usage);
        if (!used) orphans.push(specimen.id + ': ' + attribute + '=' + value + ' is only in the specimen');
      }
    }
  }
  expect(orphans).toEqual([]);
});
