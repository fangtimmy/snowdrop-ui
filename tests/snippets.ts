import { expect, test } from 'bun:test';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';

/**
 * The handbook's code blocks are files now, so they compile because the app
 * compiles them. What still needs guarding is the promise the old version made
 * by hand: a block a reader copies must not depend on the handbook.
 */
const examples = join(import.meta.dir, '../src/examples');
// A block's example renders `templates/blocks/<id>.tsx` itself, because the block
// — not the example — is the file the reader copies.
const allowed = /^(react$|react\/|@ui-sdk\/react\/|kubai-icons-react\/line$|\.\.\/\.\.\/\.\.\/templates\/blocks\/)/;

function exampleFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return exampleFiles(path);
    return entry.name.endsWith('.tsx') ? [path] : [];
  });
}

test('every example stands alone: only app dependencies, no handbook imports', () => {
  const files = exampleFiles(examples);
  expect(files.length).toBeGreaterThanOrEqual(3);
  const strays: string[] = [];
  for (const path of files) {
    const code = readFileSync(path, 'utf8');
    for (const { fileName } of ts.preProcessFile(code).importedFiles) {
      if (!allowed.test(fileName)) strays.push(`${path.slice(examples.length + 1)} → ${fileName}`);
    }
  }
  expect(strays).toEqual([]);
});

test('every example labels itself for the page it appears on', () => {
  const missing: string[] = [];
  for (const path of exampleFiles(examples)) {
    const code = readFileSync(path, 'utf8');
    const meta = /export const meta = \{([\s\S]*?)\n\};/.exec(code)?.[1] ?? '';
    for (const key of ['order', 'label', 'note']) {
      if (!new RegExp(`^\\s*${key}:`, 'm').test(meta)) missing.push(`${path.slice(examples.length + 1)}: ${key}`);
    }
  }
  expect(missing).toEqual([]);
});

test('copied markdown examples compile as standalone TSX', () => {
  const snippets = new Map<string, string>();
  for (const name of ['README.md', 'docs/getting-started.md', 'docs/accessibility.md']) {
    const path = join(import.meta.dir, '..', name);
    const markdown = readFileSync(path, 'utf8');
    for (const match of markdown.matchAll(/^```tsx\n([\s\S]*?)^```/gm)) {
      snippets.set(`${path}.${match.index}.tsx`, match[1]!);
    }
  }
  expect(snippets.size).toBeGreaterThanOrEqual(2);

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
      if (!allowed.test(fileName)) throw new Error(`${path} imports ${fileName}, which the handbook does not promise`);
    }
  }
});
