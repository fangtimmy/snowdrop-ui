import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Button } from '@ui-sdk/react/button';
import { Resizable, ResizableHandle, ResizablePanel } from '@ui-sdk/react/resizable';
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control';
import { Sidebar as SidebarIcon } from 'kubai-icons-react/duotone';
import { PAGES, page, siblings } from './nav';
import { sectionById } from '../sections';
import { Sidebar } from './Sidebar';
import { SearchTrigger, useSearchShortcut } from './Search';
import { themes, useTheme, type Theme } from './theme';
import { NAV_MAX, NAV_MIN, useNavDock } from './useDock';
import './docs.css';

const SearchPalette = lazy(() => import('./SearchPalette'));

/** Scroll to the anchor on navigation, and to the top when there is none. */
function useScrollToAnchor() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const scroller = document.querySelector('.docs-scroll');
    if (!scroller) return;
    const id = hash.replace(/^#/, '');
    if (!id) {
      scroller.scrollTo({ top: 0 });
      return;
    }
    // The gallery renders its sections after the route mounts, so the target may
    // not exist on the first frame.
    let frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);
}

/**
 * "On this page", for the pages long enough to need it.
 *
 * The headings are read from the rendered page rather than from a list kept next to
 * it: the Markdown is the source, and a table of contents that has to be updated
 * by hand is a table of contents that will be wrong. Below 1280px there is no
 * room for a third column, so it is not rendered at all.
 */
function TableOfContents() {
  const { pathname } = useLocation();
  const [items, setItems] = useState<Array<{ id: string; text: string }>>([]);
  const [active, setActive] = useState('');
  const wide = useWide();

  useEffect(() => {
    if (!wide) return;
    const scroller = document.querySelector('.docs-scroll');
    if (!scroller) return;

    let frame = 0;
    const collect = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const headings = [...scroller.querySelectorAll<HTMLElement>('.prose h2[id]')];
        setItems(headings.map((heading) => ({ id: heading.id, text: heading.textContent ?? '' })));
        const observer = new IntersectionObserver(
          (entries) => {
            const first = entries
              .filter((entry) => entry.isIntersecting)
              .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
            if (first) setActive(first.target.id);
          },
          { root: scroller, rootMargin: '0px 0px -70% 0px' },
        );
        for (const heading of headings) observer.observe(heading);
        return () => observer.disconnect();
      });
    };

    const observer = new MutationObserver(() => {
      const headings = scroller.querySelectorAll('.prose h2[id]');
      if (headings.length === items.length) return;
      collect();
    });
    observer.observe(scroller, { childList: true, subtree: true });
    collect();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [pathname, wide, items.length]);

  if (!wide || items.length < 3) return null;

  return (
    <nav className="docs-toc" aria-label="本页目录">
      <p className="docs-toc-label">本页</p>
      {items.map((item) => (
        <a
          key={item.id}
          className="docs-toc-link"
          href={`#${item.id}`}
          aria-current={active === item.id ? 'true' : undefined}
          onClick={(event) => {
            event.preventDefault();
            document.getElementById(item.id)?.scrollIntoView({ block: 'start', behavior: 'smooth' });
          }}
        >
          {item.text}
        </a>
      ))}
    </nav>
  );
}

/** True when a third column fits beside the sidebar and the content column. */
function useWide() {
  const [wide, setWide] = useState(() => window.innerWidth >= 1280);
  useEffect(() => {
    const query = window.matchMedia('(width >= 1280px)');
    const update = () => setWide(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return wide;
}

/** The page's own footer: where to go next, in sidebar order. */
function PageFoot({ id }: { id: string }) {
  const { previous, next } = siblings(id);
  if (!previous && !next) return null;
  return (
    <nav className="docs-foot" aria-label="上一页和下一页">
      {previous ? (
        <Link className="docs-foot-link" to={previous.path} data-dir="previous">
          <span className="docs-foot-label">上一页</span>
          <span className="docs-foot-title">
            <previous.icon size={15} />
            {previous.label}
          </span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link className="docs-foot-link" to={next.path} data-dir="next">
          <span className="docs-foot-label">下一页</span>
          <span className="docs-foot-title">
            <next.icon size={15} />
            {next.label}
          </span>
        </Link>
      )}
    </nav>
  );
}

function TopBar({
  onOpen,
  onOpenSearch,
  open,
  opener,
  label,
}: {
  onOpen: () => void;
  onOpenSearch: () => void;
  open: boolean;
  opener: React.RefObject<HTMLButtonElement | null>;
  label: string;
}) {
  const [theme, setTheme] = useTheme();
  const { pathname } = useLocation();
  const component = pathname.startsWith('/components/') ? sectionById(pathname.split('/')[2] ?? '') : undefined;
  const current = PAGES.find((item) => item.path === pathname);

  return (
    <header className="docs-bar">
      {/* The slot is always there, even when the button is not: a title that
          shifts 28px sideways when the panel opens is the kind of jump that makes
          a page feel unsteady. */}
      <span className="docs-bar-slot">
        {!open && (
          <Button
            id="docs-open"
            ref={opener}
            data-size="icon-sm"
            data-variant="ghost"
            aria-label={label}
            title={label}
            onClick={onOpen}
          >
            <SidebarIcon size={15} />
          </Button>
        )}
      </span>
      <nav className="docs-crumbs" aria-label="位置">
        <span className="docs-crumb-root">Snowdrop UI</span>
        <span className="docs-crumb-slash" aria-hidden="true">
          /
        </span>
        <span className="docs-crumb-current">
          {component ? `组件 / ${component.title}` : (current?.label ?? '手册')}
        </span>
      </nav>
      <span className="grow" />
      <SearchTrigger onOpen={onOpenSearch} />
      <SegmentedControl
        data-size="sm"
        value={theme}
        onValueChange={(next: string | null) => next && setTheme(next as Theme)}
        aria-label="配色"
      >
        <SegmentedControlIndicator />
        {themes.map((item) => (
          <SegmentedControlItem key={item.value} value={item.value}>
            {item.label}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    </header>
  );
}

/** The breakpoint the CSS uses; kept in one place so the drawer and the dock
 *  cannot disagree about which layout is on screen. */
const NARROW = 860;

function useNarrow() {
  const [narrow, setNarrow] = useState(() => window.innerWidth <= NARROW);
  useEffect(() => {
    const query = window.matchMedia(`(width <= ${NARROW}px)`);
    const update = () => setNarrow(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return narrow;
}

/** The first tab stop on every page: past a sidebar that is twenty rows long. */
function SkipLink() {
  return (
    <a className="docs-skip" href="#docs-content">
      跳到正文
    </a>
  );
}

/** The reading column: the bar, the page, and the table of contents. Shared by
 *  both shells so the drawer and the dock cannot drift apart. */
function MainColumn({
  open,
  onOpen,
  onOpenSearch,
  opener,
  label,
}: {
  open: boolean;
  onOpen: () => void;
  onOpenSearch: () => void;
  opener: React.RefObject<HTMLButtonElement | null>;
  label: string;
}) {
  const { pathname } = useLocation();
  const current = PAGES.find((item) => item.path === pathname);

  return (
    <div className="docs-main" id="docs-content" tabIndex={-1}>
      <TopBar
        open={open}
        onOpen={onOpen}
        onOpenSearch={onOpenSearch}
        opener={opener}
        label={label}
      />
      <div className="docs-scroll">
        <Suspense fallback={<p className="docs-loading">载入中…</p>}>
          <Outlet />
        </Suspense>
        {current && <PageFoot id={current.id} />}
      </div>
      <TableOfContents />
    </div>
  );
}

export function DocsShell() {
  const dock = useNavDock();
  const narrow = useNarrow();
  const [drawer, setDrawer] = useState(false);
  const [searching, setSearching] = useState<boolean>();
  const palette = searching !== undefined && (
    <Suspense fallback={null}>
      <SearchPalette open={searching} onOpenChange={setSearching} />
    </Suspense>
  );
  const opener = useRef<HTMLButtonElement>(null);
  // The drawer is its own element, so it needs its own ref: the dock's panel is not
  // in the page at this width, and a null ref made every press look like a press
  // outside — which closed the drawer on its own links.
  const drawerNav = useRef<HTMLDivElement>(null);
  const drawerNavElement = () => (narrow ? drawerNav.current : dock.panel.current);
  const { pathname } = useLocation();
  useScrollToAnchor();
  const openSearch = useCallback(() => setSearching(true), []);
  useSearchShortcut(openSearch);

  const closeDrawer = useCallback((restoreFocus = false) => {
    setDrawer(false);
    if (restoreFocus) opener.current?.focus({ preventScroll: true });
  }, []);

  // The drawer is a modal surface on a phone: Escape closes it, so does a pointer
  // outside it, and so does following a link inside it — a panel covering the
  // page you just navigated to is a panel that did not close.
  useEffect(() => {
    if (!drawer) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeDrawer(true);
    };
    const onPointer = (event: PointerEvent) => {
      const nav = drawerNavElement();
      if (!nav || !nav.contains(event.target as Node)) closeDrawer();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
    // `drawerNavElement` reads the current layout on each press.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drawer, closeDrawer, narrow]);

  useEffect(() => {
    if (!narrow) closeDrawer();
  }, [narrow, closeDrawer]);

  useEffect(() => {
    setDrawer(false);
  }, [pathname]);

  // Two shells, one page: below the breakpoint the navigation is a drawer that
  // floats over the content, above it the same sidebar is a panel you can drag.
  // Rendering them separately keeps the drawer free of the dock's width state,
  // which is what made an empty box appear on a phone.
  if (narrow) {
    return (
      <div className="docs docs-drawer" data-drawer={drawer ? 'open' : undefined}>
        <SkipLink />
        <div
          className="docs-scrim"
          aria-hidden="true"
          onClick={() => closeDrawer()}
        />
        <div className="docs-nav" id="docs-nav" ref={drawerNav} inert={!drawer}>
          <Sidebar onCollapse={() => closeDrawer(true)} />
        </div>
        <MainColumn
          open={drawer}
          onOpen={() => setDrawer(true)}
          onOpenSearch={openSearch}
          opener={opener}
          label="打开导航"
        />
        {palette}
      </div>
    );
  }

  return (
    <Resizable className="docs" data-nav={dock.open ? 'expanded' : 'collapsed'} {...dock.groupProps}>
      <SkipLink />
      <ResizablePanel
        id={dock.panelId}
        ref={dock.panel}
        className="resizable-sidebar docs-nav"
        defaultSize={`${dock.width}px`}
        minSize={`${NAV_MIN}px`}
        maxSize={`${NAV_MAX}px`}
        collapsible
      >
        <div className="resizable-sidebar-content">
          <Sidebar onCollapse={() => dock.setOpen(false)} />
        </div>
      </ResizablePanel>
      <ResizableHandle ref={dock.handle} className="docs-handle" aria-label="调整导航宽度" />
      <ResizablePanel id="docs-main" className="docs-main">
        <MainColumn
          open={dock.open}
          onOpen={() => dock.setOpen(true)}
          onOpenSearch={openSearch}
          opener={opener}
          label="展开导航"
        />
      </ResizablePanel>
      {palette}
    </Resizable>
  );
}
