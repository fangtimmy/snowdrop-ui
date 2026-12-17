import { Button } from '@ui-sdk/react/button';
import { RotateCw, TriangleAlert } from 'kubai-icons-react/line';

export const meta = {
  order: 3,
  label: '加载失败',
  note: '失败空态先给原因再给重试：读不到和「一个都没有」分开说，数据没丢，也不用画插画。',
};

export default function EmptyError() {
  return (
    <div className="empty-state">
      <span className="empty-state-icon"><TriangleAlert trigger="auto" /></span>
      <p className="empty-state-title">项目没能加载</p>
      <p className="empty-state-description">读取「发布面板」超时（2026-11-12 14:32）。项目和成员都没被删除，重试一次通常就好。</p>
      <div className="empty-state-actions">
        <Button data-size="sm" data-variant="primary"><RotateCw trigger="auto" />重试</Button>
        <Button data-size="sm" data-variant="ghost">查看状态页</Button>
      </div>
    </div>
  );
}
