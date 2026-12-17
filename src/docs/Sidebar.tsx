import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Button } from '@ui-sdk/react/button';
import {
  Snowflake,
  Hash as HashIcon,
  Layers as LayersIcon,
  LayoutGrid as LayoutIcon,
  Pipette,
  CircleChevronRight,
  Type as TypeIcon,
  CircleX,
} from 'kubai-icons-react/duotone';
import { version } from '../../package.json';
import { PAGES } from './nav';
import { SECTIONS, SECTION_GROUPS } from '../sections';
import { usePreviewSearch } from './theme';
import './sidebar.css';

// Foundations and templates sit beside the collapsible list of controls.
const componentsPage = PAGES.find((item) => item.id === 'components')!;
const components = SECTION_GROUPS.filter(({ label }) => label !== '基础' && label !== '模板');
const links = [
  ...PAGES,
  ...SECTIONS.filter(({ group }) => group === '基础' || group === '模板').map(({ group, id, title }) => ({
    group,
    path: componentsPage.path + '/' + id,
    label: title,
    icon: group === '模板' ? LayersIcon : id === 'typography' ? TypeIcon : Pipette,
  })),
];

/**
 * The sidebar.
 *
 * Groups read top to bottom as the order a reader needs them: 开始 → 主题 → 基础
 * → 视觉家族 → 模板 → 参考. The component list is the only one long enough to fold, and
 * it starts open — hiding twenty entries behind a disclosure makes the site look
 * like it ships four pages.
 */
export function Sidebar({ onCollapse }: { onCollapse?: () => void }) {
  const { pathname } = useLocation();
  const search = usePreviewSearch();
  const [componentsOpen, setComponentsOpen] = useState(true);

  // Arriving on `/components/table` from a link, the row is a screen below the
  // fold. `block: 'nearest'` scrolls only when it has to, so the list does not
  // jump under a reader who is already looking at it.
  useEffect(() => {
    const row = document.querySelector('.side-nav [aria-current="page"]');
    row?.scrollIntoView({ block: 'nearest' });
  }, [pathname]);

  function renderGroup(label: string) {
    const items = links.filter((item) => item.group === label);
    if (!items.length) return null;
    return (
      <>
        <div className="nav-group">{label}</div>
        {items.map((item) => (
          <NavLink key={item.path} to={{ pathname: item.path, search }} end className="nav-item">
            <item.icon size={16} trigger="auto" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </>
    );
  }

  return (
    <aside className="side">
      <div className="side-brand">
        <span className="brand" data-kubai-trigger>
          <Snowflake className="brand-mark" size={20} trigger="auto" />
          <span className="brand-name">Snowdrop UI</span>
        </span>
        {onCollapse && (
          <Button id="docs-toggle" data-size="icon-sm" data-variant="ghost" aria-label="收起导航" onClick={onCollapse}>
            <CircleX trigger="auto" />
          </Button>
        )}
      </div>

      <nav className="side-nav" aria-label="文档目录">
        {renderGroup('开始')}
        {renderGroup('主题')}
        {renderGroup('基础')}

        <div className="nav-group">组件</div>
        <div className="nav-disclosure">
          {/* The label navigates to the gallery; the caret is its own control. A
              caret that is a fake button inside the link is one element doing two
              jobs, and the keyboard can only reach one of them. */}
          <div className="nav-row">
            <NavLink to={{ pathname: componentsPage.path, search }} end className="nav-item nav-item-group">
              <componentsPage.icon size={16} trigger="auto" />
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
              <CircleChevronRight className="nav-caret-mark" trigger="auto" />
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

        {renderGroup('模板')}
        {renderGroup('参考')}
      </nav>

      <div className="side-foot">
        <a className="side-link" href="https://github.com/fangtimmy/snowdrop-ui" target="_blank" rel="noreferrer">
          <HashIcon size={14} trigger="auto" />
          <span>GitHub</span>
        </a>
        <a className="side-link" href="https://www.npmjs.com/package/snowdrop-ui" target="_blank" rel="noreferrer">
          <LayoutIcon size={14} trigger="auto" />
          <span>npm {version}</span>
        </a>
      </div>
    </aside>
  );
}
