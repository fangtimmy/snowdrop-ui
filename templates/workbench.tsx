import { useRef, useState } from 'react';
import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar';
import { Button } from '@ui-sdk/react/button';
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

const projects = [
  { name: '设计系统', detail: '组件与文档', owner: '林知', status: '进行中', tone: 'info', progress: 64, updated: '今天 10:24' },
  { name: '计费后台', detail: '订阅与发票', owner: '陈默', status: '进行中', tone: 'info', progress: 38, updated: '昨天 16:02' },
  { name: '移动端工作台', detail: 'iOS 与 Android', owner: '周野', status: '风险', tone: 'warning', progress: 22, updated: '11月19日' },
  { name: '成员目录', detail: '权限与邀请', owner: '吴桐', status: '已完成', tone: 'success', progress: 100, updated: '11月16日' },
] as const;

function NavItem({ children, current, icon: Icon }: { children: string; current?: boolean; icon: LucideIcon }) {
  return (
    <a href="#templates" aria-current={current ? 'page' : undefined} onClick={(event) => event.preventDefault()}>
      <Icon aria-hidden="true" />
      {children}
    </a>
  );
}

export function WorkbenchTemplate() {
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const search = useRef<HTMLInputElement>(null);

  const visible = projects.filter((project) => {
    const matchesQuery = `${project.name}${project.detail}${project.owner}`.includes(query.trim());
    const matchesFilter =
      filter === 'all' || (filter === 'active' ? project.status !== '已完成' : project.status === '已完成');
    return matchesQuery && matchesFilter;
  });

  function reset() {
    setQuery('');
    setFilter('all');
    setPage(1);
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

        <div className="tpl-main">
          <header className="tpl-topbar">
            <span className="tpl-crumb">Atlas / 工作区 / <strong>项目</strong></span>
            <div className="tpl-topbar-actions">
              <Button data-size="icon-sm" data-variant="ghost" aria-label="搜索项目" onClick={() => search.current?.focus()}>
                <Search aria-hidden="true" />
              </Button>
              <Button data-size="icon-sm" data-variant="ghost" aria-label="通知">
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
                <Button data-size="sm" data-variant="ghost">导入</Button>
                <Button data-size="sm" data-variant="primary">
                  <Plus aria-hidden="true" />
                  新建项目
                </Button>
              </div>
            </div>

            <div className="tpl-metrics">
              <div className="tpl-metric">
                <span>进行中</span>
                <strong>12</strong>
                <small>本周新增 2 个</small>
              </div>
              <div className="tpl-metric">
                <span>本周完成</span>
                <strong>8</strong>
                <small>比上周多 18%</small>
              </div>
              <div className="tpl-metric">
                <span>待处理</span>
                <strong>5</strong>
                <small data-warning>其中 2 个已逾期</small>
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

            {visible.length > 0 ? (
              <div className="table-frame tpl-table-frame">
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
                    {visible.map((project) => (
                      <tr key={project.name}>
                        <td>
                          <span className="tpl-project">
                            <span className="tpl-project-mark" aria-hidden="true">{project.name.slice(0, 1)}</span>
                            <span className="tpl-project-copy">
                              <span>{project.name}</span>
                              <span>{project.detail}</span>
                            </span>
                          </span>
                        </td>
                        <td><span className="badge" data-tone={project.tone}>{project.status}</span></td>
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

            <div className="tpl-table-foot">
              <span className="field-hint">共 {visible.length} 个项目 · 第 {page} / 6 页</span>
              <Pagination aria-label="项目分页" pageCount={6} page={page} onPageChange={setPage}>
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
