import type { ReactNode } from 'react';
import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar';
import { Button } from '@ui-sdk/react/button';
import { CalendarDays, Plus } from 'kubai-icons-react/line';

export type KanbanProject = '设计系统' | '发布面板' | '计费后台';

/** How urgent a card is. Three steps is the whole scale: a board that ranks
    further than this says nothing at a glance. */
export type KanbanPriority = '紧急' | '高' | '中';

export type KanbanCard = {
  id: string;
  title: string;
  project: KanbanProject;
  priority: KanbanPriority;
  tags: string[];
  owner: string;
  due: string;
  /** Past its due date; the date is the only thing that turns red. */
  late?: boolean;
};

export type KanbanColumn = {
  id: string;
  title: string;
  /** Cards the stage allows at once. A stage with no limit — done — omits it. */
  wip?: number;
  cards: KanbanCard[];
};

/** The tone of the priority chip, or none when the card is ordinary. */
const priorityTone: Record<KanbanPriority, string | undefined> = {
  紧急: 'danger',
  高: 'warning',
  中: undefined,
};

export const board: KanbanColumn[] = [
  {
    id: 'todo',
    title: '待处理',
    wip: 6,
    cards: [
      {
        id: 't1',
        title: '组件卡片墙换成 3:2 截图',
        project: '设计系统',
        priority: '中',
        tags: ['文档'],
        owner: '林知',
        due: '11月18日',
      },
      {
        id: 't2',
        title: '空状态补上新建入口',
        project: '发布面板',
        priority: '紧急',
        tags: ['界面'],
        owner: '陈默',
        due: '11月14日',
        late: true,
      },
      {
        id: 't3',
        title: '发票列表按状态筛选',
        project: '计费后台',
        priority: '中',
        tags: ['接口', '列表'],
        owner: '周野',
        due: '11月21日',
      },
    ],
  },
  {
    id: 'doing',
    title: '进行中',
    wip: 2,
    cards: [
      {
        id: 't4',
        title: '灰度比例从 5% 提到 50% 时，进度面板要提前说明下一步',
        project: '发布面板',
        priority: '高',
        tags: ['流程'],
        owner: '陈默',
        due: '11月20日',
      },
      {
        id: 't5',
        title: '分页在窄屏收成上一页与下一页',
        project: '设计系统',
        priority: '中',
        tags: ['无障碍'],
        owner: '周野',
        due: '11月19日',
      },
      {
        id: 't6',
        title: '订阅升级确认弹窗',
        project: '计费后台',
        priority: '高',
        tags: ['界面'],
        owner: '林知',
        due: '11月12日',
      },
    ],
  },
  {
    id: 'review',
    title: '待评审',
    wip: 3,
    cards: [
      {
        id: 't7',
        title: '日期输入支持直接粘贴',
        project: '设计系统',
        priority: '中',
        tags: ['表单'],
        owner: '周野',
        due: '11月22日',
      },
      {
        id: 't8',
        title: '手册改版：侧栏按家族分组',
        project: '设计系统',
        priority: '中',
        tags: ['文档'],
        owner: '林知',
        due: '11月23日',
      },
    ],
  },
  {
    id: 'done',
    title: '已完成',
    cards: [
      {
        id: 't9',
        title: '成员邀请链接过期提示',
        project: '计费后台',
        priority: '中',
        tags: ['邮件'],
        owner: '陈默',
        due: '11月11日',
      },
      {
        id: 't10',
        title: '命令面板按动词分组',
        project: '设计系统',
        priority: '中',
        tags: ['交互'],
        owner: '林知',
        due: '11月10日',
      },
    ],
  },
];

export default function Kanban({
  columns = board,
  density = 'comfortable',
  blockSize,
  onAdd,
  onMove,
  actions,
}: {
  columns?: KanbanColumn[];
  density?: 'comfortable' | 'compact';
  /** Height of the pane the board sits in; each lane scrolls its own cards. */
  blockSize?: number;
  onAdd?: (columnId: string) => void;
  onMove?: (cardId: string, columnId: string) => void;
  actions?: (card: KanbanCard, columnId: string) => ReactNode;
}) {
  return (
    <div
      className="kanban"
      data-density={density}
      style={blockSize === undefined ? undefined : { blockSize }}
      // The board is the horizontal scroll container, so it takes a tab stop of
      // its own: a keyboard reaches the lanes past the fold with the arrow keys,
      // which a mouse gets by dragging the scrollbar.
      role="region"
      aria-label={`看板：${columns.map((column) => column.title).join('、')}`}
      tabIndex={0}
    >
      <div className="kanban-track">
        {columns.map((column) => {
          const over = column.wip === undefined ? 0 : column.cards.length - column.wip;

          return (
            <section className="kanban-column" key={column.id} aria-label={column.title}
              onDragOver={(event) => {
                if (onMove && event.dataTransfer.types.includes('application/x-snowdrop-card')) event.preventDefault();
              }}
              onDrop={(event) => {
                const id = event.dataTransfer.getData('application/x-snowdrop-card');
                if (onMove && id) { event.preventDefault(); onMove(id, column.id); }
              }}>
              <header className="kanban-head">
                <h3 className="kanban-title">{column.title}</h3>
                {/* The count and its limit read as one number, "3/2": the limit
                    is the WIP cap, so a stage over it says how far over. */}
                <span className="kanban-count" data-over={over > 0 || undefined} aria-hidden="true">
                  {column.cards.length}
                  {column.wip === undefined ? null : <span className="kanban-limit">/{column.wip}</span>}
                </span>
                <span className="visually-hidden">
                  {column.cards.length} 张卡片{column.wip === undefined ? '' : `，上限 ${column.wip} 张`}
                </span>
                {over > 0 && <span className="kanban-over">超 {over} 张</span>}
                <Button
                  className="kanban-add"
                  onClick={onAdd && (() => onAdd(column.id))}
                  data-size="icon-sm"
                  data-variant="ghost"
                  aria-label={`在「${column.title}」新建卡片`}
                >
                  <Plus size={14} trigger="auto" />
                </Button>
              </header>

              <div className="kanban-cards">
                {column.cards.map((card) => (
                  <article className="kanban-card" key={card.id} draggable={!!onMove}
                    onDragStart={(event) => {
                      if (onMove) event.dataTransfer.setData('application/x-snowdrop-card', card.id);
                    }}>
                    <p className="kanban-project">
                      <span className="kanban-mark" data-project={card.project} aria-hidden="true">
                        {card.project.slice(0, 1)}
                      </span>
                      <span className="kanban-project-name">{card.project}</span>
                      <span
                        className="badge kanban-priority"
                        data-tone={priorityTone[card.priority]}
                        data-variant="ghost"
                      >
                        <span className="visually-hidden">优先级 </span>
                        {card.priority}
                      </span>
                    </p>
                    <h4 className="kanban-card-title">{card.title}</h4>
                    {card.tags.length > 0 && (
                      <p className="kanban-tags">
                        {card.tags.map((tag) => <span className="badge" key={tag}>{tag}</span>)}
                      </p>
                    )}
                    <footer className="kanban-meta">
                      <Avatar data-size="xs"><AvatarFallback>{card.owner.slice(0, 1)}</AvatarFallback></Avatar>
                      <span className="kanban-owner">{card.owner}</span>
                      <span className="kanban-due" data-late={card.late || undefined}>
                        <CalendarDays size={12} trigger="auto" />
                        {card.due}
                      </span>
                      {actions?.(card, column.id)}
                    </footer>
                  </article>
                ))}
                {column.cards.length === 0 && (
                  <p className="kanban-empty">还没有卡片。新建一张，或从别的泳道拖过来。</p>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
