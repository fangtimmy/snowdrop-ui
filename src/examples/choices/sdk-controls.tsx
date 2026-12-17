import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox';
import { Switch, SwitchThumb } from '@ui-sdk/react/switch';

export const meta = {
  order: 1,
  label: '选择控件',
  note: '复选框决定显示哪些日历，单选决定默认视图，开关立即控制全天日程。',
};

export default function ChoicesSdkControls({ disabled = false }: { disabled?: boolean }) {
  return (
    <div className="row">
      <div className="choice-stack">
        <label className="choice">
          <Checkbox disabled={disabled} defaultChecked><CheckboxIndicator /></Checkbox>
          <span>显示日程</span>
        </label>
        <label className="choice">
          <Checkbox disabled={disabled} defaultChecked="indeterminate"><CheckboxIndicator /></Checkbox>
          <span>部分日历已选</span>
        </label>
        <div className="row" role="radiogroup" aria-label="默认视图">
          {['周视图', '月视图'].map((view) => (
            <label className="choice" key={view}>
              <input className="radio" type="radio" name="calendar-view" value={view} defaultChecked={view === '周视图'} disabled={disabled} />
              {view}
            </label>
          ))}
        </div>
        <label className="settings-row">
          <span className="field-label">全天日程</span>
          <Switch defaultChecked disabled={disabled}><SwitchThumb /></Switch>
        </label>
      </div>
    </div>
  );
}
