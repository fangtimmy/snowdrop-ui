import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { appPath, PAGES, sectionPath } from '../src/docs/nav';
import { catalog } from '../templates/apps/catalog';
import { inspectSection } from './section-metadata';

// GitHub Pages serves directory indexes with a successful HTTP status. Keep the
// same JS and CSS URLs as the root build and use a real title for each deep link.
const entry = readFileSync('dist/index.html', 'utf8');
const paths = new Set<string>();
function emit(path: string, label: string) {
  if (!/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(path) || paths.has(path)) {
    throw new Error('Invalid or duplicate page path: ' + path);
  }
  paths.add(path);
  const directory = join('dist', path);
  mkdirSync(directory, { recursive: true });
  const title = Bun.escapeHTML(label) + ' · Snowdrop UI';
  writeFileSync(join(directory, 'index.html'), entry.replace(/<title>.*?<\/title>/, () => '<title>' + title + '</title>'));
}

for (const { path, label } of PAGES) emit(path, label);
for (const app of catalog) {
  emit(appPath(app.id), app.title);
  emit(appPath(app.id) + '/preview', app.title);
}
for (const name of readdirSync('src/sections').sort()) {
  if (!name.endsWith('.tsx')) continue;
  const path = join('src/sections', name);
  const { meta } = inspectSection(path, readFileSync(path, 'utf8'));
  if (meta) emit(sectionPath(String(meta.id), !!meta.block), String(meta.title));
}
writeFileSync('dist/404.html', entry);
console.log('Static handbook entries:', paths.size);
