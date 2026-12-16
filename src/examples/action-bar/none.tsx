import ActionBar from '../../../templates/blocks/action-bar';

export const meta = {
  order: 2,
  label: '未选',
  note: '没有选中项时不出现操作条，列表填满面板；勾第一行，操作条才让出底部这一行。',
};

export default function ActionBarNone() {
  return <ActionBar blockSize={264} />;
}
