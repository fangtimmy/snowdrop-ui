import { Button } from '@ui-sdk/react/button';
import Widget from '../../../templates/blocks/widget';

export const meta = {
  order: 1,
  label: '最近部署',
  note: '部署记录按行排：版本和环境在两行里，结果和相对时间收到右侧。',
};

export default function WidgetDeployments({
  state = 'ready', skeletonRows = 3,
}: {
  state?: 'ready' | 'loading' | 'empty';
  skeletonRows?: 3 | 4 | 5;
}) {
  return (
    <Widget
      state={state}
      skeletonRows={skeletonRows}
      title="最近部署"
      note="发布面板 · 生产环境"
      actions={<Button data-size="sm" data-variant="ghost">全部环境</Button>}
      rows={[
        { id: 'v080', title: 'v0.8.0 → 生产', detail: '陈默 · 发布面板', meta: '刚刚', status: { label: '成功', tone: 'success' } },
        { id: 'v074', title: 'v0.7.4 → 预发', detail: '周野 · 发布面板', meta: '昨天', status: { label: '成功', tone: 'success' } },
        { id: 'v073', title: 'v0.7.3 → 生产', detail: '林知 · 发布面板', meta: '2 天前', status: { label: '已回滚', tone: 'warning' } },
        { id: 'v072', title: 'v0.7.2 → 生产', detail: '吴桐 · 发布面板', meta: '4 天前', status: { label: '失败', tone: 'danger' } },
      ]}
      footer={
        <>
          <span className="field-hint">共 12 次部署</span>
          <Button data-size="sm" data-variant="ghost">查看全部</Button>
        </>
      }
    />
  );
}
