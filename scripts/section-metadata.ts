import { parseSync, type Plugin } from 'vite';

/** One parser for the browser registry, generated tables and coverage tests. */
export function inspectSection(path: string, code: string) {
  const { program, errors } = parseSync(path, code);
  if (errors.length) throw new Error(`${path}: ${errors[0]!.message}`);
  const sdk: Array<{ module: string; names: string[] }> = [];
  let meta: string | undefined;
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
        meta = code.slice(init.start, init.end);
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
      return `export default { ...${meta}, sdk: ${JSON.stringify(sdk)} };`;
    },
  };
}
