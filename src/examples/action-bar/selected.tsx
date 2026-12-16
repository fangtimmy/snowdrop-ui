import ActionBar, { tasks } from '../../../templates/blocks/action-bar';

export const meta = {
  order: 1,
  label: '已选三项',
  note: '选中后操作条出现在面板底部，标题、主操作和次操作在一行；勾选变化时计数同步。',
};

export default function ActionBarSelected() {
  return <ActionBar initialSelected={tasks.slice(0, 3).map((task) => task.id)} blockSize={264} />;
}
