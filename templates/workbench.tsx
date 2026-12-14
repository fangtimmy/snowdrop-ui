import { useRef, useState, type FormEvent } from 'react';
import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar';
import { Button } from '@ui-sdk/react/button';
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@ui-sdk/react/dialog';
import { Pagination, PaginationEllipsis, PaginationItem, PaginationLink, PaginationList, PaginationNext, PaginationPrevious } from '@ui-sdk/react/pagination';
import { Progress, ProgressIndicator, ProgressTrack } from '@ui-sdk/react/progress';
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control';
import {
  Bell,
  ChevronLeft,
  ChevronRight,
  Folder,
  LayoutGrid,
  Plus,
  Search,
  Settings,
  Users,
  type LucideIcon,
} from 'lucide-react';

type Filter = 'all' | 'active' | 'done';
type Project = {
  id: number;
  name: string;
  detail: string;
  owner: string;
  status: '进行中' | '风险' | '已完成' | '待处理';
  progress: number;
  updated: string;
};

const pageSize = 4;
const toneByStatus = { 进行中: undefined, 风险: 'warning', 已完成: 'success', 待处理: undefined } as const;
const initialProjects: Project[] = [
  { id: 1, name: '设计系统', detail: '组件与文档', owner: '林知', status: '进行中', progress: 64, updated: '今天 10:24' },
  { id: 2, name: '计费后台', detail: '订阅与发票', owner: '陈默', status: '进行中', progress: 38, updated: '昨天 16:02' },
  { id: 3, name: '移动端工作台', detail: 'iOS 与 Android', owner: '周野', status: '风险', progress: 22, updated: '11月19日' },
  { id: 4, name: '成员目录', detail: '权限与邀请', owner: '吴桐', status: '已完成', progress: 100, updated: '11月16日' },
  { id: 5, name: '使用指南', detail: '帮助与入门', owner: '林知', status: '已完成', progress: 100, updated: '11月15日' },
  { id: 6, name: '数据看板', detail: '指标与报表', owner: '周野', status: '进行中', progress: 45, updated: '11月14日' },
  { id: 7, name: '站内搜索', detail: '索引与结果', owner: '陈默', status: '待处理', progress: 0, updated: '11月13日' },
];

function NavItem({ children, current, icon: Icon }: { children: string; current?: boolean; icon: LucideIcon }) {
  return (
    <span className="tpl-nav-item" aria-current={current ? 'page' : undefined} data-placeholder={!current || undefined} title={current ? undefined : '预览中未接入'}>
      <Icon aria-hidden="true" />
      {children}
    </span>
  );
}

function focusScrollableTable(frame: HTMLDivElement) {
  const observer = new ResizeObserver(() => {
    if (frame.scrollWidth > frame.clientWidth + 1) frame.tabIndex = 0;
    else frame.removeAttribute('tabindex');
  });
  observer.observe(frame);
  observer.observe(frame.querySelector('table')!);
  return () => observer.disconnect();
}

export function WorkbenchTemplate() {
  const [projects, setProjects] = useState(initialProjects);
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [createOpen, setCreateOpen] = useState(false);
  const [projectName, setProjectName] = useState('');
  const [announcement, setAnnouncement] = useState('');
  const search = useRef<HTMLInputElement>(null);

  const counts = { active: 0, done: 0, todo: 0, risk: 0 };
  for (const project of projects) {
    if (project.status === '已完成') counts.done++;
    else if (project.status === '待处理') counts.todo++;
    else counts.active++;
    if (project.status === '风险') counts.risk++;
  }
  const term = query.trim().toLowerCase();
  const matches = projects.filter((project) => {
    const matchesQuery = [project.name, project.detail, project.owner].some((text) => text.toLowerCase().includes(term));
    const matchesFilter = filter === 'all' || (filter === 'active'
      ? project.status === '进行中' || project.status === '风险'
      : project.status === '已完成');
    return matchesQuery && matchesFilter;
  });
  const pageCount = Math.ceil(matches.length / pageSize);
  const pageRows = matches.slice((page - 1) * pageSize, page * pageSize);

  function reset() {
    setQuery('');
    setFilter('all');
    setPage(1);
  }

  function createProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = projectName.trim();
    if (!name) return;
    setProjects((current) => [
      { id: current.length + 1, name, detail: '暂无说明', owner: '林知', status: '待处理', progress: 0, updated: '刚刚' },
      ...current,
    ]);
    reset();
    setAnnouncement(`已新建项目：${name}`);
    setCreateOpen(false);
  }

  return (
    <div className="tpl tpl-workbench">
      <div className="tpl-shell">
        <aside className="tpl-rail">
          <div className="tpl-brand">
            <span className="tpl-brand-mark"><LayoutGrid aria-hidden="true" /></span>
            Atlas
          </div>

          <nav className="tpl-nav" aria-label="工作区">
            <div className="tpl-nav-group">
              <p className="tpl-nav-label">工作区</p>
              <NavItem icon={LayoutGrid}>概览</NavItem>
              <NavItem icon={Folder} current>项目</NavItem>
              <NavItem icon={Users}>成员</NavItem>
              <NavItem icon={Settings}>设置</NavItem>
            </div>
          </nav>

          <div className="tpl-rail-foot">
            <div className="tpl-user">
              <Avatar data-size="sm"><AvatarFallback>林</AvatarFallback></Avatar>
              <div className="tpl-user-copy">
                <span className="tpl-user-name">林知</span>
                <span className="tpl-user-meta">产品设计</span>
              </div>
            </div>
          </div>
        </aside>

        {/* A scroll container is a keyboard surface: without a tab stop the panel is
            unreachable without a pointer, which axe reports as
            scrollable-region-focusable. Chromium's layout did not flag it here, but the
            region scrolls in every engine. */}
        <div className="tpl-main" tabIndex={0}>
          <header className="tpl-topbar">
            <span className="tpl-crumb">Atlas / 工作区 / <strong>项目</strong></span>
            <div className="tpl-topbar-actions">
              <Button data-size="icon-sm" data-variant="ghost" aria-label="搜索项目" onClick={() => search.current?.focus()}>
                <Search aria-hidden="true" />
              </Button>
              <Button data-size="icon-sm" data-variant="ghost" aria-label="通知（预览中未接入）" title="预览中未接入" disabled>
                <Bell aria-hidden="true" />
              </Button>
            </div>
          </header>

          <div className="tpl-content">
            <div className="tpl-page-head">
              <div>
                <p className="tpl-eyebrow">工作区</p>
                <h1>项目</h1>
                <p>跟踪进行中的工作、负责人和交付进度。</p>
              </div>
              <div className="tpl-actions">
                <Button data-size="sm" data-variant="ghost" title="预览中未接入" disabled>导入</Button>
                <Dialog open={createOpen} onOpenChange={(open) => {
                  if (open) setProjectName('');
                  setCreateOpen(open);
                }}>
                  <DialogTrigger data-size="sm" data-variant="primary">
                    <Plus aria-hidden="true" />
                    新建项目
                  </DialogTrigger>
                  <DialogBackdrop />
                  <DialogContent>
                    <DialogTitle>新建项目</DialogTitle>
                    <DialogDescription>项目只添加到当前预览，刷新后不会保留。</DialogDescription>
                    <form className="tpl-stack" onSubmit={createProject}>
                      <label className="field">
                        <span className="field-label">项目名称</span>
                        <input className="input" name="projectName" value={projectName} onChange={(event) => setProjectName(event.target.value)} maxLength={40} required />
                      </label>
                      <div className="dialog-actions">
                        <DialogClose data-variant="ghost">取消</DialogClose>
                        <Button data-variant="primary" type="submit" disabled={!projectName.trim()}>创建项目</Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
            <span className="visually-hidden" role="status">{announcement}</span>

            <div className="tpl-metrics">
              <div className="tpl-metric">
                <span>进行中</span>
                <strong>{counts.active}</strong>
                <small data-warning={counts.risk > 0 || undefined}>其中 {counts.risk} 个有风险</small>
              </div>
              <div className="tpl-metric">
                <span>已完成</span>
                <strong>{counts.done}</strong>
                <small>已交付项目</small>
              </div>
              <div className="tpl-metric">
                <span>待处理</span>
                <strong>{counts.todo}</strong>
                <small>还未开始</small>
              </div>
            </div>

            <div className="tpl-toolbar">
              <SegmentedControl
                value={filter}
                onValueChange={(next) => {
                  if (next) {
                    setFilter(next as Filter);
                    setPage(1);
                  }
                }}
                aria-label="按状态筛选"
              >
                <SegmentedControlIndicator />
                <SegmentedControlItem value="all">全部</SegmentedControlItem>
                <SegmentedControlItem value="active">进行中</SegmentedControlItem>
                <SegmentedControlItem value="done">已完成</SegmentedControlItem>
              </SegmentedControl>

              <div className="input-group tpl-search">
                <Search aria-hidden="true" />
                <input
                  ref={search}
                  className="input"
                  placeholder="搜索项目或负责人…"
                  aria-label="搜索项目或负责人"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setPage(1);
                  }}
                />
              </div>
            </div>

            {pageRows.length > 0 ? (
              <div className="table-frame tpl-table-frame" ref={focusScrollableTable} role="region" aria-label="项目列表">
                <table className="table">
                  <caption className="visually-hidden">项目列表</caption>
                  <thead>
                    <tr>
                      <th scope="col">项目</th>
                      <th scope="col">状态</th>
                      <th scope="col">负责人</th>
                      <th scope="col">进度</th>
                      <th scope="col">更新</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pageRows.map((project) => (
                      <tr key={project.id}>
                        <td>
                          <span className="tpl-project">
                            <span className="tpl-project-mark" aria-hidden="true">{project.name.slice(0, 1)}</span>
                            <span className="tpl-project-copy">
                              <span>{project.name}</span>
                              <span>{project.detail}</span>
                            </span>
                          </span>
                        </td>
                        <td><span className="badge" data-tone={toneByStatus[project.status]}>{project.status}</span></td>
                        <td>
                          <span className="tpl-person">
                            <Avatar data-size="sm"><AvatarFallback>{project.owner.slice(0, 1)}</AvatarFallback></Avatar>
                            {project.owner}
                          </span>
                        </td>
                        <td>
                          <span className="tpl-progress">
                            <Progress value={project.progress} max={100} aria-label={`${project.name}进度`}>
                              <ProgressTrack><ProgressIndicator /></ProgressTrack>
                            </Progress>
                            <span>{project.progress}%</span>
                          </span>
                        </td>
                        <td><span className="field-hint">{project.updated}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="empty-state">
                <span className="empty-state-icon"><LayoutGrid aria-hidden="true" /></span>
                <p className="empty-state-title">没有匹配的项目</p>
                <p className="empty-state-description">换一个关键词，或清除当前筛选。</p>
                <div className="empty-state-actions">
                  <Button data-size="sm" data-variant="ghost" onClick={reset}>清除筛选</Button>
                </div>
              </div>
            )}

            {pageCount > 0 && (
              <div className="tpl-table-foot">
                <span className="field-hint" role="status">
                  共 {matches.length} 个项目{pageCount > 1 ? ` · 第 ${page} / ${pageCount} 页` : ''}
                </span>
                {pageCount > 1 && (
                  <Pagination aria-label="项目分页" pageCount={pageCount} page={page} onPageChange={setPage}>
                    <PaginationList>
                      {({ items }) => (
                        <>
                          <PaginationItem>
                            <PaginationPrevious aria-label="上一页"><ChevronLeft aria-hidden="true" /></PaginationPrevious>
                          </PaginationItem>
                          {items.map((item, index) => (
                            <PaginationItem key={typeof item === 'number' ? item : `gap-${index}`}>
                              {typeof item === 'number' ? <PaginationLink page={item} /> : <PaginationEllipsis />}
                            </PaginationItem>
                          ))}
                          <PaginationItem>
                            <PaginationNext aria-label="下一页"><ChevronRight aria-hidden="true" /></PaginationNext>
                          </PaginationItem>
                        </>
                      )}
                    </PaginationList>
                  </Pagination>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
