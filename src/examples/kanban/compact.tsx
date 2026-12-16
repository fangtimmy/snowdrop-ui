import Kanban from '../../../templates/blocks/kanban';

export const meta = {
  order: 2,
  label: '紧凑',
  note: '密度调到紧凑后卡片只留项目色块和一行标题，优先级和截止日不省：同样的高度多放两张。',
};

export default function KanbanCompact() {
  return <Kanban density="compact" blockSize={420} />;
}
