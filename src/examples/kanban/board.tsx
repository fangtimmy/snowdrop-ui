import Kanban from '../../../templates/blocks/kanban';

export const meta = {
  order: 1,
  label: '泳道',
  note: '四条泳道各占一列，卡片带着项目、标签、指派人和截止日；列内自己滚动，计数跟着变。',
};

export default function KanbanBoard() {
  return <Kanban blockSize={264} />;
}
