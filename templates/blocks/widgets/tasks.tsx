import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox';
import { useState } from 'react';

const tasks = ['整理颜色与尺度', '检查键盘交互', '更新发布说明'];

export default function Tasks() {
  const [done, setDone] = useState([true, false, false]);
  return (
    <div className="stack" style={{ gap: 'var(--space-2)' }}>
      <div className="spread">
        <strong>今日任务</strong><span className="badge">{done.filter(Boolean).length} / {tasks.length}</span>
      </div>
      {tasks.map((task, index) => (
        <label className="choice" key={task}>
          <Checkbox checked={done[index]} onCheckedChange={(next) => setDone(done.map((v, i) => i === index ? next === true : v))}>
            <CheckboxIndicator />
          </Checkbox>
          <span style={done[index] ? { textDecoration: 'line-through', color: 'var(--color-muted)' } : undefined}>{task}</span>
        </label>
      ))}
    </div>
  );
}
