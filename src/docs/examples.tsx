import { Suspense, lazy, useState, type ComponentType } from 'react';
import { Button } from '@ui-sdk/react/button';
import { Snippet } from '../sections/parts';
import './examples.css';

/**
 * One example, one file.
 *
 * An example lives in `src/examples/<section>/<slug>.tsx`: imports, data and
 * markup, nothing else, so the same text runs on the page and can be pasted into
 * a project. The code under a figure is that file read with `?example-code`,
 * minus the `meta` object that only labels it — the old version kept a
 * hand-written string beside the demo and the two drifted apart.
 *
 * A section renders its examples in `meta.order`. The first one is also what the
 * card wall photographs, so a thumbnail is a real rendering of this same file.
 */
export interface ExampleMeta {
  /** Position inside the section; 1 is the state the card wall shows. */
  order: number;
  label: string;
  note: string;
}

export interface ExampleEntry {
  section: string;
  slug: string;
  meta: ExampleMeta;
  Preview: ComponentType;
  /** The example's own source, imports included, fetched when first opened. */
  Code: ComponentType;
}

const metas = import.meta.glob<ExampleMeta>(['../examples/*/*.tsx', '!../examples/*/_*.tsx'], { query: '?example', import: 'default', eager: true });
const loaders = import.meta.glob<{ default: ComponentType }>(['../examples/*/*.tsx', '!../examples/*/_*.tsx']);
const sources = import.meta.glob<string>(['../examples/*/*.tsx', '!../examples/*/_*.tsx'], { query: '?example-code', import: 'default' });

const bySection = new Map<string, ExampleEntry[]>();
for (const [path, meta] of Object.entries(metas)) {
  const match = /^\.\.\/examples\/([^/]+)\/([^/]+)\.tsx$/.exec(path);
  if (!match) continue;
  const [, section, slug] = match as unknown as [string, string, string];
  const list = bySection.get(section) ?? [];
  const source = sources[path]!;
  list.push({
    section,
    slug,
    meta,
    Preview: lazy(loaders[path]!),
    Code: lazy(async () => {
      const code = await source();
      return { default: () => <Snippet code={code} /> };
    }),
  });
  bySection.set(section, list);
}
for (const list of bySection.values()) list.sort((a, b) => a.meta.order - b.meta.order);

export function examplesOf(section: string): ExampleEntry[] {
  return bySection.get(section) ?? [];
}

// Only reserve space for popups already open when the lazy example mounts.
// Moving the trigger after a click breaks pointer placement and keyboard focus.
// Keep the last measurement through dismissal, so the next example stays put.
function reservePopupSpace(frame: HTMLDivElement) {
  const observer = new ResizeObserver(entries => {
    for (const entry of entries) {
      const height = entry.borderBoxSize[0]?.blockSize;
      if (height) frame.style.setProperty('--preview-popup', `${Math.ceil(height)}px`);
    }
  });
  const id = requestAnimationFrame(() => {
    const panel = frame.querySelector('[data-slot][popover]:popover-open');
    if (!panel || panel.matches('[role="tooltip"]')) return;
    frame.dataset.popup = '';
    observer.observe(panel);
  });
  return () => {
    cancelAnimationFrame(id);
    observer.disconnect();
  };
}

function Example({ entry, code, head }: { entry: ExampleEntry; code: boolean; head: boolean }) {
  const [open, setOpen] = useState(false);
  const { section, slug, meta, Preview, Code } = entry;
  const codeId = `example-code-${section}-${slug}`;
  return (
    <figure className="example" id={`example-${section}-${slug}`}>
      {head && (
        <header className="example-head">
          <div className="example-copy">
            <h3 className="example-label">{meta.label}</h3>
            <p className="example-note">{meta.note}</p>
          </div>
          {code && (
            <Button
              data-size="sm"
              data-variant="ghost"
              className="example-code-toggle"
              aria-expanded={open}
              aria-controls={codeId}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? '隐藏代码' : '代码'}
            </Button>
          )}
        </header>
      )}
      <Suspense fallback={<div className="example-preview example-pending" aria-hidden="true" />}>
        <div className="example-preview" ref={reservePopupSpace}>
          <Preview />
        </div>
      </Suspense>
      {code && open && (
        <div className="example-source" id={codeId}>
          {/* The picture above and this block are the same file: the demo is the
              file, so the caption names it and the copy button copies it. */}
          <p className="example-file">src/examples/{section}/{slug}.tsx</p>
          <Suspense fallback={<div className="example-code-pending" aria-hidden="true" />}>
            <Code />
          </Suspense>
        </div>
      )}
    </figure>
  );
}

/**
 * A section's examples. `code` adds the disclosure that shows each file;
 * `limit` keeps the gallery to one; `head` is off when the section already
 * printed the same title and note above the figures.
 */
export default function Examples({ id, code = false, limit, head = true }: {
  id: string;
  code?: boolean;
  limit?: number;
  head?: boolean;
}) {
  const list = limit ? examplesOf(id).slice(0, limit) : examplesOf(id);
  return (
    <div className="examples">
      {list.map((entry) => (
        <Example key={entry.slug} entry={entry} code={code} head={head} />
      ))}
    </div>
  );
}

/**
 * The first example alone on a plate, with no page around it: what
 * `scripts/shots.ts` photographs for the card wall. A block fills the plate at
 * its own scale, because a page skeleton shown at 1.5× would be a zoom, not a
 * window.
 */
export function ExamplePlate({ id, block = false }: { id: string; block?: boolean }) {
  const [first] = examplesOf(id);
  if (!first) return <p className="shot-missing">No example yet.</p>;
  return (
    <div className="shot-plate" data-block={block ? 'true' : undefined}>
      <Suspense fallback={null}>
        <first.Preview />
      </Suspense>
    </div>
  );
}
