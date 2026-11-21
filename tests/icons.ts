import assert from 'node:assert/strict';
import { join } from 'node:path';

const root = join(import.meta.dir, '..');
const read = (path: string) => Bun.file(join(root, path)).text();
const normalize = (body: string) => body.trim().replaceAll("'", '"').replace(/\s+/g, ' ').replace(/\s+\/>/g, '/>');
const geometry = (svg: string) => svg.match(/<svg\b[^>]*>([\s\S]*?)<\/svg>/)![1]!;
const official = async (name: string) => normalize(geometry(await read(`node_modules/lucide-static/icons/${name}.svg`)));

const handbook = await read('index.html');
const names = new Set<string>();
for (const [, name, body] of handbook.matchAll(/<symbol id="lucide-([\w-]+)"[^>]*>(.*?)<\/symbol>/g)) {
  assert.equal(normalize(body!), await official(name!), name!);
  assert(!names.has(name!), name!);
  names.add(name!);
}
assert(names.size > 0);
for (const [, name] of handbook.matchAll(/<use href="#lucide-([\w-]+)"/g)) assert(names.has(name!), name!);
const template = await read('templates/three-column/index.html');
for (const [svg, name] of template.matchAll(/<svg class="lucide lucide-([\w-]+)"[^>]*>.*?<\/svg>/g)) {
  assert.equal(normalize(geometry(svg)), await official(name!), name!);
}
assert.equal(normalize(geometry(await read('public/handbook-mark.svg'))), await official('layout-grid'));
const components = await read('styles/components.css');
const cssSvgs = [...components.matchAll(/data:image\/svg\+xml,([^"]+)/g)].map(([, data]) => normalize(geometry(decodeURIComponent(data!))));
assert.deepEqual(cssSvgs, await Promise.all(['chevron-down', 'check', 'minus'].map(official)));
console.log('Passed: vendored icons match Lucide geometry.');
