import { lazy } from 'react';
import { Link, useParams } from 'react-router-dom';
import { usePreviewSearch } from '../docs/theme';
import { SECTIONS, sectionById, type SectionEntry } from '../sections';
import type { Spec } from './PropsTables';

const tables = import.meta.glob<Spec>('../generated/props/*.json', { import: 'default' });

async function loadProps({ sdk }: SectionEntry) {
  const parts = await Promise.all(sdk.map(async ({ module, names }) => {
    const spec = await tables[`../generated/props/${module}.json`]!();
    return names.map((name) => [name, spec[name]!] as const);
  }));
  return Object.fromEntries(parts.flat());
}

// Fetch the page and the relevant SDK modules in one network round trip. The
// examples load per figure, so a component page does not wait on all of them.
const pages = new Map(SECTIONS.map((section) => [section.id, lazy(async () => {
  const [{ default: Page }, specs] = await Promise.all([
    import('./ComponentPage'), loadProps(section).catch(() => null),
  ]);
  return { default: () => <Page section={section} specs={specs} /> };
})]));

export function ComponentRoute({ block = false }: { block?: boolean }) {
  const { id = '' } = useParams();
  const search = usePreviewSearch();
  // A lookup in a lazy cache built once per section, not a component created
  // during this render: the map is created at module scope above.
  // oxlint-disable-next-line react/static-components
  const Page = !!sectionById(id)?.block === block ? pages.get(id) : undefined;
  // oxlint-disable-next-line react/static-components
  if (Page) return <Page />;
  return (
    <main className="page">
      <p className="docs-message">
        没有这个{block ? '预制块' : '组件'}。<Link to={{ pathname: block ? '/templates' : '/components', search }}>回到总览</Link>
      </p>
    </main>
  );
}
