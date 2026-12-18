import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Button } from '@ui-sdk/react/button';
import {
  Hash as HashIcon,
  LayoutGrid as LayoutIcon,
  Pipette,
  CircleChevronRight,
  Type as TypeIcon,
  CircleX,
} from 'kubai-icons-react/duotone';
import { version } from '../../package.json';
import { PAGES } from './nav';
import { COMPONENTS, SECTION_GROUPS, TEMPLATE_GROUPS } from '../sections';
import { usePreviewSearch } from './theme';
import { Brand } from './Brand';
import './sidebar.css';

const components = SECTION_GROUPS.filter(group => group.label !== '基础');
const links = [
  ...PAGES,
  ...COMPONENTS.filter(section => section.group === '基础').map(({ group, id, path, title }) => ({
    group, path, label: title, icon: id === 'typography' ? TypeIcon : Pipette,
  })),
];

function Directory({ id, expanded }: { id: 'components' | 'templates'; expanded: boolean }) {
  const search = usePreviewSearch();
  const [open, setOpen] = useState(expanded);
  const page = PAGES.find(item => item.id === id)!;
  const groups = id === 'templates' ? TEMPLATE_GROUPS : components;
  return <>
    <div className="nav-group">{page.group}</div>
    <div className="nav-disclosure">
      <div className="nav-row">
        <NavLink to={{ pathname: page.path, search }} end className="nav-item nav-item-group">
          <page.icon size={16} trigger="auto" />
          <span>{page.label}</span>
        </NavLink>
        <button type="button" className="nav-caret" data-open={open || undefined} aria-expanded={open}
          aria-label={(open ? '收起' : '展开') + page.group + '列表'} onClick={() => setOpen(value => !value)}>
          <CircleChevronRight className="nav-caret-mark" trigger="auto" />
        </button>
      </div>
      {open && <div className="nav-views">
        {groups.map(group => <div key={group.label} className="nav-view-group">
          <span className="nav-view-label">{group.label}</span>
          {group.sections.map(item => <NavLink key={item.path} to={{ pathname: item.path, search }} className="nav-view">
            {item.title}
          </NavLink>)}
        </div>)}
      </div>}
    </div>
  </>;
}

export function Sidebar({ onCollapse }: { onCollapse?: () => void }) {
  const { pathname } = useLocation();
  const search = usePreviewSearch();
  const templates = pathname.startsWith('/templates');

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
        <Brand />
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

        <Directory key={'templates-' + templates} id="templates" expanded={templates} />
        <Directory key={'components-' + templates} id="components" expanded={!templates} />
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
