import { useState } from 'react';
import { Toggle } from '@ui-sdk/react/toggle';
import { Bell, BellRing } from 'kubai-icons-react/line';

export default function Silence() {
  const [silent, setSilent] = useState(true);
  return (
    <div className="stack" style={{ justifyItems: 'center' }}>
      <Toggle data-size="icon" pressed={silent} onPressedChange={setSilent} aria-label="免打扰">
        {silent ? <Bell trigger="auto" /> : <BellRing trigger="auto" />}
      </Toggle>
      <strong>{silent ? '免打扰' : '接收通知'}</strong>
      <span className="field-hint">{silent ? '直到明天 9:00' : '所有新消息'}</span>
    </div>
  );
}
