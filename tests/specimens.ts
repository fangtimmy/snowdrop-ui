import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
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
