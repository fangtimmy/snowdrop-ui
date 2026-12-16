import { Button } from '@ui-sdk/react/button';

export const meta = {
  order: 2,
  label: '设置列表',
  note: '开关行左标签右控件，分隔线由 .settings-list 统一给；底栏放恢复默认和保存。',
};

export default function PanelSettings() {
  return (
    <div className="panel">
      <div className="panel-head">
        <div>
          <h3 className="panel-title">通知</h3>
          <p className="panel-description">选择哪些事件会提醒你。</p>
        </div>
      </div>
      <div className="panel-body">
        <div className="settings-list">
          <label className="settings-row">
            <span className="settings-copy">
              <span className="field-label">桌面通知</span>
              <span className="field-hint">只在被提及时提醒。</span>
            </span>
            <input className="switch" type="checkbox" role="switch" defaultChecked />
          </label>
          <label className="settings-row">
            <span className="settings-copy">
              <span className="field-label">每周摘要</span>
              <span className="field-hint">周一早上发送上周活动。</span>
            </span>
            <input className="switch" type="checkbox" role="switch" />
          </label>
        </div>
      </div>
      <div className="panel-footer">
        <Button data-size="sm" data-variant="ghost">恢复默认</Button>
        <Button data-size="sm" data-variant="primary">保存通知</Button>
      </div>
    </div>
  );
}
