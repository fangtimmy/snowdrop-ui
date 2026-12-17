import { readdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { parseSync, type Plugin } from 'vite';

/**
 * A section is a declaration; its examples are files.
 *
 * `src/sections/<id>.tsx` holds only `meta` — the name, the family, the note and
 * the position in the gallery. Every example lives in
 * `src/examples/<id>/<slug>.tsx` and is a complete, copyable module: imports,
 * data and markup. The page renders that file and shows that same file's source,
 * so a demo cannot describe a component that no longer exists, and a snippet
 * cannot drift from the preview.
 *
 * One parser serves all four readers: the browser registry (`?section`), the
 * example list (`?example`), the shown source (`?example-code`), and the
 * node-side scripts that generate prop tables and coverage.
 */

export type Meta = Record<string, string | number>;
export interface SdkImport {
  module: string;
  names: string[];
}

export function inspectSection(path: string, code: string) {
  const { program, errors } = parseSync(path, code);
  if (errors.length) throw new Error(`${path}: ${errors[0]!.message}`);
  const sdk: SdkImport[] = [];
  let meta: Meta | undefined;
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
            throw new Error(`${path}: metadata must use literal strings and numbers`);
          }
          meta[property.key.name] = property.value.value as string | number;
        }
      }
    }
  }
  return { meta, sdk };
}

/** Every example file of a section, in `order` order. */
export function exampleFiles(sectionPath: string) {
  const directory = join(dirname(sectionPath), '..', 'examples', basename(sectionPath).replace(/\.tsx$/, ''));
  let names: string[];
  try {
    names = readdirSync(directory).filter((name) => name.endsWith('.tsx') && !name.startsWith('_'));
  } catch {
    // A section that has not been given examples yet is still a valid registry
    // entry: it just documents nothing until its files arrive.
    return [];
  }
  if (!names.length) return [];
  return names.map((name) => join(directory, name)).map((path) => {
    const { meta } = inspectSection(path, readFileSync(path, 'utf8'));
    const order = meta?.order;
    if (typeof order !== 'number' || typeof meta?.label !== 'string' || typeof meta.note !== 'string') {
      throw new Error(`${path}: an example needs literal order, label and note in meta`);
    }
    return { path, order };
  }).sort((a, b) => a.order - b.order);
}

/** Every section is a metadata file. */
export function sectionPaths(directory: string) {
  return readdirSync(directory)
    .filter((name) => name.endsWith('.tsx'))
    .sort()
    .map((name) => join(directory, name));
}

/**
 * A section's prop coverage is what its examples import: the page has no code of
 * its own any more, so the SDK parts it documents are the parts its examples use.
 */
export function sectionSpec(sectionPath: string) {
  const { meta } = inspectSection(sectionPath, readFileSync(sectionPath, 'utf8'));
  if (!meta?.id || !meta.title) throw new Error(`${sectionPath}: a section needs an exported meta object literal with id and title.`);
  const labels: string[] = [];
  const merged = new Map<string, Set<string>>();
  for (const file of exampleFiles(sectionPath)) {
    const example = inspectSection(file.path, readFileSync(file.path, 'utf8'));
    labels.push(String(example.meta!.label));
    for (const { module, names } of example.sdk) {
      const set = merged.get(module) ?? new Set<string>();
      for (const name of names) set.add(name);
      merged.set(module, set);
    }
  }
  return {
    meta,
    labels,
    sdk: [...merged].map(([module, names]) => ({ module, names: [...names] })),
  };
}

/** The source a reader copies: the example file without the labelling object. */
function withoutMeta(code: string, path: string) {
  const { program, errors } = parseSync(path, code);
  if (errors.length) throw new Error(`${path}: ${errors[0]!.message}`);
  const node = program.body.find((statement) => statement.type === 'ExportNamedDeclaration' &&
    statement.declaration?.type === 'VariableDeclaration' &&
    statement.declaration.declarations.some((part) => part.id.type === 'Identifier' && part.id.name === 'meta'));
  if (!node) return code.trim();
  const start = node.start;
  let end = node.end;
  while (code[end] === '\n' && code[end + 1] === '\n') end += 1;
  return (code.slice(0, start) + code.slice(end)).replace(/\n{3,}/g, '\n\n').trim();
}

// An example opts into controls with ordinary optional props. The literal
// defaults also locate the only edits needed in the copyable source. Measure
// them after removing meta so Chinese prose never shifts the offsets.
export function exampleControls(source: string, path: string) {
  const { program } = parseSync(path, source);
  const component = program.body.find((node) => node.type === 'ExportDefaultDeclaration')?.declaration;
  if (component?.type !== 'FunctionDeclaration') return [];
  const props = component.params[0];
  if (props?.type !== 'ObjectPattern') return [];
  const shape = props.typeAnnotation?.typeAnnotation;
  if (shape?.type !== 'TSTypeLiteral') return [];
  return props.properties.map((prop) => {
    if (prop.type !== 'Property' || prop.key.type !== 'Identifier' || prop.value.type !== 'AssignmentPattern') {
      throw new Error(path + ': adjustable props need literal defaults');
    }
    const name = prop.key.name;
    const initial = prop.value.right;
    const member = shape.members.find((item) => item.type === 'TSPropertySignature' &&
      item.key.type === 'Identifier' && item.key.name === name);
    const type = member?.type === 'TSPropertySignature' && member.optional ? member.typeAnnotation?.typeAnnotation : null;
    const values: (string | number | boolean)[] = [];
    if (type?.type === 'TSBooleanKeyword') values.push(false, true);
    if (type?.type === 'TSUnionType') {
      for (const option of type.types) {
        if (option.type !== 'TSLiteralType' || option.literal.type !== 'Literal' ||
          (typeof option.literal.value !== 'string' && typeof option.literal.value !== 'number')) {
          throw new Error(path + ': use string or number literals for ' + name);
        }
        values.push(option.literal.value);
      }
    }
    if (initial.type !== 'Literal' || !values.some((value) => value === initial.value)) {
      throw new Error(path + ': invalid default for ' + name);
    }
    return { name, values, initial: initial.value, start: initial.start, end: initial.end };
  });
}

/** Keep navigation synchronous without shipping every example and its source. */
export function sectionMetadata(): Plugin {
  return {
    name: 'snowdrop-section-metadata',
    enforce: 'pre',
    transform(code, id) {
      const [path, query] = id.split('?') as [string, string | undefined];
      if (query === 'example-code') return `export default ${JSON.stringify(withoutMeta(code, path))};`;
      if (query === 'example') {
        const { meta } = inspectSection(path, code);
        if (typeof meta?.order !== 'number' || typeof meta.label !== 'string' || typeof meta.note !== 'string') {
          this.error(`${basename(path)} needs literal order, label and note in meta.`);
        }
        const controls = exampleControls(withoutMeta(code, path), path);
        return `export default ${JSON.stringify({ ...meta, controls })};`;
      }
      if (query !== 'section') return;
      const { meta, sdk, labels } = sectionSpec(path);
      return `export default ${JSON.stringify({ ...meta, sdk, labels })};`;
    },
  };
}
