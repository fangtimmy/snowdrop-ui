import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Button } from '@ui-sdk/react/button';
import {
  Book as BookIcon,
  Hash as HashIcon,
  Layers as LayersIcon,
  LayoutGrid as LayoutIcon,
  Paintbrush as PaletteIcon,
  Sidebar as SidebarIcon,
  Type as TypeIcon,
} from 'kubai-icons-react/duotone';
import { PAGES, page } from './nav';
import { SECTION_GROUPS, sectionById } from '../sections';
import { usePreviewSearch } from './theme';
import './sidebar.css';

/** Sections that are about the system rather than one control. They sit beside
 *  the component list, not inside it: 颜色与尺度 is read once, 按钮 is looked up. */
const BASICS = ['foundations', 'typography'] as const;
const TEMPLATES = 'templates';

/**
 * The sidebar.
 *
 * Groups read top to bottom as the order a reader needs them: 开始 → 主题 → 基础
 * → 组件 → 模板 → 参考. The component list is the only one long enough to fold, and
 * it starts open — hiding twenty entries behind a disclosure makes the site look
 * like it ships four pages.
 */
export function Sidebar({ onCollapse }: { onCollapse: () => void }) {
  const { pathname } = useLocation();
  const search = usePreviewSearch();
  const componentsPage = page('components');

  // Arriving on `/components/table` from a link, the row is a screen below the
  // fold. `block: 'nearest'` scrolls only when it has to, so the list does not
  // jump under a reader who is already looking at it.
  useEffect(() => {
    const row = document.querySelector('.side-nav [aria-current="page"]');
    row?.scrollIntoView({ block: 'nearest' });
  }, [pathname]);

  const start = PAGES.filter((item) => item.id === 'start' || item.id === 'accessibility');
  const theme = PAGES.filter((item) => item.id === 'theming' || item.id === 'skins');
  const reference = PAGES.filter((item) => item.id === 'reference');
  // The component list opens on arrival: hiding the library behind a disclosure
  // makes the sidebar look like it has four items.
  const [componentsOpen, setComponentsOpen] = useState(true);
  const components = SECTION_GROUPS.filter(
    (group) => group.label !== '基础' && group.label !== '模板',
  );
  const basics = BASICS.map((id) => sectionById(id)).filter(Boolean);
  const templates = sectionById(TEMPLATES);

  return (
    <aside className="side">
      <div className="side-brand">
        <span className="brand">
          <BookIcon className="brand-mark" size={17} />
          <span className="brand-name">Snowdrop UI</span>
        </span>
        <Button
          id="docs-toggle"
          data-size="icon-sm"
          data-variant="ghost"
          aria-label="收起导航"
          title="收起导航"
          onClick={onCollapse}
        >
          <SidebarIcon size={15} />
        </Button>
      </div>

      <nav className="side-nav" aria-label="文档目录">
        <div className="nav-group">开始</div>
        {start.map((item) => (
          <NavLink key={item.id} to={{ pathname: item.path, search }} end={item.path === '/'} className="nav-item">
            <item.icon size={16} />
            <span>{item.label}</span>
          </NavLink>
        ))}

        <div className="nav-group">主题</div>
        {theme.map((item) => (
          <NavLink key={item.id} to={{ pathname: item.path, search }} className="nav-item">
            <item.icon size={16} />
            <span>{item.label}</span>
          </NavLink>
        ))}

        <div className="nav-group">基础</div>
        {basics.map((section) => (
          <NavLink
            key={section!.id}
            to={{ pathname: `${componentsPage.path}/${section!.id}`, search }}
            className="nav-item"
          >
            {section!.id === 'typography' ? <TypeIcon size={16} /> : <PaletteIcon size={16} />}
            <span>{section!.title}</span>
          </NavLink>
        ))}

        <div className="nav-group">组件</div>
        <div className="nav-disclosure">
          {/* The label navigates to the gallery; the caret is its own control. A
              caret that is a fake button inside the link is one element doing two
              jobs, and the keyboard can only reach one of them. */}
          <div className="nav-row">
            <NavLink to={{ pathname: componentsPage.path, search }} end className="nav-item nav-item-group">
              <componentsPage.icon size={16} />
              <span>{componentsPage.label}</span>
            </NavLink>
            <button
              type="button"
              className="nav-caret"
              data-open={componentsOpen ? 'true' : undefined}
              aria-expanded={componentsOpen}
              aria-label={componentsOpen ? '收起组件列表' : '展开组件列表'}
              onClick={() => setComponentsOpen((open) => !open)}
            >
              <span className="nav-caret-mark" />
            </button>
          </div>
          {componentsOpen && (
            <div className="nav-views">
              {components.map((group) => (
                <div key={group.label} className="nav-view-group">
                  <span className="nav-view-label">{group.label}</span>
                  {group.sections.map((section) => (
                    <NavLink
                      key={section.id}
                      to={{ pathname: `${componentsPage.path}/${section.id}`, search }}
                      className="nav-view"
                    >
                      {section.title}
                    </NavLink>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="nav-group">模板</div>
        {templates && (
          <NavLink to={{ pathname: `${componentsPage.path}/${templates.id}`, search }} className="nav-item">
            <LayersIcon size={16} />
            <span>{templates.title}</span>
          </NavLink>
        )}

        <div className="nav-group">参考</div>
        {reference.map((item) => (
          <NavLink key={item.id} to={{ pathname: item.path, search }} className="nav-item">
            <item.icon size={16} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="side-foot">
        <a className="side-link" href="https://github.com/fangtimmy/snowdrop-ui" target="_blank" rel="noreferrer">
          <HashIcon size={14} />
          <span>GitHub</span>
        </a>
        <a className="side-link" href="https://www.npmjs.com/package/snowdrop-ui" target="_blank" rel="noreferrer">
          <LayoutIcon size={14} />
          <span>npm 0.1.1</span>
        </a>
      </div>
    </aside>
  );
}
