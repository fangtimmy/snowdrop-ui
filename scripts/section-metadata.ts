import { parseSync, type Plugin } from 'vite';

/** One parser for the browser registry, generated tables and coverage tests. */
export function inspectSection(path: string, code: string) {
  const { program, errors } = parseSync(path, code);
  if (errors.length) throw new Error(`${path}: ${errors[0]!.message}`);
  const sdk: Array<{ module: string; names: string[] }> = [];
  let meta: Record<string, string | number> | undefined;
  for (const node of program.body) {
    if (node.type === 'ImportDeclaration' && node.importKind !== 'type') {
      const module = node.source.value.match(/^@ui-sdk\/react\/([\w-]+)$/)?.[1];
      if (!module) continue;
      const names = node.specifiers.flatMap((spec) => {
        if (spec.type !== 'ImportSpecifier' || spec.importKind === 'type') return [];
        const name = spec.imported.type === 'Identifier' ? spec.imported.name : spec.imported.value;
        return /^[A-Z]/.test(name) ? [name] : [];
      });
      if (names.length) sdk.push({ module, names });
    }
    if (node.type !== 'ExportNamedDeclaration' || node.declaration?.type !== 'VariableDeclaration') continue;
    for (const { id, init } of node.declaration.declarations) {
      if (id.type === 'Identifier' && id.name === 'meta' && init?.type === 'ObjectExpression') {
        meta = {};
        for (const property of init.properties) {
          if (property.type !== 'Property' || property.computed || property.key.type !== 'Identifier' ||
              property.value.type !== 'Literal' || !['string', 'number'].includes(typeof property.value.value)) {
            throw new Error(`${path}: section metadata must use literal strings and numbers`);
          }
          meta[property.key.name] = property.value.value as string | number;
        }
        if (!meta.id || !meta.title) throw new Error(`${path}: missing section id or title`);
      }
    }
  }
  return { meta, sdk };
}

/** Keep navigation synchronous without shipping every demo and its TSX source. */
export function sectionMetadata(): Plugin {
  return {
    name: 'snowdrop-section-metadata',
    enforce: 'pre',
    transform(code, id) {
      if (!id.endsWith('.tsx?section')) return;
      const { meta, sdk } = inspectSection(id.split('?')[0]!, code);
      if (!meta) this.error('A demo needs an exported meta object literal.');
      return `export default ${JSON.stringify({ ...meta, sdk })};`;
    },
  };
}
