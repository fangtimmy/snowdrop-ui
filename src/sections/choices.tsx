import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox';
import { Switch, SwitchThumb } from '@ui-sdk/react/switch';
import { useDemoState, Demo, Snippet } from './parts';


/** The `choices` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'choices',
  group: '输入',
  order: 8,
  title: '选择控件',
  note: '原生与 SDK 的复选框和开关共用外观：复选框按住微缩，开关滑块向内拉长。',
};

export default function Demo_choices() {
  const demo = useDemoState();
  const { saved, setSaved, dense, setDense, toolbarFilter, setToolbarFilter, view, setView, due, setDue, showDone, setShowDone, density, setDensity, owner, setOwner, page, setPage, action, setAction, saveNote, setSaveNote, toaster, indeterminate, notify } = demo;
  void saved; void setSaved; void dense; void setDense; void toolbarFilter; void setToolbarFilter;
  void view; void setView; void due; void setDue; void showDone; void setShowDone;
  void density; void setDensity; void owner; void setOwner; void page; void setPage;
  void action; void setAction; void saveNote; void setSaveNote; void toaster;
  void indeterminate; void notify;
  return (
    <>
          <Demo label="复选">
            <div className="choice-stack">
              <label className="choice">
                <input className="checkbox" type="checkbox" defaultChecked />
                <span>在列表中显示图标</span>
              </label>
              <label className="choice">
                <input className="checkbox" type="checkbox" ref={indeterminate} />
                <span>选择全部成员</span>
              </label>
              <label className="choice">
                <input className="checkbox" type="checkbox" />
                <span>在卡片中显示摘要</span>
              </label>
              <label className="choice">
                <input className="checkbox" type="checkbox" disabled />
                <span>同步到团队（需要管理员）</span>
              </label>
            </div>
          </Demo>
          <Demo label="单选">
            <div className="choice-stack">
              {[
                ['comfortable', '舒适', '默认行高，适合阅读。'],
                ['compact', '紧凑', '一屏显示更多条目。'],
                ['detailed', '详细', '显示摘要和更新时间。'],
              ].map(([value, label, hint]) => (
                <label className="choice" key={value}>
                  <input className="radio" type="radio" name="density" value={value} defaultChecked={value === 'comfortable'} />
                  <span>
                    {label}
                    <span className="choice-hint">{hint}</span>
                  </span>
                </label>
              ))}
            </div>
          </Demo>
          <Demo label="开关">
            <div className="choice-stack">
              <label className="settings-row">
                <span className="settings-copy">
                  <span className="field-label">桌面通知</span>
                  <span className="field-hint">只在被提及时提醒。</span>
                </span>
                <input className="switch" type="checkbox" role="switch" defaultChecked />
              </label>
              <label className="settings-row">
                <span className="settings-copy">
                  <span className="field-label">自动归档</span>
                  <span className="field-hint">完成 30 天后收进归档。</span>
                </span>
                <input className="switch" type="checkbox" role="switch" />
              </label>
            </div>
          </Demo>
          <Demo label="SDK 选择控件">
            <div className="choice-stack">
              <label className="choice"><Checkbox defaultChecked><CheckboxIndicator /></Checkbox><span>显示日程</span></label>
              <label className="choice"><Checkbox defaultChecked="indeterminate"><CheckboxIndicator /></Checkbox><span>部分日历已选</span></label>
              <label className="settings-row"><span className="field-label">全天日程</span><Switch><SwitchThumb /></Switch></label>
            </div>
          </Demo>
          <Snippet code={'<label className="choice">\n  <input className="checkbox" type="checkbox" />\n  <span>在列表中显示图标</span>\n</label>\n\n<label className="settings-row">\n  <span className="settings-copy">\n    <span className="field-label">桌面通知</span>\n    <span className="field-hint">只在被提及时提醒。</span>\n  </span>\n  <input className="switch" type="checkbox" role="switch" />\n</label>'} />
        
    </>
  );
}
