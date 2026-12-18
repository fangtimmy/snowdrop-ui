import { Fragment, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Dialog, DialogBackdrop, DialogContent, DialogDescription, DialogTitle,
} from '@ui-sdk/react/dialog';
import {
  Command, CommandEmpty, CommandGroup, CommandGroupLabel, CommandInput,
  CommandItem, CommandItemIcon, CommandList, CommandSeparator,
} from '@ui-sdk/react/command';
import { Search as SearchIcon } from 'kubai-icons-react/line';
import { PAGES } from './nav';
import { APPLICATIONS, BLOCKS, COMPONENTS, matchesSection, SECTIONS, type SectionEntry } from '../sections';
import { previewSearch } from './theme';
import { useModifier } from './Search';
import tokenNames from '../../docs/reference.md?tokens';

type Entry = { label: string; path: string; detail?: string; section?: SectionEntry };
const pages = PAGES.map(({ label, path }) => ({ label, path }));
const entryFor = (section: SectionEntry) => ({ label: section.title, path: section.path, section });
const sections = COMPONENTS.map(entryFor);
const blocks = BLOCKS.map(entryFor);
const apps = APPLICATIONS.map(app => ({ label: app.title, path: app.path }));

// A toolbar can use a Button, but a search for Button should go to its own page.
// Prefer the demo with the matching module name, then the most focused example.
const parts = new Map<string, Entry & { score: number }>();
for (const section of SECTIONS) {
  for (const { module, names } of section.sdk) {
    const score = section.id === module || section.id === `${module}s` ? 0 : section.sdk.length;
    for (const name of names) {
      if ((parts.get(name)?.score ?? Infinity) <= score) continue;
      parts.set(name, { label: name, path: `${section.path}#${name}`, detail: section.title, score });
    }
  }
}
const variables = tokenNames.map((label) => ({ label, path: '/reference#' + label, detail: 'Token' }));
const api = [...parts.values()];

function results(text: string) {
  const query = text.trim().toLowerCase();
  const groups: [string, Entry[]][] = [['页面', pages], ['组件', sections], ['应用模板', apps], ['预制块', blocks]];
  if (!query) return groups;
  groups.push(['API', api], ['Token', variables]);
  // A full name should open its table even when a route also matches “button”.
  const matches: typeof groups = [];
  for (const [label, entries] of groups) {
    const rows = entries.filter((entry) => entry.section ? matchesSection(entry.section, query) :
      entry.label.toLowerCase().includes(query) ||
      (!entry.detail && entry.path.includes(query)));
    if (!rows.length) continue;
    const exact = rows.findIndex((entry) => entry.label.toLowerCase() === query);
    if (exact < 0) matches.push([label, rows]);
    else {
      rows.unshift(...rows.splice(exact, 1));
      matches.unshift([label, rows]);
    }
  }
  return matches;
}

export default function SearchPalette({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const navigate = useNavigate();
  const modifier = useModifier();
  const host = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');

  // The palette owns a query that only exists while it is open, so closing it
  // is synchronising with an external system (the dialog's open state), not
  // derivable state: there is no event that closes the dialog.
  useEffect(() => {
    if (!open) {
      // oxlint-disable-next-line react/set-state-in-effect
      setQuery('');
      return;
    }
    const frame = requestAnimationFrame(() => host.current?.querySelector('input')?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(frame);
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogBackdrop />
      <DialogContent className="docs-search">
        <DialogTitle className="docs-search-title">搜索</DialogTitle>
        <DialogDescription className="docs-search-hint">按名称或地址搜索页面、部件和主题变量。</DialogDescription>
        <div
          className="docs-search-host"
          ref={host}
          onKeyDownCapture={(event) => {
            if (event.key !== 'Escape' || event.nativeEvent.isComposing) return;
            event.preventDefault();
            event.stopPropagation();
            onOpenChange(false);
          }}
        >
          <Command
            aria-label="搜索文档" query={query} onQueryChange={setQuery} filter={false}
            onAction={(value: string) => {
              const [pathname, hash] = value.split('#');
              navigate({ pathname, search: previewSearch(location.search), hash });
              onOpenChange(false);
            }}
          >
            <div className="docs-search-field">
              <SearchIcon size={16} trigger="auto" />
              <CommandInput aria-label="搜索页面和组件" placeholder="搜索页面、组件、API 或变量…" />
            </div>
            <CommandEmpty>没有匹配的页面、部件或变量。</CommandEmpty>
            <CommandList className="docs-search-list">
              {results(query).map(([label, items], index) => (
                <Fragment key={label}>
                  {index > 0 && <CommandSeparator />}
                  <CommandGroup>
                    <CommandGroupLabel>{label}</CommandGroupLabel>
                    {items.map((entry) => (
                      <CommandItem key={entry.path} value={entry.path} label={entry.label}>
                        <CommandItemIcon>
                          <span className="docs-search-dot" data-group={label} aria-hidden="true" />
                        </CommandItemIcon>
                        <span className="docs-search-name">{entry.label}</span>
                        {entry.path !== '/' && <span className="docs-search-path">{entry.detail ?? entry.path}</span>}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </Fragment>
              ))}
            </CommandList>
            <div className="docs-search-foot" aria-hidden="true">
              <span><kbd className="kbd">↑</kbd><kbd className="kbd">↓</kbd> 选择</span>
              <span><kbd className="kbd">↵</kbd> 打开</span>
              <span><kbd className="kbd">Esc</kbd> 关闭</span>
              <span className="grow" />
              <span><kbd className="kbd">{modifier}</kbd><kbd className="kbd">K</kbd></span>
            </div>
          </Command>
        </div>
      </DialogContent>
    </Dialog>
  );
}
