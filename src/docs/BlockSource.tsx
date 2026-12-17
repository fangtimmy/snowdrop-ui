import { lazy, type ComponentType } from 'react';
import { Code } from './Code';

/**
 * The source of a prebuilt block.
 *
 * A block section shows its variants as examples, but the file a reader copies
 * is `templates/blocks/<id>.tsx` — not the five-line example that renders it.
 * The section declares `block: '<id>'` and this component reads that one file
 * with `?raw`, so what is shown is the file that ships, byte for byte.
 */
const blocks = import.meta.glob<string>('../../templates/blocks/*.tsx', { query: '?raw', import: 'default' });

const sources = new Map<string, ComponentType>();
for (const [path, load] of Object.entries(blocks)) {
  const id = path.slice('../../templates/blocks/'.length, -'.tsx'.length);
  sources.set(id, lazy(async () => {
    const code = await load();
    return { default: () => <Code code={code} /> };
  }));
}

export default function BlockSource({ id }: { id: string }) {
  const Source = sources.get(id);
  if (!Source) return null;
  return (
    <>
      <span className="example-file">templates/blocks/{id}.tsx</span>
      {/* The component is cached in the module-level source registry. */}
      {/* oxlint-disable-next-line react/static-components */}
      <Source />
    </>
  );
}
