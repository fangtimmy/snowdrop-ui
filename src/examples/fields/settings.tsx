import { useState, type FormEvent } from 'react';
import { Button } from '@ui-sdk/react/button';

export const meta = {
  order: 4,
  label: '设置面板',
  note: '原生表单：提交读 FormData，重置回默认值；单选和开关都是原生控件，读屏照常。',
};

export default function FieldsSettings() {
  const [saved, setSaved] = useState<string | null>(null);

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSaved(
      `已保存：${data.get('projectName')} · ${data.get('view')} · 紧凑开关 ${data.get('compact') === 'on' ? '开' : '关'}`,
    );
  }

  return (
    <div className="stack">
      <form className="panel" onSubmit={save} onReset={() => setSaved(null)}>
        <div className="panel-head">
          <div>
            <h3 className="panel-title">工作区设置</h3>
            <p className="panel-description">这些值会随项目保存。</p>
          </div>
        </div>
        <div className="panel-body">
          <div className="grid">
            <label className="field">
              <span className="field-label">项目名称</span>
              <input className="input" name="projectName" defaultValue="设计系统" required />
            </label>
            <div className="field">
              <span className="field-label" id="default-view-label">默认视图</span>
              <div className="choice-stack" role="radiogroup" aria-labelledby="default-view-label">
                <label className="choice">
                  <input className="radio" type="radio" name="view" value="board" defaultChecked />
                  <span>看板</span>
                </label>
                <label className="choice">
                  <input className="radio" type="radio" name="view" value="list" />
                  <span>列表</span>
                </label>
              </div>
            </div>
          </div>
          <label className="settings-row">
            <span className="settings-copy">
              <span className="field-label">紧凑行高</span>
              <span className="field-hint">在列表中显示更多条目。</span>
            </span>
            <input className="switch" type="checkbox" role="switch" name="compact" defaultChecked />
          </label>
        </div>
        <div className="panel-footer">
          <Button type="reset" data-variant="ghost" data-size="sm">重置</Button>
          <Button type="submit" data-variant="primary" data-size="sm">保存设置</Button>
        </div>
      </form>
      {saved && <output className="field-hint" role="status">{saved}</output>}
    </div>
  );
}
