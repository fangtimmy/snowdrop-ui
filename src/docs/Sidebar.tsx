import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Button } from '@ui-sdk/react/button';
import {
  Book as BookIcon,
  Hash as HashIcon,
  LayoutGrid as LayoutIcon,
  Sidebar as SidebarIcon,
} from 'kubai-icons-react/duotone';
import { PAGES, page } from './nav';
import { SECTION_GROUPS } from '../sections';
import './sidebar.css';

/**
 * The sidebar: pages on their own rows, components inside one disclosure.
 *
 * The component list is long enough that listing it always would push 主题 and
 * 参考 off the screen, and it is the one group that grows with the library — so
 * it folds, and it opens by itself when the reader is looking at a component.
 */
export function Sidebar({ onCollapse }: { onCollapse: () => void }) {
  const { pathname } = useLocation();
  const components = page('components');
  const insideComponents = pathname.startsWith(components.path);
  const [componentsOpen, setComponentsOpen] = useState(insideComponents);

  useEffect(() => {
    if (insideComponents) setComponentsOpen(true);
  }, [insideComponents]);

  const start = PAGES.filter((item) => item.id === 'start' || item.id === 'accessibility');
  const theme = PAGES.filter((item) => item.id === 'theming' || item.id === 'skins');
  const reference = PAGES.filter((item) => item.id === 'reference');

  return (
    <aside className="side">
      <div className="side-brand">
        <span className="brand">
          <BookIcon className="brand-mark" size={17} />
          Snowdrop UI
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
          <NavLink key={item.id} to={item.path} end={item.path === '/'} className="nav-item">
            <item.icon size={16} />
            <span>{item.label}</span>
          </NavLink>
        ))}

        <div className="nav-group">主题</div>
        {theme.map((item) => (
          <NavLink key={item.id} to={item.path} className="nav-item">
            <item.icon size={16} />
            <span>{item.label}</span>
          </NavLink>
        ))}

        <div className="nav-group">组件</div>
        <div className="nav-disclosure">
          <NavLink
            to={components.path}
            className="nav-item"
            data-open={componentsOpen ? 'true' : undefined}
          >
            <components.icon size={16} />
            <span>{components.label}</span>
            <span
              className="nav-caret"
              role="button"
              tabIndex={-1}
              aria-hidden="true"
              data-open={componentsOpen ? 'true' : undefined}
              onClick={(event) => {
                event.preventDefault();
                setComponentsOpen((open) => !open);
              }}
            >
              <span className="nav-caret-mark" />
            </span>
          </NavLink>
          {componentsOpen && (
            <div className="nav-views">
              {SECTION_GROUPS.map((group) => (
                <div key={group.label} className="nav-view-group">
                  <span className="nav-view-label">{group.label}</span>
                  {group.sections.map((section) => (
                    <NavLink
                      key={section.id}
                      to={`${components.path}/${section.id}`}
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

        <div className="nav-group">参考</div>
        {reference.map((item) => (
          <NavLink key={item.id} to={item.path} className="nav-item">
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
