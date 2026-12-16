import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox';
import { Switch, SwitchThumb } from '@ui-sdk/react/switch';

export const meta = {
  order: 4,
  label: 'SDK 选择控件',
  note: '同一套行样式里换成 SDK 的 Checkbox 和 Switch，外观不变；取值走它自己的隐藏输入。',
};

export default function ChoicesSdkControls() {
  return (
    <div className="choice-stack">
      <label className="choice">
        <Checkbox defaultChecked><CheckboxIndicator /></Checkbox>
        <span>显示日程</span>
      </label>
      <label className="choice">
        <Checkbox defaultChecked="indeterminate"><CheckboxIndicator /></Checkbox>
        <span>部分日历已选</span>
      </label>
      <label className="settings-row">
        <span className="field-label">全天日程</span>
        <Switch><SwitchThumb /></Switch>
      </label>
    </div>
  );
}
