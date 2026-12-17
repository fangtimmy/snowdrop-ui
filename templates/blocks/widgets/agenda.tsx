import { useState } from 'react';
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox';

const events = [['09:30', '设计评审'], ['11:00', '项目例会'], ['14:00', '冬季共创'], ['16:30', '版本发布']];

export default function Today() {
  const [selected, setSelected] = useState([true, false, false, false]);
  return (
    <div className="stack" style={{ gap: 'var(--space-4)' }}>
      <strong>11 月 12 日</strong>
      {events.map(([time, label], i) => (
        <label key={time} className="spread">
          <span><span className="field-hint" style={{ display: 'block' }}>{time}</span>{label}</span>
          <Checkbox checked={selected[i]} aria-label={label} onCheckedChange={(v) => setSelected(selected.map((s, index) => index === i ? v === true : s))}>
            <CheckboxIndicator />
          </Checkbox>
        </label>
      ))}
    </div>
  );
}
