import Kanban from '../../../templates/blocks/kanban';

export const meta = {
  order: 2,
  label: '紧凑',
  note: '密度调到紧凑后，一张卡片只留项目色块和一行标题，同样的高度多放三张。',
};

export default function KanbanCompact() {
  return <Kanban density="compact" blockSize={420} />;
}
