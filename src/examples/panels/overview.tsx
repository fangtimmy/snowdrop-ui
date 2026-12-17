import { Button } from '@ui-sdk/react/button';

export const meta = {
  order: 1,
  label: '概览面板',
  note: '头部放标题和操作，主体放状态，底栏放进入项目的主按钮：三段各自固定。',
};

export default function PanelOverview({
  variant = 'default', actions = true, footer = true,
}: {
  variant?: 'default' | 'secondary';
  actions?: boolean;
  footer?: boolean;
}) {
  return (
    <div className="panel" data-variant={variant}>
      <div className="panel-head">
        <div>
          <h3 className="panel-title">设计系统</h3>
          <p className="panel-description">12 个项目 · 4 位成员 · 今天 10:24 更新</p>
        </div>
        {actions && (
          <div className="panel-actions">
            <Button data-size="sm" data-variant="ghost">分享</Button>
            <Button data-size="sm">管理</Button>
          </div>
        )}
      </div>
      <div className="panel-body">
        <div className="row">
          <span className="badge" data-tone="success">已发布</span>
          <span className="badge">内部</span>
          <span className="badge" data-variant="outline">v0.8.0</span>
        </div>
      </div>
      {footer && (
        <div className="panel-footer">
          <span className="field-hint">3 位成员正在查看</span>
          <Button data-variant="primary" data-size="sm">打开项目</Button>
        </div>
      )}
    </div>
  );
}
