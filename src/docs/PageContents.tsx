import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation, useOutletContext } from 'react-router-dom';
import { Button } from '@ui-sdk/react/button';
import { Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerTitle, DrawerTrigger } from '@ui-sdk/react/drawer';
import { PanelRight, CircleX } from 'kubai-icons-react/duotone';
import type { Theme } from './theme';

export type Heading = { id: string; text: string; nested?: boolean };

// The route knows its anchors, while the shell owns the two sidebar buttons.
export function usePageHeadings(headings: Heading[]) {
  const { setHeadings, theme } = useOutletContext<{
    setHeadings: (value: Heading[]) => void;
    theme: Theme;
  }>();
  useLayoutEffect(() => {
    setHeadings(headings);
    return () => setHeadings([]);
  }, [headings, setHeadings]);
  return theme;
}

export function PageContents({ headings }: { headings: Heading[] }) {
  const { pathname, search, hash } = useLocation();
  const [active, setActive] = useState('');
  const [expanded, setExpanded] = useState(true);
  const [docked, setDocked] = useState(false);
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const scroller = document.getElementById('docs-content')!;
    // Allow room for the desktop controls even when the left dock is resized.
    const measure = () => {
      const wide = scroller.clientWidth >= 940;
      setDocked(wide);
      if (wide) setOpen(false);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(scroller);
    measure();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!headings.length) return;
    const scroller = document.getElementById('docs-content')!;
    const nodes = headings.map(({ id }) => document.getElementById(id)).filter((el) => el !== null).reverse();
    if (!nodes.length) return;
    const target = nodes.find((node) => '#' + encodeURIComponent(node.id) === hash || '#' + node.id === hash);
    const update = () => {
      const top = scroller.getBoundingClientRect().top + 44;
      const atEnd = scroller.scrollTop > 0 && scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1;
      // Multiple headings near the bottom can share the same scroll offset.
      const atTarget = target && target.getBoundingClientRect().top >= top - 32;
      const current = atEnd ? (atTarget ? target : nodes[0]) : nodes.find((node) => node.getBoundingClientRect().top <= top);
      setActive((current ?? nodes.at(-1))!.id);
    };
    const observer = new ResizeObserver(update);
    observer.observe(scroller);
    if (scroller.firstElementChild) observer.observe(scroller.firstElementChild);
    scroller.addEventListener('scroll', update, { passive: true });
    return () => {
      observer.disconnect();
      scroller.removeEventListener('scroll', update);
    };
  }, [headings, hash]);

  useEffect(() => {
    const list = nav.current;
    const link = list?.querySelector<HTMLElement>('[aria-current]');
    if (!list || !link) return;
    const row = link.getBoundingClientRect();
    const box = list.getBoundingClientRect();
    if (row.top < box.top) list.scrollTop += row.top - box.top;
    if (row.bottom > box.bottom) list.scrollTop += row.bottom - box.bottom;
  }, [active, expanded, docked, open]);

  if (!headings.length) return null;
  const links = (
    <nav className="docs-toc-list" aria-label="本页目录" ref={nav}>
      {headings.map(({ id, text, nested }) => (
        <Link key={id} className="docs-toc-link" to={{ pathname, search, hash: '#' + id }}
          data-nested={nested || undefined} aria-current={active === id ? 'true' : undefined}
          onClick={() => setOpen(false)}>
          {text}
        </Link>
      ))}
    </nav>
  );
  const label = docked && expanded ? '收起本页目录' : '打开本页目录';
  const button = <Button id="docs-contents" data-size="icon-sm" data-variant="ghost" aria-label={label} title={label} />;
  if (!docked) {
    return (
      <Drawer side="end" open={open} onOpenChange={setOpen}>
        <DrawerTrigger render={button}><PanelRight trigger="auto" /></DrawerTrigger>
        <DrawerBackdrop />
        <DrawerContent className="docs-contents-drawer">
          <div className="drawer-head">
            <DrawerTitle>本页目录</DrawerTitle>
            <DrawerClose render={<Button data-size="icon-sm" data-variant="ghost" aria-label="关闭本页目录" />}>
              <CircleX trigger="auto" />
            </DrawerClose>
          </div>
          {links}
        </DrawerContent>
      </Drawer>
    );
  }
  return (
    <>
      <Button id="docs-contents" data-size="icon-sm" data-variant="ghost" aria-label={label} title={label}
        aria-expanded={expanded} aria-controls="docs-toc" onClick={() => setExpanded(!expanded)}>
        <PanelRight trigger="auto" />
      </Button>
      <aside className="docs-toc" id="docs-toc" hidden={!expanded}>
        <p className="docs-toc-label">本页</p>
        {links}
      </aside>
    </>
  );
}
