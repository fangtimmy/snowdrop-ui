import Widget from '../../../templates/blocks/widget';

export const meta = {
  order: 2,
  label: '等待',
  note: '行数与常态一致，只换成占位条；标题和操作先在，加载完不用重排。',
};

export default function WidgetLoading() {
  return (
    <Widget title="最近部署" note="发布面板 · 生产环境" rows={[]} state="loading" skeletonRows={4} />
  );
}
