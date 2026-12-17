import { Switch, SwitchThumb } from '@ui-sdk/react/switch';
import { Bell, Mail } from 'kubai-icons-react/line';

export default function Notifications() {
  return (
    <div className="stack" style={{ gap: 'var(--space-4)' }}>
      <label className="spread">
        <span className="row">
          <Bell trigger="auto" size={20} />
          <span>桌面通知<span className="field-hint" style={{ display: 'block' }}>有人提及我时提醒</span></span>
        </span>
        <Switch defaultChecked><SwitchThumb /></Switch>
      </label>
      <label className="spread">
        <span className="row">
          <Mail trigger="auto" size={20} />
          <span>邮件摘要<span className="field-hint" style={{ display: 'block' }}>每周一上午发送</span></span>
        </span>
        <Switch><SwitchThumb /></Switch>
      </label>
    </div>
  );
}
