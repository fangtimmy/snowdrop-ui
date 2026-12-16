import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox';
import { Switch, SwitchThumb } from '@ui-sdk/react/switch';

/**
 * The choice controls, including the states that are easy to forget: mixed,
 * disabled, and a label that wraps under its own description.
 */
export default {
  groups: [
    {
      label: '复选框',
      note: '方形，16px；半选和禁用都不能只靠颜色区分。',
      items: [
        { label: '未选', node: <label className="choice"><Checkbox aria-label="未选"><CheckboxIndicator /></Checkbox><span>显示已完成</span></label> },
        { label: '已选', node: <label className="choice"><Checkbox defaultChecked aria-label="已选"><CheckboxIndicator /></Checkbox><span>显示已完成</span></label> },
        { label: '半选', node: <label className="choice"><Checkbox defaultChecked="indeterminate" aria-label="半选"><CheckboxIndicator /></Checkbox><span>部分日历已选</span></label> },
        { label: '禁用', node: <label className="choice"><Checkbox disabled aria-label="禁用"><CheckboxIndicator /></Checkbox><span>审计日志</span></label> },
        { label: '带说明', node: <label className="choice"><Checkbox aria-label="带说明"><CheckboxIndicator /></Checkbox><span>每日摘要<span className="choice-hint">用邮件汇总前一天变更。</span></span></label> },
      ],
    },
    {
      label: '单选',
      note: '圆形，永远不跟随全局圆角；整行可点。',
      items: [
        { label: '未选', node: <label className="choice"><input className="radio" type="radio" name="specimen-density" /><span>紧凑</span></label> },
        { label: '已选', node: <label className="choice"><input className="radio" type="radio" name="specimen-density" defaultChecked /><span>舒适</span></label> },
        { label: '禁用', node: <label className="choice"><input className="radio" type="radio" name="specimen-density-off" disabled /><span>详细</span></label> },
      ],
    },
    {
      label: '开关',
      note: '改的是即时状态，不需要确认；滑块在按下时向轨道内侧拉长。',
      items: [
        { label: '关', node: <label className="settings-row"><span className="field-label">桌面通知</span><Switch aria-label="桌面通知"><SwitchThumb /></Switch></label> },
        { label: '开', node: <label className="settings-row"><span className="field-label">桌面通知</span><Switch defaultChecked aria-label="桌面通知"><SwitchThumb /></Switch></label> },
        { label: '禁用', node: <label className="settings-row"><span className="field-label">自动归档</span><Switch disabled aria-label="自动归档"><SwitchThumb /></Switch></label> },
      ],
    },
  ],
};
