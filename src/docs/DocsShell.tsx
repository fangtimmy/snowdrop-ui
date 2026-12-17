import { Component, lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Link, Outlet, useLocation, useNavigationType } from 'react-router-dom';
import { Button } from '@ui-sdk/react/button';
import { Resizable, ResizableHandle, ResizablePanel } from '@ui-sdk/react/resizable';
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control';
import { Monitor, Moon, Sun } from 'lucide-react';
import { Sidebar as SidebarIcon } from 'kubai-icons-react/duotone';
import { PAGES, siblings } from './nav';
import { sectionById } from '../sections';
import { Sidebar } from './Sidebar';
import { SearchTrigger, useSearchShortcut } from './Search';
import { themes, usePreviewSearch, useTheme, type Theme } from './theme';
import { NAV_MAX, NAV_MIN, useNavDock } from './useDock';
import './docs.css';

const SearchPalette = lazy(() => import('./SearchPalette'));

// A tab may still reference chunks from a previous deployment. Keep navigation
// and the current URL available when a lazy import fails.
class LoadBoundary extends Component<{ children: ReactNode; fallback: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function Reload({ label }: { label: string }) {
  return (
    <Button data-size="sm" data-reload="" onClick={() => location.reload()}>
      {label}
    </Button>
  );
}

function focusReadingTarget(target: HTMLElement) {
  // A heading or token row can start the next Tab sequence without becoming a tab stop.
  if (target.tabIndex < 0 && !target.hasAttribute('tabindex')) target.tabIndex = -1;
  target.focus({ preventScroll: true });
}

function revealAnchor(scroller: HTMLElement, target: HTMLElement, focus: boolean) {
  const before = scroller.scrollTop;
  target.scrollIntoView({ block: 'start' });
  if (!focus) return;
  focusReadingTarget(target);
  if (scroller.scrollTop === before) return;

  // WebKit can restore the old offset after the search dialog closes. Check
  // after paint and leave a subsequent navigation or manual scroll alone.
  const check = () => {
    if (document.activeElement === target && target.hasAttribute('data-anchor') && scroller.scrollTop === before) {
      target.scrollIntoView({ block: 'start' });
    }
  };
  requestAnimationFrame(() => requestAnimationFrame(check));
}

/** Scroll positions of visited history entries, so Back returns to the line the
 *  reader left rather than the top of the page. The session copy survives a
 *  reload; the map is the same data without paying JSON on every scroll. */
const scrollMemory = new Map<string, number>();
function rememberScroll(key: string, top: number) {
  scrollMemory.set(key, top);
  try {
    sessionStorage.setItem(`docs-scroll:${key}`, String(top));
  } catch {
    // A private window can refuse storage; the in-memory copy still works.
  }
}
function recallScroll(key: string) {
  const memory = scrollMemory.get(key);
  if (memory !== undefined) return memory;
  try {
    const stored = sessionStorage.getItem(`docs-scroll:${key}`);
    if (stored !== null) return Number(stored);
  } catch {
    // Same as above.
  }
  return undefined;
}

/** The page body is lazy, so the scrollable height arrives after the route
 *  does: keep trying for a moment while the content fills in. */
function restoreScroll(scroller: HTMLElement, top: number) {
  let done = false;
  let attempts = 0;
  const apply = () => {
    if (done) return;
    scroller.scrollTop = top;
    if (Math.abs(scroller.scrollTop - top) < 1 && scroller.scrollHeight >= top + scroller.clientHeight) {
      done = true;
      return;
    }
    attempts += 1;
    if (attempts < 120) requestAnimationFrame(apply);
  };
  apply();
}

/** A deep link may arrive before its lazy route or props table does. */
function useScrollToAnchor() {
  const { pathname, hash, search, key } = useLocation();
  const navigation = useNavigationType();
  const previous = useRef({ pathname, hash, search, key });
  const activeKey = useRef(key);

  // Record where the reader is in this history entry as they scroll; Back and
  // Forward later read it under the same key.
  useEffect(() => {
    activeKey.current = key;
    const scroller = document.getElementById('docs-content');
    if (!scroller) return;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        // While a lazy route loads, its Suspense fallback makes the scroller
        // shorter than its frame and the browser clamps scrollTop to 0; that is
        // not the reader moving to the top, so it must not be remembered.
        if (scroller.scrollHeight > scroller.clientHeight) {
          rememberScroll(activeKey.current, scroller.scrollTop);
        }
      });
    };
    scroller.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      scroller.removeEventListener('scroll', onScroll);
    };
  }, [key]);

  useLayoutEffect(() => {
    const last = previous.current;
    previous.current = { pathname, hash, search, key };
    const previewOnly = last.pathname === pathname && last.hash === hash && last.search !== search;
    const scroller = document.getElementById('docs-content');
    if (!scroller) return;
    // The scroll we are leaving was the last one of the previous entry. Capture
    // it before anything below resets the scroller; a passive-effect cleanup
    // would run after the reset and record 0 instead.
    if (last.key !== key && !previewOnly && scroller.scrollHeight > scroller.clientHeight) {
      rememberScroll(last.key, scroller.scrollTop);
    }
    if (!hash) {
      if (previewOnly) return;
      // Back / Forward: a history entry the reader has already been to comes
      // back at the offset they left it, not at the top.
      if (navigation === 'POP' && last.key !== key) {
        const saved = recallScroll(key);
        if (saved !== undefined) {
          restoreScroll(scroller, saved);
          if (last.key !== key) focusReadingTarget(scroller);
          return;
        }
      }
      scroller.scrollTop = 0;
      if (last.key !== key) focusReadingTarget(scroller);
      return;
    }
    let id: string;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return;
    }
    // pushState updates the URL but doesn't update CSS :target.
    let active: HTMLElement | undefined;
    const reveal = () => {
      const target = document.getElementById(id);
      if (!target || !scroller.contains(target)) return false;
      active = target;
      target.dataset.anchor = '';
      if (!previewOnly) revealAnchor(scroller, target, last.key !== key);
      return true;
    };
    const observer = new MutationObserver(() => {
      if (reveal()) observer.disconnect();
    });
    if (!reveal()) observer.observe(scroller, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      if (active) delete active.dataset.anchor;
    };
  }, [pathname, hash, search, key, navigation]);
}

/** The page's own footer: where to go next, in sidebar order. */
function PageFoot({ id }: { id: string }) {
  const search = usePreviewSearch();
  const { previous, next } = siblings(id);
  if (!previous && !next) return null;
  return (
    <nav className="docs-foot" aria-label="上一页和下一页">
      {previous ? (
        <Link className="docs-foot-link" to={{ pathname: previous.path, search }} data-dir="previous">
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
        <Link className="docs-foot-link" to={{ pathname: next.path, search }} data-dir="next">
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
  search,
  open,
  opener,
  label,
}: {
  onOpen: () => void;
  search: ReactNode;
  open: boolean;
  opener: React.RefObject<HTMLButtonElement | null>;
  label: string;
}) {
  const [theme, setTheme] = useTheme();
  const { pathname, search: query } = useLocation();
  const component = pathname.startsWith('/components/') ? sectionById(pathname.split('/')[2] ?? '') : undefined;
  const current = PAGES.find((item) => item.path === pathname);
  const title = component?.title ?? current?.label ?? '手册';
  useEffect(() => { document.title = title + ' · Snowdrop UI'; }, [title]);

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
        <Button
          className="docs-crumb docs-crumb-root"
          data-size="sm"
          data-variant="ghost"
          render={<Link to={{ pathname: '/', search: query }} />}
        >
          Snowdrop UI
        </Button>
        <span className="docs-crumb-slash" aria-hidden="true">
          /
        </span>
        {component ? (
          <>
            <Button
              className="docs-crumb docs-crumb-group"
              data-size="sm"
              data-variant="ghost"
              render={<Link to={{ pathname: '/components', search: query }} />}
            >
              组件
            </Button>
            <span className="docs-crumb-slash" aria-hidden="true">
              /
            </span>
            <span className="docs-crumb-current">{component.title}</span>
          </>
        ) : (
          <span className="docs-crumb-current">{current?.label ?? '手册'}</span>
        )}
      </nav>
      <span className="grow" />
      {search}
      <SegmentedControl
        data-size="sm"
        value={theme}
        onValueChange={(next: string | null) => next && setTheme(next as Theme)}
        aria-label="配色"
      >
        <SegmentedControlIndicator />
        {themes.map((item) => (
          <SegmentedControlItem key={item.value} value={item.value} aria-label={item.label} title={item.label}>
            {item.value === 'light' ? <Sun size={15} aria-hidden /> : item.value === 'dark' ? <Moon size={15} aria-hidden /> : <Monitor size={15} aria-hidden />}
            <span className="docs-theme-label">{item.label}</span>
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
    <a className="docs-skip" href="#docs-content" onClick={(event) => {
      const content = document.getElementById('docs-content');
      if (!content) return;
      event.preventDefault();
      focusReadingTarget(content.querySelector<HTMLElement>('[data-anchor]') ?? content);
    }}>
      跳到正文
    </a>
  );
}

/** The reading column stays mounted when navigation changes at the breakpoint. */
function MainColumn({
  open,
  onOpen,
  search,
  opener,
  label,
  inert = false,
}: {
  inert?: boolean;
  open: boolean;
  onOpen: () => void;
  search: ReactNode;
  opener: React.RefObject<HTMLButtonElement | null>;
  label: string;
}) {
  const { pathname } = useLocation();
  const current = PAGES.find((item) => item.path === pathname);

  return (
    <div className="docs-main" inert={inert}>
      <TopBar
        open={open}
        onOpen={onOpen}
        search={search}
        opener={opener}
        label={label}
      />
      <div className="docs-scroll" id="docs-content" tabIndex={-1}>
        <Suspense fallback={<p className="docs-loading">载入中…</p>}>
          <LoadBoundary key={pathname} fallback={
            <main className="page">
              <p className="docs-message" role="alert">页面加载失败。<Reload label="重新加载" /></p>
            </main>
          }>
            <Outlet />
          </LoadBoundary>
        </Suspense>
        {current && <PageFoot id={current.id} />}
      </div>
    </div>
  );
}

export function DocsShell() {
  const dock = useNavDock();
  const narrow = useNarrow();
  const [drawer, setDrawer] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const drawerNav = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  useScrollToAnchor();
  const [searching, setSearching] = useState<boolean>();
  const openSearch = useCallback(() => {
    setDrawer(false);
    setSearching(true);
  }, []);
  useSearchShortcut(openSearch);
  const search = (
    <LoadBoundary fallback={<Reload label="重载搜索" />}>
      <SearchTrigger onOpen={openSearch} />
      {searching !== undefined && (
        <Suspense fallback={null}>
          <SearchPalette open={searching} onOpenChange={setSearching} />
        </Suspense>
      )}
    </LoadBoundary>
  );

  const open = narrow ? drawer : dock.open;
  const previous = useRef({ narrow, open });
  useLayoutEffect(() => {
    if (narrow && drawer) {
      drawerNav.current?.querySelector('button')?.focus({ preventScroll: true });
    } else if (previous.current.narrow === narrow && previous.current.open && !open) {
      opener.current?.focus({ preventScroll: true });
    }
    previous.current = { narrow, open };
  }, [open, narrow, drawer]);

  // Closing the drawer on navigation is a response to an external event (the
  // route changing), not state that could be derived from this render.
  // oxlint-disable-next-line react/set-state-in-effect
  useEffect(() => setDrawer(false), [pathname, narrow]);

  function handleDrawerKey(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') setDrawer(false);
    if (event.key !== 'Tab') return;
    const stops = event.currentTarget.querySelectorAll<HTMLElement>('a[href], button:not(:disabled)');
    const first = stops[0];
    const last = stops[stops.length - 1];
    if (document.activeElement === (event.shiftKey ? first : last)) {
      event.preventDefault();
      (event.shiftKey ? last : first)?.focus();
    }
  }

  return (
    <Resizable
      className={narrow ? 'docs docs-drawer' : 'docs'}
      data-drawer={narrow && drawer ? 'open' : undefined}
      data-nav={narrow ? undefined : dock.open ? 'expanded' : 'collapsed'}
      {...dock.groupProps}
    >
      {!(narrow && drawer) && <SkipLink />}
      {narrow && <>
        <div
          className="docs-scrim"
          aria-hidden="true"
          onClick={() => setDrawer(false)}
        />
        <div
          className="docs-nav"
          id="docs-nav"
          ref={drawerNav}
          inert={!drawer}
          role="dialog"
          aria-modal="true"
          aria-label="导航"
          onKeyDown={handleDrawerKey}
          onClick={(event) => {
            if ((event.target as Element).closest('a[href]')) setDrawer(false);
          }}
        >
          <Sidebar onCollapse={() => setDrawer(false)} />
        </div>
      </>}
      <ResizablePanel
        id={dock.panelId}
        ref={dock.panel}
        className={narrow ? undefined : 'resizable-sidebar docs-nav'}
        hidden={narrow}
        defaultSize={`${dock.width}px`}
        minSize={`${NAV_MIN}px`}
        maxSize={`${NAV_MAX}px`}
        collapsible
      >
        {!narrow && (
          <div className="resizable-sidebar-content">
            <Sidebar onCollapse={() => dock.setOpen(false)} />
          </div>
        )}
      </ResizablePanel>
      <ResizableHandle ref={dock.handle} hidden={narrow} className="docs-handle" aria-label="调整导航宽度" />
      <ResizablePanel id="docs-main" className="docs-main">
        <MainColumn
          inert={narrow && drawer}
          open={open}
          onOpen={narrow ? () => setDrawer(true) : () => dock.setOpen(true)}
          search={search}
          opener={opener}
          label={narrow ? '打开导航' : '展开导航'}
        />
      </ResizablePanel>
    </Resizable>
  );
}
