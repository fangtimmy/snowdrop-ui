import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTitle } from '@ui-sdk/react/dialog';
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
  SidebarIcon,
  Plus,
  Rocket,
  Search,
  Smartphone,
  Users,
  X,
  type KubaiIconComponent,
} from 'kubai-icons-react/line';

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
  icon: KubaiIconComponent;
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

function AccountMenu({ show }: { show: (name: string) => void }) {
  return (
    <Menu>
      <MenuTrigger data-size="icon" data-variant="ghost" aria-label="林知的账户">
        <Avatar data-size="xs"><AvatarFallback>林</AvatarFallback></Avatar>
      </MenuTrigger>
      <MenuContent align="end">
        <MenuItem value="profile" onSelect={() => show('个人资料')}>个人资料</MenuItem>
        <MenuItem value="workspace" onSelect={() => show('工作区设置')}>工作区设置</MenuItem>
        <MenuSeparator />
        <MenuItem value="signout" onSelect={() => show('退出登录')}>退出登录</MenuItem>
      </MenuContent>
    </Menu>
  );
}

function DefaultSidebar({ onClose, projects, active, navigate }: {
  onClose: () => void; projects: Project[]; active: string; navigate: (id: string) => void;
}) {
  return (
    <aside className="sidebar" aria-label="工作区">
      <div className="sidebar-header">
        <span className="sidebar-mark"><LayoutGrid trigger="auto" /></span>
        <span className="sidebar-workspace">设计系统</span>
        <Button className="app-shell-close" data-size="icon-sm" data-variant="ghost" aria-label="关闭导航" onClick={onClose}>
          <X trigger="auto" />
        </Button>
      </div>
      <nav className="sidebar-body" aria-label="工作区" tabIndex={0}>
        <div className="sidebar-group">
          <p className="sidebar-group-label">工作</p>
          {projects.map(({ id, label, icon: Icon }) => (
            <button type="button" key={id} className="sidebar-item" onClick={() => navigate(id)} aria-current={id === active ? 'page' : undefined} title={label}>
              <Icon trigger="auto" />
              <span className="sidebar-item-label">{label}</span>
            </button>
          ))}
        </div>
        <div className="sidebar-group">
          <p className="sidebar-group-label">团队</p>
          {TEAM.map(({ id, label, icon: Icon, badge }) => (
            <button type="button" key={id} className="sidebar-item" onClick={() => navigate(id)} aria-current={id === active ? 'page' : undefined} title={label}>
              <Icon trigger="auto" />
              <span className="sidebar-item-label">{label}</span>
              {badge && <span className="badge" data-variant="ghost">{badge}</span>}
            </button>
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

function DefaultContent({ projects, title, add }: { projects: Project[]; title: string; add: () => void }) {
  return (
    <>
      <header className="app-shell-head">
        <div className="app-shell-heading">
          <h3 className="app-shell-title">{title}</h3>
          <p className="app-shell-note">设计系统 · 2026-11-12 更新</p>
        </div>
        <Button data-size="sm" data-variant="primary" onClick={add}>
          <Plus trigger="auto" />
          新建项目
        </Button>
      </header>
      <div className="panel">
        <ul className="app-shell-rows">
          {!projects.length && <li className="app-shell-row">没有符合条件的项目</li>}
          {projects.map(({ id, label, owner, status, tone, date }) => (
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
  const [projects, setProjects] = useState(PROJECTS);
  const [modal, show] = useState('');
  const [active, select] = useState('release-board');
  const [query, search] = useState('');
  const title = [...projects, ...TEAM].find(item => item.id === active)?.label ?? '项目';
  const visible = projects.filter(item => [item.label, item.date, item.owner].join(' ').includes(query.trim()));
  function navigate(id: string) { select(id); search(''); close(); }
  function create(label: string) {
    const id = crypto.randomUUID();
    setProjects([{ id, label, icon: Layers, owner: '林知', date: '今天', status: '待处理' }, ...projects]);
    navigate(id);
  }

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
                <SidebarIcon trigger="auto" />
              </Button>
              <span className="navbar-brand-mark"><Layers trigger="auto" /></span>
              Atlas
            </div>
            <div className="navbar-start">
              <nav className="breadcrumbs" aria-label="当前位置">
                <span className="navbar-path-parent">设计系统</span>
                <ChevronRight trigger="auto" />
                <span className="navbar-page" aria-current="page">{title}</span>
              </nav>
            </div>
            <div className="navbar-center">
              <div className="navbar-search input-group">
                <Search trigger="auto" />
                <Input value={query} onValueChange={search} aria-label="搜索项目" placeholder="搜索项目、成员或日期" />
              </div>
            </div>
            <div className="navbar-end"><AccountMenu show={show} /></div>
          </header>
        )}
      </div>

      <div className="app-shell-sidebar">{sidebar ?? <DefaultSidebar projects={projects} navigate={navigate} active={active} onClose={close} />}</div>

      {/* Both scrolling regions take focus: a reader who cannot use a pointer
          still has to be able to scroll them from the keyboard. */}      <div className="app-shell-content" tabIndex={scrollMode === 'content' ? 0 : undefined}>
        {children ?? (active === 'guide' ? <p>用顶栏搜索项目、负责人或日期，选择侧栏中的项目查看进度。</p> :
          active === 'members' ? <div className="panel stack">{[...new Set(visible.map(item => item.owner))].map(owner => <span key={owner}>{owner} · {visible.filter(item => item.owner === owner).length} 个项目</span>)}</div> :
          <DefaultContent projects={visible} title={title} add={() => show('新建项目')} />)}
      </div>

      {modal && <Dialog open onOpenChange={open => { if (!open) show(''); }}>
        <DialogBackdrop />
        <DialogContent>
          <DialogTitle>{modal}</DialogTitle>
          <div className="dialog-body stack">
            {modal === '新建项目' ? <form className="stack" onSubmit={event => {
              event.preventDefault();
              const name = String(new FormData(event.currentTarget).get('project')).trim();
              if (!name) return;
              create(name); show('');
            }}>
              <label className="field">项目名称<input className="input" required name="project" /></label>
              <Button type="submit" data-variant="primary">创建</Button>
            </form> : <p>{modal === '个人资料' ? '林知 · 管理员' : modal === '工作区设置' ? '设计系统 · 团队空间 · 25 席' : modal === '快捷键' ? '在搜索框输入关键词，按回车查看匹配的项目。' : '当前为本地预览，没有已登录的账号。'}</p>}
            <DialogClose>关闭</DialogClose>
          </div>
        </DialogContent>
      </Dialog>}
      {aside && <div className="app-shell-aside" tabIndex={0}>{aside}</div>}

      <button type="button" className="app-shell-scrim" aria-label="关闭导航" tabIndex={-1} onClick={close} />
    </div>
  );
}
