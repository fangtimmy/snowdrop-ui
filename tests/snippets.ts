import { expect, test } from 'bun:test';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';

const sections = join(import.meta.dir, '../src/sections');

function readSnippets() {
  const snippets = new Map<string, string>();
  for (const name of readdirSync(sections).filter((name) => name.endsWith('.tsx'))) {
    const path = join(sections, name);
    const file = ts.createSourceFile(path, readFileSync(path, 'utf8'), ts.ScriptTarget.Latest);
    function visit(node: ts.Node) {
      if ((ts.isJsxSelfClosingElement(node) || ts.isJsxOpeningElement(node)) && node.tagName.getText(file) === 'Snippet') {
        const line = file.getLineAndCharacterOfPosition(node.getStart(file)).line + 1;
        const prop = node.attributes.properties.find(
          (part): part is ts.JsxAttribute => ts.isJsxAttribute(part) && part.name.getText(file) === 'code',
        );
        const value = prop?.initializer;
        const code = value && ts.isJsxExpression(value) ? value.expression : value;
        if (!code || !ts.isStringLiteralLike(code)) throw new Error(`${name}:${line}: expected a literal Snippet`);
        snippets.set(`${path}.${line}.tsx`, code.text);
      }
      ts.forEachChild(node, visit);
    }
    visit(file);
  }
  for (const name of ['README.md', 'docs/getting-started.md', 'docs/accessibility.md']) {
    const path = join(import.meta.dir, '..', name);
    const markdown = readFileSync(path, 'utf8');
    for (const match of markdown.matchAll(/^```tsx\n([\s\S]*?)^```/gm)) {
      snippets.set(`${path}.${match.index}.tsx`, match[1]!);
    }
  }
  return snippets;
}

test('copied examples compile as standalone TSX using only app dependencies', () => {
  const snippets = readSnippets();
  expect(snippets.size).toBeGreaterThanOrEqual(31);

  // Each copy is its own module, with no imports or globals supplied by the handbook.
  const options: ts.CompilerOptions = {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    jsx: ts.JsxEmit.ReactJSX,
    strict: true,
    noUncheckedIndexedAccess: true,
    noUnusedLocals: true,
    skipLibCheck: true,
    types: [],
  };
  const host = ts.createCompilerHost(options);
  const readFile = host.readFile;
  host.readFile = (path) => snippets.get(path) ?? readFile(path);
  const program = ts.createProgram([...snippets.keys()], options, host);
  expect(ts.formatDiagnostics(ts.getPreEmitDiagnostics(program), host)).toBe('');
  for (const [path, code] of snippets) {
    for (const { fileName } of ts.preProcessFile(code).importedFiles) {
      expect(fileName, path).toMatch(/^(?:react|@ui-sdk\/(?:react|core)(?:\/[^/]+)?|snowdrop-ui(?:\/[^/]+)?)$/);
    }
    expect(code, path).toMatch(/^export /m);
    expect(code, path).not.toMatch(/>\s*(?:…|\.\.\.)\s*</);
  }
});
