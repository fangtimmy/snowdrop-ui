import Kanban, { board } from '../../../templates/blocks/kanban';

/** 待评审清空：计数变 0，泳道给出原因和下一步，而不是什么都不显示。 */
const columns = board.map((column) => (column.id === 'review' ? { ...column, cards: [] } : column));

export const meta = {
  order: 3,
  label: '空泳道',
  note: '一条泳道空了也是落点：虚线框说明可以新建或拖进来，列头读作 0/3，上限还在。',
};

export default function KanbanEmpty() {
  return <Kanban columns={columns} blockSize={400} />;
}
