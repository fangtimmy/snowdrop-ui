import { Suspense, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Button } from '@ui-sdk/react/button';
import { Resizable, ResizableHandle, ResizablePanel } from '@ui-sdk/react/resizable';
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control';
import { Sidebar as SidebarIcon } from 'kubai-icons-react/duotone';
import { PAGES, page, siblings } from './nav';
import { sectionById } from '../sections';
import { Sidebar } from './Sidebar';
import { themes, useTheme, type Theme } from './theme';
import { NAV_MAX, NAV_MIN, useNavDock } from './useDock';
import './docs.css';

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

function TopBar({ onOpen, open }: { onOpen: () => void; open: boolean }) {
  const [theme, setTheme] = useTheme();
  const { pathname } = useLocation();
  const component = pathname.startsWith('/components/') ? sectionById(pathname.split('/')[2] ?? '') : undefined;
  const current = PAGES.find((item) => item.path === pathname);

  return (
    <header className="docs-bar">
      {!open && (
        <Button
          id="docs-open"
          data-size="icon-sm"
          data-variant="ghost"
          aria-label="展开导航"
          title="展开导航"
          onClick={onOpen}
        >
          <SidebarIcon size={15} />
        </Button>
      )}
      <nav className="docs-crumbs" aria-label="位置">
        <span>Snowdrop UI</span>
        <span aria-hidden="true">/</span>
        <span className="docs-crumb-current">
          {component ? `组件 / ${component.title}` : (current?.label ?? '手册')}
        </span>
      </nav>
      <span className="grow" />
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

const NARROW = 860;

export function DocsShell() {
  const dock = useNavDock();
  const { pathname } = useLocation();
  const current = PAGES.find((item) => item.path === pathname);
  useScrollToAnchor();

  // A window that was wide once may have stored "open"; honour that only while
  // there is room for both the panel and the page.
  useEffect(() => {
    if (window.innerWidth <= NARROW && dock.open) dock.setOpen(false);
    // Once, on mount: a later resize should not steal the panel the reader opened.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Resizable className="docs" data-nav={dock.open ? 'expanded' : 'collapsed'} {...dock.groupProps}>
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
      <ResizableHandle ref={dock.handle} aria-label="调整导航宽度" />
      <ResizablePanel id="docs-main" className="docs-main">
        <TopBar open={dock.open} onOpen={() => dock.setOpen(true)} />
        <div className="docs-scroll">
          <Suspense fallback={<p className="docs-loading">载入中…</p>}>
            <Outlet />
          </Suspense>
          {current && <PageFoot id={current.id} />}
        </div>
      </ResizablePanel>
    </Resizable>
  );
}

export { page };
