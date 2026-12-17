import { useEffect, useState } from 'react';
import { Button } from '@ui-sdk/react/button';
import { Pause, Play, RotateCcw } from 'kubai-icons-react/line';

export default function FocusTimer() {
  const [seconds, setSeconds] = useState(1500);
  const [end, setEnd] = useState<number>();
  const running = end !== undefined;
  useEffect(() => {
    if (!end) return;
    const timer = setInterval(() => {
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setSeconds(left);
      if (!left) setEnd(undefined);
    }, 1000);
    return () => clearInterval(timer);
  }, [end]);
  return (
    <div className="stack" style={{ justifyItems: 'center' }}>
      <span className="field-hint">专注时间</span>
      <strong style={{ fontSize: 'var(--text-3xl)', fontVariantNumeric: 'tabular-nums' }}>
        {String(Math.floor(seconds / 60)).padStart(2, '0')}:{String(seconds % 60).padStart(2, '0')}
      </strong>
      <div className="row">
        <Button data-size="icon-sm" aria-label="重置计时" onClick={() => { setEnd(undefined); setSeconds(1500); }}><RotateCcw trigger="auto" /></Button>
        <Button data-size="icon-sm" data-variant="primary" aria-label={running ? '暂停计时' : '开始计时'}
          onClick={() => {
            if (!seconds) setSeconds(1500);
            setEnd(running ? undefined : Date.now() + (seconds || 1500) * 1000);
          }}>
          {running ? <Pause trigger="auto" /> : <Play trigger="auto" />}
        </Button>
      </div>
    </div>
  );
}
