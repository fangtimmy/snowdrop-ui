import { Suspense, lazy, useLayoutEffect, useRef, useState, type ComponentType } from 'react';
import { useLocation } from 'react-router-dom';
import { CodeIcon, Eye, Maximize, Minimize, RotateCcw, Sliders } from 'kubai-icons-react/line';
import BlockSource from './BlockSource';
import { Button } from '@ui-sdk/react/button';
import { Code as SourceCode } from './Code';
import { useSkin } from './skin';
import { ExampleOptions, withDefaults, type Control, type Options } from './ExampleOptions';
import './examples.css';

/**
 * One example, one file.
 *
 * An example lives in `src/examples/<section>/<slug>.tsx`: imports, data and
 * markup, nothing else, so the same text runs on the page and can be pasted into
 * a project. The code view is that file read with `?example-code`,
 * minus the `meta` object that only labels it — the old version kept a
 * hand-written string beside the demo and the two drifted apart.
 *
 * A section renders its examples in `meta.order`. The example with order 1 is what the
 * card wall photographs, so a thumbnail is a real rendering of this same file.
 */
export interface ExampleMeta {
  /** Position inside the section; 1 is the state the card wall shows. */
  order: number;
  label: string;
  note: string;
  controls: Control[];
}

export interface ExampleEntry {
  section: string;
  slug: string;
  meta: ExampleMeta;
  Preview: ComponentType<Options>;
  /** The example's own source, imports included, fetched when first opened. */
  Code: ComponentType<{ options: Options }>;
}

const metas = import.meta.glob<ExampleMeta>(['../examples/*/*.tsx', '!../examples/*/_*.tsx'], { query: '?example', import: 'default', eager: true });
const loaders = import.meta.glob<{ default: ComponentType<Options> }>(['../examples/*/*.tsx', '!../examples/*/_*.tsx']);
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
      return { default: ({ options }: { options: Options }) => (
        <SourceCode code={withDefaults(code, meta.controls, options)} />
      ) };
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
    if (!panel || panel.matches('[role="tooltip"], [data-slot="toast-region"]')) return;
    frame.dataset.popup = '';
    observer.observe(panel);
  });
  return () => {
    cancelAnimationFrame(id);
    observer.disconnect();
  };
}

export function ExamplePreview({ entry, options = {}, inheritSkin }: { entry: ExampleEntry; options?: Options; inheritSkin?: boolean }) {
  const skin = useSkin();
  const preview = inheritSkin ? undefined : skin.preview;
  const { Preview } = entry;
  return (
    <Suspense fallback={<div className="example-preview example-pending" aria-hidden="true" />}>
      <div className="example-preview" ref={reservePopupSpace} data-ui-theme={preview && ''} style={preview}>
        <Preview {...options} />
      </div>
    </Suspense>
  );
}

// A mounted preview is also the measuring box for the code view. Keeping it
// in flow preserves form values and lets container changes reflow both views.
function Example({ entry, primary, block, showSource }: {
  entry: ExampleEntry;
  primary: boolean;
  block?: string;
  showSource: boolean;
}) {
  const { section, slug, meta, Code } = entry;
  const id = 'example-' + section + '-' + slug;
  const [source, setSource] = useState(showSource);
  const [expanded, setExpanded] = useState(false);
  const [options, setOptions] = useState<Options>({});
  const [customize, setCustomize] = useState<boolean | null>(null);
  const [wide, setWide] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const adjustable = meta.controls.length > 0;
  const editing = adjustable && (customize ?? (primary && wide));
  const changed = meta.controls.some(({ name, initial }) => (options[name] ?? initial) !== initial);

  useLayoutEffect(() => {
    const node = container.current;
    if (!node || !primary || !adjustable) return;
    const measure = () => setWide(node.clientWidth >= (block ? 820 : 640));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [primary, adjustable, block]);

  function switchView(code: boolean) {
    if (code === source) return;
    setSource(code);
    setExpanded(false);
  }

  return (
    <figure className="example" id={id} data-usage={primary || undefined} aria-labelledby={id + '-title'}>
      <header className="example-head">
        <h2 className="example-label" id={id + '-title'}>{primary ? '用法' : meta.label}</h2>
        <p className="example-note">{meta.note}</p>
      </header>
      <div className="example-frame demo-frame" ref={container} data-expanded={expanded || undefined}>
        <div className="example-bar">
          <div className="example-views" role="group" aria-label="示例视图">
            <Button data-size="sm" data-variant="ghost" aria-pressed={!source}
              onClick={() => switchView(false)}>
              <Eye trigger="auto" />预览
            </Button>
            <Button data-size="sm" data-variant="ghost" aria-pressed={source}
              id={block && primary ? 'block-source' : undefined} onClick={() => switchView(true)}>
              <CodeIcon trigger="auto" />代码
            </Button>
          </div>
          {source ? (
            <Button className="example-expand" data-size="sm" data-variant="ghost" aria-expanded={expanded}
              aria-controls={id + '-code'} onClick={() => setExpanded(!expanded)}>
              {expanded ? <Minimize trigger="auto" /> : <Maximize trigger="auto" />}
              {expanded ? '收起' : '展开'}
            </Button>
          ) : adjustable && (
            <div className="example-actions">
              {(editing || changed) && (
                <Button data-size="sm" data-variant="ghost" aria-label="重置参数" title="重置参数"
                  disabled={!changed} onClick={() => setOptions({})}>
                  <RotateCcw trigger="auto" /><span>重置</span>
                </Button>
              )}
              <Button data-size="icon-sm" data-variant="ghost" aria-label="调节参数"
                title={editing ? '收起参数' : '调节参数'} aria-expanded={editing}
                aria-controls={editing ? id + '-options' : undefined} onClick={() => setCustomize(!editing)}>
                <Sliders trigger="auto" />
              </Button>
            </div>
          )}
        </div>
        <div className="example-body demo-canvas">
          <div className="example-live" inert={source} data-editing={editing || undefined}>
            <ExamplePreview entry={entry} options={options} />
            {editing && <ExampleOptions id={id + '-options'} controls={meta.controls} options={options} onChange={setOptions} />}
          </div>
          {source && (
            <div className="example-source" id={id + '-code'}>
              <Suspense fallback={<div className="example-code-pending" aria-label="载入代码" />}>
                {block ? <BlockSource id={block} /> : <Code options={options} />}
              </Suspense>
            </div>
          )}
        </div>
      </div>
    </figure>
  );
}

export default function Examples({ id, block }: { id: string; block?: string }) {
  const { hash } = useLocation();
  return (
    <div className="examples">
      {examplesOf(id).map((entry, index) => (
        <Example key={entry.slug} entry={entry} primary={index === 0} block={block}
          showSource={Boolean(block && index === 0 && hash === '#block-source')} />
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
  const examples = examplesOf(id);
  const first = examples.find(({ meta }) => meta.order === 1) ?? examples[0];
  if (!first) return <p className="shot-missing">No example yet.</p>;
  return (
    <div className="shot-plate" data-block={block ? 'true' : undefined}>
      <Suspense fallback={null}>
        <first.Preview />
      </Suspense>
    </div>
  );
}
