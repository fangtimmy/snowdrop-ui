import Kanban from '../../../templates/blocks/kanban';

export const meta = {
  order: 1,
  label: '泳道',
  note: '四条泳道各占一列：列头是阶段、卡片数和 WIP 上限，进行中超出上限时明说超了几张；卡片带优先级、标签、指派人和截止日。',
};

export default function KanbanBoard({
  density = 'comfortable', blockSize = 400,
}: {
  density?: 'comfortable' | 'compact';
  blockSize?: 400 | 320 | 520;
}) {
  return <Kanban density={density} blockSize={blockSize} />;
}
