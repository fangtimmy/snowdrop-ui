import { useState, type ReactNode } from 'react';
import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar';
import { Button } from '@ui-sdk/react/button';
import { Input } from '@ui-sdk/react/input';
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu';
import {
  BookOpen,
  ChevronRight,
  CreditCard,
  Layers,
  LayoutGrid,
  PanelLeft,
  Plus,
  Rocket,
  Search,
  Smartphone,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react';

/**
 * Four slots around one scrolling area: a bar, a rail, the content, and an
 * optional column on the right. The defaults are a working project page, so
 * `<AppShell />` alone is a complete frame; pass any slot to replace a region.
 *
 * The bar and the rail use the classes of the `navbar` and `sidebar` blocks
 * (`styles/compositions/navbar.css`, `sidebar.css`), which is what keeps the
 * three blocks one language. Below 400px of its own width the rail becomes an
 * overlay drawer over the content, opened from the bar and closed with the
 * scrim, the drawer's own button or Escape — the width comes from a container
 * query, never from JS.
 */
type Project = {
  id: string;
  label: string;
  icon: LucideIcon;
  owner: string;
  status: string;
  tone?: 'success' | 'warning';
  date: string;
};

const PROJECTS: Project[] = [
  { id: 'design-system', label: '设计系统', icon: Layers, owner: '林知', status: '已发布', tone: 'success', date: '11-12' },
  { id: 'release-board', label: '发布面板', icon: Rocket, owner: '陈默', status: '评审中', date: '11-12' },
  { id: 'billing', label: '计费后台', icon: CreditCard, owner: '周野', status: '风险', tone: 'warning', date: '11-09' },
  { id: 'mobile', label: '移动端工作台', icon: Smartphone, owner: '吴桐', status: '进行中', date: '11-06' },
];

const TEAM = [
  { id: 'members', label: '成员目录', icon: Users, badge: '12' },
  { id: 'guide', label: '使用指南', icon: BookOpen },
];

function AccountMenu() {
  return (
    <Menu>
      <MenuTrigger data-size="icon" data-variant="ghost" aria-label="林知的账户">
        <Avatar data-size="xs"><AvatarFallback>林</AvatarFallback></Avatar>
      </MenuTrigger>
      <MenuContent align="end">
        <MenuItem value="profile">个人资料</MenuItem>
        <MenuItem value="workspace">工作区设置</MenuItem>
        <MenuSeparator />
        <MenuItem value="signout">退出登录</MenuItem>
      </MenuContent>
    </Menu>
  );
}

function DefaultSidebar({ onClose }: { onClose: () => void }) {
  return (
    <aside className="sidebar" aria-label="工作区">
      <div className="sidebar-header">
        <span className="sidebar-mark"><LayoutGrid aria-hidden="true" /></span>
        <span className="sidebar-workspace">设计系统</span>
        <Button className="app-shell-close" data-size="icon-sm" data-variant="ghost" aria-label="关闭导航" onClick={onClose}>
          <X aria-hidden="true" />
        </Button>
      </div>
      <nav className="sidebar-body" aria-label="工作区" tabIndex={0}>
        <div className="sidebar-group">
          <p className="sidebar-group-label">工作</p>
          {PROJECTS.map(({ id, label, icon: Icon }) => (
            <span key={id} className="sidebar-item" aria-current={id === 'release-board' ? 'page' : undefined} title={label}>
              <Icon aria-hidden="true" />
              <span className="sidebar-item-label">{label}</span>
            </span>
          ))}
        </div>
        <div className="sidebar-group">
          <p className="sidebar-group-label">团队</p>
          {TEAM.map(({ id, label, icon: Icon, badge }) => (
            <span key={id} className="sidebar-item" title={label}>
              <Icon aria-hidden="true" />
              <span className="sidebar-item-label">{label}</span>
              {badge && <span className="badge" data-variant="ghost">{badge}</span>}
            </span>
          ))}
        </div>
      </nav>
      <div className="sidebar-footer">
        <Avatar data-size="xs"><AvatarFallback>林</AvatarFallback></Avatar>
        <span className="sidebar-user">
          <span className="sidebar-user-name">林知</span>
          <span className="sidebar-user-role">管理员 · 2026-11-12</span>
        </span>
      </div>
    </aside>
  );
}

function DefaultContent() {
  return (
    <>
      <header className="app-shell-head">
        <div className="app-shell-heading">
          <h3 className="app-shell-title">发布面板</h3>
          <p className="app-shell-note">设计系统 · 2026-11-12 更新</p>
        </div>
        <Button data-size="sm" data-variant="primary">
          <Plus aria-hidden="true" />
          新建项目
        </Button>
      </header>
      <div className="panel">
        <ul className="app-shell-rows">
          {PROJECTS.map(({ id, label, owner, status, tone, date }) => (
            <li className="app-shell-row" key={id}>
              <span className="app-shell-row-name">{label}</span>
              <span className="app-shell-row-owner">{owner}</span>
              <span className="badge" data-tone={tone}>{status}</span>
              <span className="app-shell-row-date">{date}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default function AppShell({
  navbar,
  sidebar,
  aside,
  children,
  sidebarVariant = 'inset',
  scrollMode = 'content',
}: {
  navbar?: ReactNode;
  sidebar?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
  sidebarVariant?: 'inset' | 'floating';
  scrollMode?: 'page' | 'content';
}) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div
      className="app-shell"
      data-sidebar={sidebarVariant}
      data-scroll={scrollMode}
      data-sidebar-open={open || undefined}
      /* The scroller moves with `scrollMode`: in `page` the shell itself scrolls,
         so the shell is the region that has to be reachable from the keyboard. */
      tabIndex={scrollMode === 'page' ? 0 : undefined}
      onKeyDown={(event) => { if (event.key === 'Escape') close(); }}
    >
      <div className="app-shell-navbar">
        {navbar ?? (
          <header className="navbar" data-bordered>
            <div className="navbar-brand">
              <Button className="app-shell-menu" data-size="icon-sm" data-variant="ghost" aria-label="打开导航" aria-expanded={open} onClick={() => setOpen(true)}>
                <PanelLeft aria-hidden="true" />
              </Button>
              <span className="navbar-brand-mark"><Layers aria-hidden="true" /></span>
              Atlas
            </div>
            <div className="navbar-start">
              <nav className="breadcrumbs" aria-label="当前位置">
                <span className="navbar-path-parent">设计系统</span>
                <ChevronRight aria-hidden="true" />
                <span className="navbar-page" aria-current="page">发布面板</span>
              </nav>
            </div>
            <div className="navbar-center">
              <div className="navbar-search input-group">
                <Search aria-hidden="true" />
                <Input aria-label="搜索项目" placeholder="搜索项目、成员或日期" />
              </div>
            </div>
            <div className="navbar-end"><AccountMenu /></div>
          </header>
        )}
      </div>

      <div className="app-shell-sidebar">{sidebar ?? <DefaultSidebar onClose={close} />}</div>

      {/* Both scrolling regions take focus: a reader who cannot use a pointer
          still has to be able to scroll them from the keyboard. */}      <div className="app-shell-content" tabIndex={scrollMode === 'content' ? 0 : undefined}>
        {children ?? <DefaultContent />}
      </div>

      {aside && <div className="app-shell-aside" tabIndex={0}>{aside}</div>}

      <button type="button" className="app-shell-scrim" aria-label="关闭导航" tabIndex={-1} onClick={close} />
    </div>
  );
}
