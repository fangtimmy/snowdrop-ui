/**
 * The component registry, built from the folder rather than from a hand-written
 * list: every `src/sections/<id>.tsx` that exports `meta` is a page. Adding a
 * component means adding that one file plus its examples — the sidebar, the
 * routes, the gallery and the prev/next footer all read this array.
 */
import { catalog } from '../../templates/apps/catalog';
import { appPath, sectionPath } from '../docs/nav';

export type SectionMeta = {
  id: string;
  /** Sidebar grouping, e.g. 动作 / 输入 / 结构. */
  group: string;
  /** Position inside the whole gallery, so the gallery order is not alphabetical. */
  order: number;
  title: string;
  note: string;
  keywords?: string;
  /** Short mark on the card wall, e.g. `块` for a prebuilt block. Absent means a plain component. */
  badge?: string;
  /** A prebuilt block's file name: its source is `templates/blocks/<block>.tsx`. */
  block?: string;
};

type Metadata = SectionMeta & { labels: string[]; sdk: Array<{ module: string; names: string[] }> };

// The Vite plugin extracts the small, static portion of each section at build time.
const metadata = import.meta.glob<Metadata>('./*.tsx', {
  query: '?section', import: 'default', eager: true,
});

export const SECTIONS = Object.entries(metadata)
  .map(([path, meta]) => ({
    ...meta,
    path: sectionPath(meta.id, !!meta.block),
    dir: `src/examples/${path.slice(2, -4)}`,
  }))
  .sort((a, b) => a.order - b.order);

export type SectionEntry = (typeof SECTIONS)[number];

export const APPLICATIONS = catalog.map(app => ({ ...app, path: appPath(app.id) }));
export const BLOCKS = SECTIONS.filter(section => section.block);
export const COMPONENTS = SECTIONS.filter(section => !section.block);
export const TEMPLATE_GROUPS = [
  { label: '应用模板', sections: APPLICATIONS },
  { label: '预制块', sections: BLOCKS },
];

export const SECTION_GROUPS: Array<{ label: string; sections: typeof SECTIONS }> = [];
for (const section of COMPONENTS) {
  const group = SECTION_GROUPS.find((item) => item.label === section.group);
  if (group) group.sections.push(section);
  else SECTION_GROUPS.push({ label: section.group, sections: [section] });
}

export function matchesSection(section: SectionEntry, query: string) {
  const terms = [section.title, section.group, section.id, section.keywords, section.badge, section.note,
    ...section.labels, ...section.sdk.map(({ module }) => module)];
  return terms.join(' ').toLowerCase().includes(query.trim().toLowerCase());
}

export function sectionById(id: string) {
  return SECTIONS.find((section) => section.id === id);
}

export function pageNeighbors(page: { path: string; title: string }) {
  const pages = page.path.startsWith('/templates/') ? [...APPLICATIONS, ...BLOCKS] : COMPONENTS;
  const index = pages.findIndex(item => item.path === page.path);
  const link = (item: typeof page | undefined) => item && { path: item.path, label: item.title };
  return { previous: link(pages[index - 1]), next: link(pages[index + 1]) };
}
