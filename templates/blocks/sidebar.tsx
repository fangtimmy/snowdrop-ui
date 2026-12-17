import { useState, type ReactNode } from 'react';
import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar';
import { Button } from '@ui-sdk/react/button';
import {
  BookOpen,
  CreditCard,
  Layers,
  LayoutGrid,
  Plus,
  Rocket,
  Users,
  type KubaiIconComponent,
} from 'kubai-icons-react/line';

/**
 * A navigation rail: a header, a scrolling body of groups, and a footer that
 * holds the account. It is the region `app-shell` puts in its sidebar column,
 * and it carries the same classes there, so the two blocks cannot drift.
 *
 * Copy this file and replace the placeholder rows with router links: keep
 * `aria-current="page"` on the open one, and the rest of the rail follows.
 * Width and the collapsed state live in `styles/compositions/sidebar.css`.
 */
export type NavItem = {
  id: string;
  label: string;
  icon: KubaiIconComponent;
  /** A count or a short status, shown at the end of the row. */
  badge?: string;
  tone?: 'warning';
};

export type NavGroup = {
  id: string;
  label: string;
  items: NavItem[];
};

const GROUPS: NavGroup[] = [
  {
    id: 'work',
    label: '工作',
    items: [
      { id: 'design-system', label: '设计系统', icon: Layers },
      { id: 'release-board', label: '发布面板', icon: Rocket },
      { id: 'billing', label: '计费后台', icon: CreditCard, badge: '3', tone: 'warning' },
    ],
  },
  {
    id: 'team',
    label: '团队',
    items: [
      { id: 'members', label: '成员目录', icon: Users, badge: '12' },
      { id: 'guide', label: '使用指南', icon: BookOpen },
    ],
  },
];

export default function Sidebar({
  groups = GROUPS,
  onNavigate,
  current = 'release-board',
  collapsed = false,
  state = 'ready',
  label = '工作区',
  header,
  footer,
}: {
  groups?: NavGroup[];
  current?: string;
  onNavigate?: (id: string) => void;
  /** Icon-only rail; the label stays in `title` for the pointer. */
  collapsed?: boolean;
  state?: 'ready' | 'empty';
  label?: string;
  header?: ReactNode;
  footer?: ReactNode;
}) {
  const [active, setActive] = useState(current);
  const [added, create] = useState('');
  const [editing, edit] = useState(false);
  const sections = added ? [{ id: 'projects', label: '项目', items: [{ id: 'new', label: added, icon: Layers }] as NavItem[] }] : groups;
  return (
    <aside className="sidebar" data-collapsed={collapsed || undefined} aria-label={label}>
      <div className="sidebar-header">
        {header ?? (
          <>
            <span className="sidebar-mark"><LayoutGrid trigger="auto" /></span>
            <span className="sidebar-workspace">设计系统</span>
          </>
        )}
      </div>

      <nav className="sidebar-body" aria-label={label} tabIndex={0}>
        {state === 'empty' && !added ? (
          <div className="sidebar-empty">
            <p className="sidebar-empty-title">还没有项目</p>
            <p className="sidebar-empty-note">新建项目后，它会出现在这里。</p>
            {editing ? <form className="stack" onSubmit={event => {
              event.preventDefault();
              const name = String(new FormData(event.currentTarget).get('name')).trim();
              if (name) { create(name); setActive('new'); }
            }}>
              <input className="input" name="name" aria-label="项目名称" required />
              <Button type="submit" data-size="sm">创建</Button>
            </form> : <Button data-size="sm" data-variant="ghost" onClick={() => edit(true)}>
              <Plus trigger="auto" />
              新建项目
            </Button>}
          </div>
        ) : sections.map((group) => (
          <div className="sidebar-group" key={group.id}>
            <p className="sidebar-group-label">{group.label}</p>
            {group.items.map(({ id, label: name, icon: Icon, badge, tone }) => (
              <button type="button" onClick={() => { setActive(id); onNavigate?.(id); }}
                key={id}
                className="sidebar-item"
                aria-current={id === active ? 'page' : undefined}
                title={collapsed ? name : undefined}
              >
                <Icon trigger="auto" />
                <span className="sidebar-item-label">{name}</span>
                {badge && <span className="badge" data-variant="ghost" data-tone={tone}>{badge}</span>}
              </button>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        {footer ?? (
          <>
            <Avatar data-size="xs"><AvatarFallback>林</AvatarFallback></Avatar>
            <span className="sidebar-user">
              <span className="sidebar-user-name">林知</span>
              <span className="sidebar-user-role">管理员 · 2026-11-12</span>
            </span>
          </>
        )}
      </div>
    </aside>
  );
}
