/**
 * Every comparison suite, gathered from this folder.
 *
 * One family per file keeps a suite next to the thing it compares: adding a
 * component adds a file, and two people adding two components never edit the
 * same lines. The run needs no registry — a file that exports a suite is a
 * suite.
 */
import { readdirSync } from 'node:fs';

const files = readdirSync(import.meta.dir)
  .filter((name) => name.endsWith('.mjs') && name !== 'index.mjs')
  .sort();

export const suites = {};
for (const file of files) {
  const module = await import(new URL(file, import.meta.url));
  const entries = Object.entries(module.default ?? {});
  if (entries.length === 0) throw new Error('Suite file exports nothing: ' + file);
  for (const [key, suite] of entries) {
    if (suites[key]) throw new Error('Two suites share the name ' + key + ' (' + file + ')');
    suites[key] = suite;
  }
}
