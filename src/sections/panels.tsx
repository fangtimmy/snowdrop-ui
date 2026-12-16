import { Button } from '@ui-sdk/react/button';
import { Demo, Snippet } from './parts';

/** The `panels` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'panels',
  group: '结构',
  order: 31,
  title: '面板与设置',
  note: '一组相关内容放在带边界的面板里；头部、主体和底栏各自承担固定位置。',
};

export default function Demo_panels() {
  return (
    <>
          <Demo label="概览面板">
            <div className="panel panel-demo">
              <div className="panel-head">
                <div>
                  <h3 className="panel-title">设计系统</h3>
                  <p className="panel-description">12 个项目 · 4 位成员 · 今天 10:24 更新</p>
                </div>
                <div className="panel-actions">
                  <Button data-size="sm" data-variant="ghost">分享</Button>
                  <Button data-size="sm">管理</Button>
                </div>
              </div>
              <div className="panel-body">
                <div className="row">
                  <span className="badge" data-tone="success">已发布</span>
                  <span className="badge">内部</span>
                  <span className="badge" data-variant="outline">v0.8.0</span>
                </div>
              </div>
              <div className="panel-footer">
                <span className="hint">3 位成员正在查看</span>
                <Button data-variant="primary" data-size="sm">打开项目</Button>
              </div>
            </div>
          </Demo>
          <Demo label="设置列表">
            <div className="panel panel-demo">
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
          </Demo>
          <Snippet code={`import { Button } from "@ui-sdk/react/button";

export const NotificationSettings = () => (
  <form className="panel">
    <div className="panel-head">
      <div>
        <h3 className="panel-title">通知</h3>
        <p className="panel-description">选择哪些事件会提醒你。</p>
      </div>
    </div>
    <div className="panel-body">
      <label className="settings-row">
        <span className="settings-copy">
          <span className="field-label">桌面通知</span>
          <span className="field-hint">只在被提及时提醒。</span>
        </span>
        <input className="switch" type="checkbox" role="switch" name="alerts" />
      </label>
    </div>
    <div className="panel-footer">
      <Button type="reset" data-size="sm">恢复默认</Button>
    </div>
  </form>
);`} />
        
    </>
  );
}
