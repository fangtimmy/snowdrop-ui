import { useState } from 'react';
import { Button } from '@ui-sdk/react/button';
import { ChevronLeft, ChevronRight } from 'kubai-icons-react/line';

export default function Day() {
  const [date, setDate] = useState(new Date(2026, 10, 12));
  const move = (by: number) => setDate(new Date(date.getFullYear(), date.getMonth(), date.getDate() + by));
  return (
    <div className="stack" style={{ gap: 'var(--space-1)', textAlign: 'center' }}>
      <strong style={{ color: 'var(--color-accent-text)' }}>{date.toLocaleDateString('zh-CN', { weekday: 'long' })}</strong>
      <div className="spread">
        <Button data-size="icon-sm" data-variant="ghost" aria-label="前一天" onClick={() => move(-1)}><ChevronLeft trigger="auto" /></Button>
        <strong style={{ fontSize: 'calc(40 * var(--ui-unit))', letterSpacing: '-.06em' }}>{date.getDate()}</strong>
        <Button data-size="icon-sm" data-variant="ghost" aria-label="后一天" onClick={() => move(1)}><ChevronRight trigger="auto" /></Button>
      </div>
      <span className="field-hint">{date.getFullYear()} 年 {date.getMonth() + 1} 月</span>
    </div>
  );
}
