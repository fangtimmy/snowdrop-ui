import ActionBar, { tasks } from '../../../templates/blocks/action-bar';

export const meta = {
  order: 3,
  label: '全选',
  note: '一行标题很长时先截断，项目和日期不被挤掉；全选后计数是总数。',
};

export default function ActionBarAll() {
  return <ActionBar initialSelected={tasks.map((task) => task.id)} blockSize={276} />;
}
