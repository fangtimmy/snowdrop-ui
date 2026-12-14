import { Fragment, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Dialog,
  DialogBackdrop,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@ui-sdk/react/dialog';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandList,
  CommandSeparator,
} from '@ui-sdk/react/command';
import { Search as SearchIcon } from 'kubai-icons-react/duotone';
import { PAGES } from './nav';
import { SECTION_GROUPS } from '../sections';
import { usePreviewSearch } from './theme';
import { useModifier } from './Search';

type Entry = { value: string; label: string; path: string; group: string };

/** The two rows that are about the system, not one control. Mirrors the sidebar. */
const BASICS = ['foundations', 'typography'];

/**
 * Everything the site can jump to, in the order the sidebar lists it.
 *
 * The search value is the label plus the address, so "buttons", "按钮" and
 * "components/buttons" all find the same page — the address is what someone types
 * when they already know where they want to go.
 */
function entries(): Entry[] {
  const pages = PAGES.map((item) => ({
    value: `${item.label} ${item.path}`,
    label: item.label,
    path: item.path,
    group: '页面',
  }));
  const components = SECTION_GROUPS.flatMap((group) =>
    group.sections.map((section) => ({
      value: `${section.title} ${section.id} /components/${section.id}`,
      label: section.title,
      path: `/components/${section.id}`,
      group: BASICS.includes(section.id) ? '基础' : '组件',
    })),
  );
  return [...pages, ...components];
}

/**
 * The palette: press ⌘K and type.
 *
 * It is our own Command inside our own Dialog — the two components the site
 * documents are the two a reader uses to find the documentation.
 */
export default function SearchPalette({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const navigate = useNavigate();
  const search = usePreviewSearch();
  const modifier = useModifier();
  const host = useRef<HTMLDivElement>(null);
  const all = useMemo(entries, []);

  // A palette you have to click into is a palette that opens with a step missing:
  // the caret goes in the field, the field is already the whole interaction.
  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => {
      host.current?.querySelector('input')?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [open]);
  const byValue = useMemo(() => new Map(all.map((entry) => [entry.value, entry])), [all]);

  const groups = useMemo(() => {
    const order = ['页面', '基础', '组件'];
    const buckets = new Map<string, Entry[]>();
    for (const entry of all) {
      const bucket = buckets.get(entry.group) ?? [];
      bucket.push(entry);
      buckets.set(entry.group, bucket);
    }
    return order
      .filter((name) => buckets.has(name))
      .map((name) => ({ name, items: buckets.get(name) ?? [] }));
  }, [all]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogBackdrop />
      <DialogContent className="docs-search">
        <DialogTitle className="docs-search-title">搜索</DialogTitle>
        <DialogDescription className="docs-search-hint">页面、组件和参考，按名字或地址。</DialogDescription>
        {/* Escape closes the palette even with a query in it: the first Escape
            belongs to the surface that is on top, not to the field inside it. */}
        <div
          className="docs-search-host"
          ref={host}
          onKeyDownCapture={(event) => {
            if (event.key !== 'Escape') return;
            event.preventDefault();
            event.stopPropagation();
            onOpenChange(false);
          }}
        >
        <Command
          aria-label="搜索文档"
          onAction={(value: string) => {
            const entry = byValue.get(value);
            if (!entry) return;
            navigate({ pathname: entry.path, search });
            onOpenChange(false);
          }}
        >
          <div className="docs-search-field">
            <SearchIcon size={16} aria-hidden="true" />
            <CommandInput aria-label="搜索页面和组件" placeholder="搜索页面和组件…" />
          </div>
          <CommandEmpty>没有匹配的页面。</CommandEmpty>
          <CommandList className="docs-search-list">
            {groups.map((group, index) => (
              <Fragment key={group.name}>
                {index > 0 && <CommandSeparator />}
                <CommandGroup>
                  <CommandGroupLabel>{group.name}</CommandGroupLabel>
                  {group.items.map((entry) => (
                    <CommandItem key={entry.value} value={entry.value}>
                      <CommandItemIcon>
                        <span className="docs-search-dot" data-group={entry.group} aria-hidden="true" />
                      </CommandItemIcon>
                      <span>{entry.label}</span>
                      {entry.path !== '/' && (
                        <span className="docs-search-path">{entry.path}</span>
                      )}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </Fragment>
            ))}
          </CommandList>
          <div className="docs-search-foot" aria-hidden="true">
            <span>
              <kbd>↑</kbd>
              <kbd>↓</kbd> 选择
            </span>
            <span>
              <kbd>↵</kbd> 打开
            </span>
            <span>
              <kbd>Esc</kbd> 关闭
            </span>
            <span className="grow" />
            <span>
              <kbd>{modifier}</kbd>
              <kbd>K</kbd>
            </span>
          </div>
        </Command>
        </div>
      </DialogContent>
    </Dialog>
  );
}
