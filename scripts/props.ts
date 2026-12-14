import { mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';
import { inspectSection } from './section-metadata';

// Ask TypeScript for the public call signature. This resolves re-exports,
// intersections, mapped types and generic SDK parts exactly as a TSX caller sees them.
const modules = new Map<string, Set<string>>();
for (const name of readdirSync('src/sections').sort()) {
  if (!name.endsWith('.tsx')) continue;
  const file = join('src/sections', name);
  const { meta, sdk } = inspectSection(file, readFileSync(file, 'utf8'));
  if (!meta) continue;
  for (const part of sdk) {
    const names = modules.get(part.module) ?? new Set<string>();
    for (const name of part.names) names.add(name);
    modules.set(part.module, names);
  }
}
const declarations = (name: string) => `node_modules/@ui-sdk/react/dist/${name}.d.ts`;
const program = ts.createProgram([...modules.keys()].sort().map(declarations), {
  target: ts.ScriptTarget.ESNext,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  types: ['react'],
  skipLibCheck: true,
  strict: true,
});
const checker = program.getTypeChecker();
const format = ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope;
const adapter = new Set(['className', 'style', 'render', 'children']);

function property(symbol: ts.Symbol, file: ts.SourceFile, options?: ts.Type) {
  // Native HTML attributes (and their React documentation) belong to the element.
  const declaration = symbol.declarations?.filter((node) => node.getSourceFile().fileName.includes('/@ui-sdk/')).at(-1);
  if (!declaration || symbol.name.startsWith('_')) return;
  const optional = !!(symbol.flags & ts.SymbolFlags.Optional);
  // Generic roots such as Accordion inline their entire props object in the
  // adapter. Only fall back to the same module's public Options for comments.
  const docs = symbol.getDocumentationComment(checker).length ? symbol : options?.getProperty(symbol.name) ?? symbol;
  const tags = docs.getJsDocTags(checker);
  const summary = ts.displayPartsToString(docs.getDocumentationComment(checker))
    .split(/\n\s*\n/)[0]!.replace(/\s+/g, ' ').trim();
  const defaultValue = tags.find((tag) => tag.name === 'defaultValue');
  if (optional && !summary && !defaultValue) return;
  const resolved = checker.getTypeOfSymbolAtLocation(symbol, file);
  let type = checker.typeToString(resolved, file, format);
  // An expanded controller can span several pages. Keep its named public type.
  if (type.length > 220) {
    const source = docs.valueDeclaration ?? declaration;
    if (ts.isPropertySignature(source) && source.type) type = source.type.getText();
  }
  if (optional) type = type.replace(/ \| undefined$/, '');
  return {
    name: symbol.name,
    type: type.replace(/import\("[^"]+"\)\./g, '').replace(/NoInfer<([\w.]+)>/g, '$1').replace(/\s+/g, ' '),
    optional,
    summary,
    default: defaultValue && ts.displayPartsToString(defaultValue.text),
    stability: tags.find((tag) => ['experimental', 'deprecated', 'stable'].includes(tag.name))?.name,
  };
}

/** Prefer the literal SDK tag. Ref types identify the native element of wrappers
 * like ButtonProps where an Omit already removed the tag parameter. */
function nativeElement(props: ts.Type, file: ts.SourceFile, parameter: ts.Symbol) {
  const node = parameter.valueDeclaration;
  if (node && ts.isParameter(node) && node.type) {
    const declaration = props.aliasSymbol?.declarations?.[0];
    const source = declaration && ts.isTypeAliasDeclaration(declaration) ? declaration.type : node.type;
    const literal = source.getText().match(/(?:PartProps|ComponentProps|Native)<"([a-z0-9]+)"/);
    if (literal) return literal[1];
  }
  const tag = props.aliasTypeArguments?.find((argument) => argument.isStringLiteral());
  if (tag?.isStringLiteral()) return tag.value;
  const ref = props.getProperty('ref');
  if (!ref) return;
  const element = checker.typeToString(checker.getTypeOfSymbolAtLocation(ref, file)).match(/Ref<HTML(\w+)Element>/)?.[1];
  if (!element) return;
  const tags: Record<string, string> = {
    Anchor: 'a', Paragraph: 'p', UList: 'ul', OList: 'ol', TableDataCell: 'td', TableRow: 'tr', TableHeaderCell: 'th',
  };
  if (['Heading', 'TableSection', 'Quote', 'Mod'].includes(element)) return;
  return tags[element] ?? element.toLowerCase();
}

function component(file: ts.SourceFile, name: string) {
  const module = checker.getSymbolAtLocation(file)!;
  const exports = checker.getExportsOfModule(module);
  const exported = exports.find((entry) => entry.name === name);
  const options = exports.find((entry) => entry.name === name + 'Options');
  const documented = options && checker.getDeclaredTypeOfSymbol(options);
  const signature = exported && checker.getTypeOfSymbolAtLocation(exported, file).getCallSignatures()[0];
  const parameter = signature?.parameters[0];
  if (!parameter) throw new Error(`Missing component signature for ${file.fileName}#${name}`);
  const type = checker.getTypeOfSymbolAtLocation(parameter, file);
  const props = type.getProperties().map((item) => property(item, file, documented)).filter((item) => item !== undefined);
  props.sort((a, b) => Number(adapter.has(a.name)) - Number(adapter.has(b.name)));
  return { native: nativeElement(type, file, parameter), props };
}

const directory = 'src/generated/props';
const output = new Map<string, string>();
let count = 0;
let fields = 0;
for (const [module, names] of modules) {
  const file = program.getSourceFile(declarations(module));
  if (!file) throw new Error(`Cannot find declarations for @ui-sdk/react/${module}`);
  const spec = Object.fromEntries([...names].sort().map((name) => {
    const data = component(file, name);
    fields += data.props.length;
    return [name, data];
  }));
  count += names.size;
  output.set(`${module}.json`, JSON.stringify(spec, null, 2) + '\n');
}

mkdirSync(directory, { recursive: true });
for (const name of readdirSync(directory)) {
  if (name.endsWith('.json') && !output.has(name)) unlinkSync(join(directory, name));
}
for (const [name, content] of output) writeFileSync(join(directory, name), content);
console.log(`${directory}: ${count} components, ${fields} props, ${output.size} files`);
