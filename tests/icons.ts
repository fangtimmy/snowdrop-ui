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
assert.equal(normalize(geometry(await read('public/handbook-mark.svg'))), await official('layout-grid'));
const withoutSprite = handbook.replace(/<svg class="sprite"[^>]*>[\s\S]*?<\/svg>/, '');
for (const [svg] of withoutSprite.matchAll(/<svg\b[^>]*>[\s\S]*?<\/svg>/g)) {
  assert.match(svg, /^<svg[^>]*><use href="#lucide-[\w-]+"\/><\/svg>$/);
}
console.log('Passed: handbook icons match Lucide geometry.');
