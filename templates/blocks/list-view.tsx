import { useMemo, useState } from 'react';
import { Button } from '@ui-sdk/react/button';
import { Checkbox, CheckboxIndicator, type CheckedState } from '@ui-sdk/react/checkbox';
import {
  Pagination,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
} from '@ui-sdk/react/pagination';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectTrigger,
  SelectValue,
} from '@ui-sdk/react/select';
import {
  ArrowUpDown,
  Check,
  ChevronLeft,
  ChevronRight,
  Search,
  UserPlus,
  Users,
} from 'kubai-icons-react/line';

/**
 * List view: the member directory of one workspace. Heading, toolbar, column
 * band, selectable rows, and a foot that pages.
 *
 * Copy this file. It needs `styles/compositions/list-view.css` and nothing else
 * from the handbook. The toolbar holds the three things a directory always
 * asks — search by name or email, filter by role, order by name or by activity —
 * and each is a control in the panel, not a second header.
 *
 * Selection is batch selection, so the row is a label around a checkbox: the
 * whole line is the target, the checkbox is the state, and the band above the
 * rows selects the page. A member who left keeps the row (the record is the
 * point) but loses the checkbox, which is why 吴桐 reads as 已停用 and cannot be
 * picked. The block owns all three pieces of state on purpose: a directory is
 * not an SDK widget, so there is no primitive whose state this would fight.
 */

export type MemberRole = '所有者' | '管理员' | '编辑者' | '只读';

export type Member = {
  id: string;
  name: string;
  email: string;
  role: MemberRole;
  /** The last thing they did, in the workspace timezone; rows are ordered by it. */
  active: string;
  /** One glyph for the avatar: 林, 陈. */
  initials: string;
  /** Left the team: the row stays for the record, the checkbox does not. */
  suspended?: boolean;
};

export const members: Member[] = [
  { id: 'lin', name: '林知', email: 'lin.zhi@designsystem.cn', role: '所有者', active: '今天 09:58', initials: '林' },
  { id: 'chen', name: '陈默', email: 'chen.mo@designsystem.cn', role: '管理员', active: '今天 09:41', initials: '陈' },
  { id: 'zhou', name: '周野', email: 'zhou.ye@designsystem.cn', role: '编辑者', active: '昨天 18:20', initials: '周' },
  { id: 'su', name: '苏晓', email: 'su.xiao@designsystem.cn', role: '编辑者', active: '11-10 14:05', initials: '苏' },
  { id: 'he', name: '何岸', email: 'he.an@designsystem.cn', role: '只读', active: '11-06 11:12', initials: '何' },
  { id: 'wu', name: '吴桐', email: 'wu.tong@designsystem.cn', role: '只读', active: '2026-10-28', initials: '吴', suspended: true },
];

/** The role filter's resting value: no role is excluded. */
const EVERY_ROLE = '全部角色';

export interface ListViewProps {
  title?: string;
  note?: string;
  members?: Member[];
  /** Start with a search term typed in, so a page can show the no-result state. */
  initialQuery?: string;
  initialRole?: MemberRole | typeof EVERY_ROLE;
  /** Rows picked on mount. */
  defaultSelected?: string[];
  /** Rows per page; the panel is photographed with four. */
  pageSize?: number;
  /** What "this workspace has nobody yet" means for this directory. */
  empty?: { title: string; description: string };
}

export default function ListView({
  title = '成员',
  note = '工作区 · 设计系统',
  members: roster = members,
  initialQuery = '',
  initialRole = EVERY_ROLE,
  defaultSelected = [],
  pageSize = 4,
  empty,
}: ListViewProps) {
  const [people, setPeople] = useState(roster);
  const [query, setQuery] = useState(initialQuery);
  const [role, setRole] = useState<MemberRole | typeof EVERY_ROLE>(initialRole);
  const [byName, setByName] = useState(false);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string[]>(defaultSelected);

  const shown = useMemo(() => {
    const term = query.trim().toLowerCase();
    const matches = people.filter((member) => {
      const text = `${member.name}${member.email}${member.role}`.toLowerCase();
      return (term === '' || text.includes(term)) && (role === EVERY_ROLE || member.role === role);
    });
    return byName ? [...matches].sort((a, b) => a.name.localeCompare(b.name, 'zh-Hans-CN')) : matches;
  }, [people, query, role, byName]);

  /* A filter can shorten the set under the reader: clamp instead of showing an
     empty page 2 that still claims to be page 2. */
  const pageCount = Math.max(1, Math.ceil(shown.length / pageSize));
  const current = Math.min(page, pageCount);
  const start = (current - 1) * pageSize;
  const visible = shown.slice(start, start + pageSize);
  const filtered = query.trim() !== '' || role !== EVERY_ROLE;

  const pickable = visible.filter((member) => !member.suspended);
  const picked = pickable.filter((member) => selected.includes(member.id));
  const allPicked = pickable.length > 0 && picked.length === pickable.length;
  const somePicked = picked.length > 0 && !allPicked;
  const owners = people.filter((member) => selected.includes(member.id) && member.role === '所有者');

  const pick = (id: string, on: boolean) => setSelected((current) =>
    on ? (current.includes(id) ? current : [...current, id]) : current.filter((each) => each !== id));

  const pickPage = (state: CheckedState) => setSelected((current) => {
    const ids = pickable.map((member) => member.id);
    const rest = current.filter((each) => !ids.includes(each));
    return state === false ? rest : [...rest, ...ids];
  });

  const applyRole = (next: MemberRole) => {
    setPeople((current) => current.map((member) =>
      selected.includes(member.id) ? { ...member, role: next, suspended: false } : member));
    setSelected([]);
  };

  const clear = () => {
    setQuery('');
    setRole(EVERY_ROLE);
    setPage(1);
  };

  return (
    <div className="list-view">
      <div className="list-view-head">
        <div className="list-view-heading">
          <h3 className="list-view-title">{title}</h3>
          <p className="list-view-note">{note}</p>
        </div>
        <Button data-size="sm" data-variant="primary">
          <UserPlus trigger="auto" />
          邀请成员
        </Button>
      </div>

      <div className="list-view-toolbar">
        <div className="input-group list-view-search">
          <Search trigger="auto" />
          <input
            className="input"
            type="search"
            placeholder="搜索姓名或邮箱"
            aria-label="搜索姓名或邮箱"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
          />
        </div>

        <span className="list-view-filter">
          <Select
            value={role}
            onValueChange={(next) => {
              if (!next) return;
              setRole(next as MemberRole | typeof EVERY_ROLE);
              setPage(1);
            }}
            name="role"
          >
            <SelectTrigger data-size="sm" aria-label="按角色筛选">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[EVERY_ROLE, '所有者', '管理员', '编辑者', '只读'].map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                  <SelectItemIndicator><Check trigger="auto" /></SelectItemIndicator>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </span>

        <Button data-size="sm" data-variant="ghost" onClick={() => setByName((value) => !value)}>
          <ArrowUpDown trigger="auto" />
          {byName ? '按姓名' : '按活跃'}
        </Button>
      </div>

      {selected.length > 0 && (
        <div className="list-view-selection">
          <p className="list-view-selection-count" role="status">
            已选 {selected.length} 位{owners.length > 0 && ' · 所有者不能批量修改'}
          </p>
          <div className="list-view-selection-actions">
            <Button data-size="sm" data-variant="ghost" disabled={owners.length > 0} onClick={() => applyRole('只读')}>
              设为只读
            </Button>
            <Button data-size="sm" data-variant="ghost" data-tone="danger" disabled={owners.length > 0} onClick={() => applyRole('编辑者')}>
              恢复编辑
            </Button>
            <Button data-size="sm" data-variant="text" onClick={() => setSelected([])}>取消选择</Button>
          </div>
        </div>
      )}

      <div className="list-view-band">
        <label className="list-view-check">
          <Checkbox
            checked={allPicked ? true : somePicked ? 'indeterminate' : false}
            onCheckedChange={pickPage}
            disabled={pickable.length === 0}
            aria-label={`选择本页 ${pickable.length} 位成员`}
          >
            <CheckboxIndicator />
          </Checkbox>
        </label>
        <span className="list-view-band-caption" data-column="member">成员</span>
        <span className="list-view-band-caption" data-column="role">角色</span>
        <span className="list-view-band-caption" data-column="active">最近活跃</span>
        <span className="list-view-band-caption" data-column="status">状态</span>
      </div>

      {visible.length > 0 ? (
        <ul className="list-view-rows">
          {visible.map((member) => (
            <li key={member.id}>
              <label className="list-view-row" data-suspended={member.suspended || undefined}>
                <span className="list-view-check">
                  <Checkbox
                    checked={selected.includes(member.id)}
                    disabled={member.suspended}
                    onCheckedChange={(next) => pick(member.id, next === true)}
                    aria-label={`选择 ${member.name}`}
                  >
                    <CheckboxIndicator />
                  </Checkbox>
                </span>
                <span className="list-view-person">
                  <span className="list-view-avatar" aria-hidden="true">{member.initials}</span>
                  <span className="list-view-copy">
                    <span className="list-view-name" title={member.name}>{member.name}</span>
                    <span className="list-view-email" title={member.email}>{member.email}</span>
                  </span>
                </span>
                <span className="list-view-role">{member.role}</span>
                <span className="list-view-active">{member.active}</span>
                <span className="list-view-status">
                  {member.suspended
                    ? <span className="badge">已停用</span>
                    : <span className="badge" data-tone="success">在用</span>}
                </span>
              </label>
            </li>
          ))}
        </ul>
      ) : (
        <div className="list-view-empty">
          <span className="list-view-empty-icon" aria-hidden="true">
            {people.length === 0 ? <Users trigger="auto" /> : <Search trigger="auto" />}
          </span>
          <p className="list-view-empty-title">
            {people.length === 0
              ? empty?.title ?? '这个工作区还没有成员'
              : '没有匹配的成员'}
          </p>
          <p className="list-view-empty-note">
            {people.length === 0
              ? empty?.description ?? '邀请第一位成员后，他会带着角色和活跃时间出现在这里。'
              : '换一个关键词，或把角色切回「全部角色」。还没接受邀请的人不在这份目录里。'}
          </p>
          {people.length === 0
            ? <Button data-size="sm" data-variant="primary">邀请成员</Button>
            : <Button data-size="sm" onClick={clear}>清除筛选</Button>}
        </div>
      )}

      <div className="list-view-foot">
        <span className="list-view-foot-count">
          {filtered ? `筛选后 ${shown.length} / ${people.length} 位` : `共 ${people.length} 位`}
          {shown.length > 0 && ` · 显示 ${start + 1}–${Math.min(start + pageSize, shown.length)}`}
        </span>
        {pageCount > 1 && (
          <Pagination
            aria-label="成员分页"
            total={shown.length}
            pageSize={pageSize}
            page={current}
            onPageChange={setPage}
          >
            <PaginationList>
              {({ items }) => (
                <>
                  <PaginationItem>
                    <PaginationPrevious aria-label="上一页"><ChevronLeft trigger="auto" /></PaginationPrevious>
                  </PaginationItem>
                  {items.map((item, index) => (
                    <PaginationItem key={typeof item === 'number' ? item : `gap-${index}`}>
                      {typeof item === 'number'
                        ? <PaginationLink page={item} />
                        : <PaginationEllipsis />}
                    </PaginationItem>
                  ))}
                  <PaginationItem>
                    <PaginationNext aria-label="下一页"><ChevronRight trigger="auto" /></PaginationNext>
                  </PaginationItem>
                </>
              )}
            </PaginationList>
          </Pagination>
        )}
      </div>
    </div>
  );
}
