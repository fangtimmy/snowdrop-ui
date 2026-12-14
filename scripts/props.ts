import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';

/**
 * Reads component props out of the SDK's own type declarations.
 *
 * The alternative is a table someone retypes from the source, which goes stale on
 * the first rename. The declarations already carry the types and the JSDoc that
 * says what each prop does, so the table is a projection of them: same names, same
 * optionality, same default values, same words.
 *
 * Only the shapes the SDK actually uses are resolved — an object literal, an
 * intersection, `Omit`, a reference to another declared type, and the adapter's
 * `PartProps` / `Native` (which mean "a native element's props plus ours"). What
 * cannot be flattened is reported by name instead of guessed at.
 */

type Prop = {
  name: string;
  type: string;
  optional: boolean;
  summary: string;
  default?: string;
  stability?: string;
};

type ComponentSpec = {
  /** The element whose native props the component takes, when it takes any. */
  native?: string;
  props: Prop[];
  /** Types the table could not flatten: the page says so instead of pretending. */
  unresolved: string[];
};

type Context = {
  native?: string;
  unresolved: Set<string>;
  /** Type parameters of the declaration being read → the argument it was given. */
  substitutions: Record<string, string>;
};

const reactDist = 'node_modules/@ui-sdk/react/dist';
const coreDist = 'node_modules/@ui-sdk/core/dist';

const parsed = new Map<string, ts.SourceFile>();

function source(path: string) {
  const cached = parsed.get(path);
  if (cached) return cached;
  const file = ts.createSourceFile(path, readFileSync(path, 'utf8'), ts.ScriptTarget.Latest, true);
  parsed.set(path, file);
  return file;
}

function walk(dir: string, found: string[] = []) {
  let entries: string[];
  try {
    entries = readdirSync(dir);
  } catch {
    return found;
  }
  // Sorted, so two machines read the same order and produce the same file.
  for (const entry of entries.sort()) {
    const path = join(dir, entry);
    if (entry.endsWith('.d.ts')) found.push(path);
    else if (!entry.includes('.')) walk(path, found);
  }
  return found;
}

type Declaration = {
  node: ts.TypeAliasDeclaration | ts.InterfaceDeclaration;
  file: ts.SourceFile;
  path: string;
};

/**
 * Every type the declarations mention, by name.
 *
 * A name is not unique across the two packages — `ButtonProps` exists in the react
 * adapter and in core, and two files can both declare something called the same
 * thing. Keeping every declaration and choosing at lookup time is what makes the
 * output the same on two machines: the winner is decided by where the reference
 * was written, not by the order the filesystem listed the directory.
 */
const declarations = new Map<string, Declaration[]>();
for (const path of [...walk(reactDist), ...walk(coreDist)]) {
  const file = source(path);
  for (const statement of file.statements) {
    if (!ts.isTypeAliasDeclaration(statement) && !ts.isInterfaceDeclaration(statement)) continue;
    const name = statement.name.text;
    const list = declarations.get(name) ?? [];
    list.push({ node: statement, file, path });
    declarations.set(name, list);
  }
}

/** The declaration a reference most likely means: same file, then same module. */
function lookup(name: string, from: ts.SourceFile) {
  const list = declarations.get(name);
  if (!list) return undefined;
  const origin = from.fileName;
  return (
    list.find((entry) => entry.path === origin) ??
    list.find((entry) => entry.path.replace(/\.d\.ts$/, '') === origin.replace(/\.d\.ts$/, '')) ??
    list[0]
  );
}

/**
 * The first paragraph of a declaration's JSDoc, plus `@defaultValue` and stability.
 *
 * The tags live on the `JSDoc` node itself, not beside it: `getJSDocCommentsAndTags`
 * returns the doc object, and its `tags` are where `@defaultValue false` is written.
 */
function docOf(node: ts.Node) {
  let summary = '';
  let defaultValue: string | undefined;
  let stability: string | undefined;

  for (const doc of ts.getJSDocCommentsAndTags(node)) {
    const comment = (doc as { comment?: unknown }).comment;
    if (typeof comment === 'string' && !summary) {
      summary = comment.split(/\n\s*\n/)[0]!.replace(/\s+/g, ' ').trim();
    }
    const tags = (doc as { tags?: readonly ts.JSDocTag[] }).tags ?? [];
    for (const tag of tags) {
      const text = typeof tag.comment === 'string' ? tag.comment.trim() : '';
      if (tag.tagName.text === 'defaultValue') defaultValue = text;
      else if (tag.tagName.text === 'stable' || tag.tagName.text === 'experimental') stability = tag.tagName.text;
      else if (tag.tagName.text === 'deprecated') stability = 'deprecated';
    }
  }
  return { summary, defaultValue, stability };
}

/** Type text as it would be read aloud: no import paths, no ragged spacing. */
function tidy(text: string) {
  return text.replace(/import\("[^"]+"\)\./g, '').replace(/\s*\|\s*/g, ' | ').replace(/\s+/g, ' ').trim();
}

/**
 * Replaces a declaration's type parameters with what it was given, so a part reads
 * `(state: SwitchState) => string` rather than `(state: State) => string`.
 */
function substitute(text: string, substitutions: Record<string, string>) {
  let out = tidy(text);
  for (const [name, value] of Object.entries(substitutions)) {
    out = out.replace(new RegExp(`\\b${name}\\b`, 'g'), value);
  }
  return out;
}

function literalOf(node: ts.TypeNode | undefined, file: ts.SourceFile) {
  return node && ts.isLiteralTypeNode(node) ? node.literal.getText().replace(/['"]/g, '') : undefined;
}

/**
 * Flattens a type into props, or returns null when it cannot be read.
 *
 * `PartProps<"button", State>`, `Native<"input", State>` and `ButtonControlProps`
 * are the adapter's shapes for "a native element's props plus the four we
 * control"; each names its element in the first type argument.
 */
function resolve(
  node: ts.TypeNode,
  file: ts.SourceFile,
  context: Context,
  depth = 0,
  seen = new Set<string>(),
): Prop[] | null {
  if (depth > 5) return null;

  if (ts.isParenthesizedTypeNode(node)) return resolve(node.type, file, context, depth, seen);

  if (ts.isTypeLiteralNode(node)) return members(node.members, file, context, depth, seen);

  if (ts.isIntersectionTypeNode(node)) {
    // One unreadable member costs its own props, not the whole table: an
    // `Options<T>` next to a readable `PartProps` still leaves something to show.
    const out: Prop[] = [];
    for (const part of node.types) {
      const props = resolve(part, file, context, depth, seen);
      if (props) out.push(...props);
      else context.unresolved.add(tidy(part.getText()));
    }
    return out;
  }

  if (!ts.isTypeReferenceNode(node)) return null;

  const name = node.typeName.getText();
  const args = node.typeArguments ?? [];

  if (name === 'PartProps' || name === 'Native' || name === 'ButtonControlProps') {
    const tag = literalOf(args[0], file);
    if (tag) context.native = tag;
    const own = lookup(name, file);
    if (!own || !ts.isTypeAliasDeclaration(own.node)) return [];
    // The substitutions are scoped to this declaration: they are restored on the
    // way out, and the context is shared rather than copied so a nested `PartProps`
    // still reports its element tag to the caller.
    const saved = context.substitutions;
    const substitutions = { ...saved };
    (own.node.typeParameters ?? []).forEach((param, index) => {
      const argument = args[index];
      if (argument) substitutions[param.name.text] = substitute(argument.getText(), saved);
    });
    context.substitutions = substitutions;
    try {
      if (ts.isIntersectionTypeNode(own.node.type)) {
        const out: Prop[] = [];
        for (const part of own.node.type.types) {
          if (ts.isTypeLiteralNode(part)) out.push(...members(part.members, own.file, context, depth, seen));
        }
        return out;
      }
      // `ButtonControlProps<State>` is `Omit<PartProps<"button", State>, …>`: the
      // element tag lives one reference deeper, so the body has to be read.
      return resolve(own.node.type, own.file, context, depth + 1, seen);
    } finally {
      context.substitutions = saved;
    }
  }

  if (name === 'Omit' && args.length === 2) {
    const base = resolve(args[0]!, file, context, depth, seen);
    if (!base) return null;
    const excluded = new Set<string>();
    if (ts.isUnionTypeNode(args[1]!)) {
      for (const member of args[1]!.types) {
        const value = literalOf(member, file);
        if (value) excluded.add(value);
      }
    } else {
      const value = literalOf(args[1], file);
      if (value) excluded.add(value);
    }
    return base.filter((prop) => !excluded.has(prop.name));
  }

  if (name === 'React.ComponentProps' || name === 'ComponentProps') {
    const tag = literalOf(args[0], file);
    if (tag) context.native = tag;
    return [];
  }

  if (seen.has(name)) return null;
  const declared = lookup(name, file);
  if (!declared) {
    context.unresolved.add(name);
    return null;
  }

  const nextSeen = new Set(seen).add(name);
  const props = ts.isInterfaceDeclaration(declared.node)
    ? members(declared.node.members, declared.file, context, depth + 1, nextSeen)
    : resolve(declared.node.type, declared.file, context, depth + 1, nextSeen);
  if (!props) context.unresolved.add(name);
  return props;
}

function members(
  nodes: ts.NodeArray<ts.TypeElement>,
  file: ts.SourceFile,
  context: Context,
  depth: number,
  seen: Set<string>,
): Prop[] {
  const out: Prop[] = [];
  for (const member of nodes) {
    if (!ts.isPropertySignature(member) || !member.name) continue;
    const name = member.name.getText().replace(/^["']|["']$/g, '');
    if (name.startsWith('_')) continue;

    const doc = docOf(member);
    out.push({
      name,
      type: member.type ? substitute(member.type.getText(), context.substitutions) : 'unknown',
      optional: !!member.questionToken,
      summary: doc.summary,
      default: doc.defaultValue,
      stability: doc.stability,
    });
  }
  return out;
}

/** The first object type in a function signature's parameter list. */
function propsOfSignature(signature: ts.SignatureDeclaration, file: ts.SourceFile) {
  const parameter = signature.parameters[0];
  return parameter?.type && ts.isTypeReferenceNode(parameter.type) ? parameter.type : parameter?.type;
}

/**
 * The files that make up one module: `toast.d.ts` only re-exports the parts from
 * `toast-parts.d.ts`, so the declarations live one hop away.
 */
function moduleFiles(module: string, depth = 0): ts.SourceFile[] {
  const path = join(reactDist, `${module}.d.ts`);
  if (!existsSync(path)) return [];
  const file = source(path);
  const out = [file];
  if (depth > 1) return out;
  for (const statement of file.statements) {
    if (!ts.isExportDeclaration(statement) || !statement.moduleSpecifier) continue;
    const specifier = statement.moduleSpecifier.getText().replace(/['"]/g, '');
    if (!specifier.startsWith('./')) continue;
    const local = specifier.replace(/^\.\//, '').replace(/\.js$/, '');
    if (!existsSync(join(reactDist, `${local}.d.ts`))) continue;
    out.push(...moduleFiles(local, depth + 1));
  }
  return out;
}

function componentsIn(module: string): Record<string, ComponentSpec> {
  const sources = moduleFiles(module);
  if (sources.length === 0) return {};
  const file = sources[0]!;

  const exported = new Set<string>();
  for (const source of sources) {
    for (const statement of source.statements) {
      if (!ts.isExportDeclaration(statement)) continue;
      const clause = statement.exportClause;
      if (!clause || !ts.isNamedExports(clause)) continue;
      for (const element of clause.elements) exported.add(element.name.text);
    }
  }

  const out: Record<string, ComponentSpec> = {};

  const read = (name: string, annotation: ts.TypeNode | undefined, from: ts.SourceFile = file) => {
    if (!annotation) return;
    const context: Context = { unresolved: new Set(), substitutions: {} };
    const props = documentable(dedupe(resolve(annotation, from, context) ?? []));
    let kept = props;
    if (kept.length === 0) {
      const fallback = lookup(`${name}Options`, from);
      if (fallback) {
        kept = documentable(
          dedupe(
            ts.isInterfaceDeclaration(fallback.node)
              ? members(fallback.node.members, fallback.file, context, 0, new Set())
              : resolve(fallback.node.type, fallback.file, context) ?? [],
          ),
        );
      }
    }
    const deduped = kept;
    // A part exported as a constant carries its element in `PartComponent`; with
    // no readable props it still deserves a row saying which element it renders.
    if (deduped.length === 0 && !context.native) return;
    out[name] = { native: context.native, props: deduped, unresolved: [...context.unresolved] };
  };

  for (const statement of sources.flatMap((source) => source.statements)) {
    const owner = statement.getSourceFile();
    if (ts.isFunctionDeclaration(statement) && statement.name) {
      const name = statement.name.text;
      if (!exported.has(name) || !/^[A-Z]/.test(name)) continue;
      read(name, propsOfSignature(statement, owner), owner);
      continue;
    }
    if (ts.isVariableStatement(statement)) {
      for (const declaration of statement.declarationList.declarations) {
        if (!ts.isIdentifier(declaration.name)) continue;
        const name = declaration.name.text;
        if (!exported.has(name) || !/^[A-Z]/.test(name)) continue;
        const annotation = declaration.type;

        // `declare const Tabs: <A, B>(props: {...}) => JSX.Element`
        if (
          annotation &&
          ts.isFunctionTypeNode(annotation)
        ) {
          read(name, annotation.parameters[0]?.type, owner);
          continue;
        }

        // `declare const TabsList: PartComponent<Primitive, "list", "div">`
        if (annotation && ts.isTypeReferenceNode(annotation)) {
          const typeName = annotation.typeName.getText();
          if (typeName.endsWith('PartComponent') || typeName.endsWith('Part')) {
            const tag = literalOf(annotation.typeArguments?.[2], file);
            out[name] = { native: tag, props: [], unresolved: [] };
          }
        }
      }
    }
  }
  return out;
}

/**
 * What a props table shows: the props the SDK explains.
 *
 * A component also takes its element's attributes, and those arrive here without a
 * doc comment — 280 of them on a `div` root. They are one line in the page's
 * prose, not 280 rows, so the rule is "documented or not shown", and a component
 * with no documented props falls back to its core `Options` type.
 */
function documentable(props: Prop[]) {
  return props.filter((prop) => prop.summary.length > 0 || !!prop.default);
}

/** Later declarations win: a part's own prop is the one it uses. */
function dedupe(props: Prop[]) {
  const seen = new Map<string, Prop>();
  for (const prop of props) seen.set(prop.name, prop);
  return [...seen.values()];
}

/** Which SDK modules the demos import. A module without a demo is not documented. */
function importedModules() {
  const found = new Set<string>();
  const dir = 'src/sections';
  for (const entry of readdirSync(dir)) {
    if (!entry.endsWith('.tsx')) continue;
    const text = readFileSync(join(dir, entry), 'utf8');
    for (const match of text.matchAll(/from '@ui-sdk\/react\/([\w-]+)'/g)) found.add(match[1]!);
  }
  return [...found].sort();
}

const spec: Record<string, Record<string, ComponentSpec>> = {};
for (const module of importedModules()) {
  const components = componentsIn(module);
  if (Object.keys(components).length > 0) spec[module] = components;
}

mkdirSync(join('src', 'generated', 'props'), { recursive: true });
for (const [module, components] of Object.entries(spec)) {
  writeFileSync(join('src', 'generated', 'props', `${module}.json`), JSON.stringify(components, null, 2) + '\n');
}

const components = Object.values(spec).reduce((sum, module) => sum + Object.keys(module).length, 0);
const props = Object.values(spec).reduce(
  (sum, module) => sum + Object.values(module).reduce((inner, component) => inner + component.props.length, 0),
  0,
);
console.log(`src/generated/props: ${components} components, ${props} props, ${Object.keys(spec).length} files`);
