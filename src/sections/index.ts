import type { ComponentType } from 'react';

/**
 * The component registry, built from the folder rather than from a hand-written
 * list: every `src/sections/<id>.tsx` that exports `meta` and a default demo is a
 * page. Adding a component means adding one file — the sidebar, the routes, the
 * gallery and the prev/next footer all read this array.
 */
export type SectionMeta = {
  id: string;
  /** Sidebar grouping, e.g. 动作 / 输入 / 结构. */
  group: string;
  /** Position inside the whole gallery, so the gallery order is not alphabetical. */
  order: number;
  title: string;
  note: string;
};

type Module = { meta: SectionMeta; default: ComponentType };

const modules = import.meta.glob<Module>('./*.tsx', { eager: true });

export const SECTIONS: Array<SectionMeta & { Demo: ComponentType }> = Object.values(modules)
  // `parts.tsx` is the shared kit, not a section.
  .filter((module) => module.meta)
  .sort((a, b) => a.meta.order - b.meta.order)
  .map((module) => ({ ...module.meta, Demo: module.default }));

export const SECTION_GROUPS: Array<{ label: string; sections: typeof SECTIONS }> = [];
for (const section of SECTIONS) {
  const group = SECTION_GROUPS.find((item) => item.label === section.group);
  if (group) group.sections.push(section);
  else SECTION_GROUPS.push({ label: section.group, sections: [section] });
}

export function sectionById(id: string) {
  return SECTIONS.find((section) => section.id === id);
}

export function sectionSiblings(id: string) {
  const index = SECTIONS.findIndex((section) => section.id === id);
  if (index < 0) return {};
  return { previous: SECTIONS[index - 1], next: SECTIONS[index + 1] };
}
