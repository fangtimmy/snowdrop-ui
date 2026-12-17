import { useState } from 'react';
import { Button } from '@ui-sdk/react/button';
import { ChevronLeft, ChevronRight } from 'kubai-icons-react/line';

const weeks = [
  [32, 38, 25, 51, 42, 55, 47, 56, 72, 39, 55, 52, 78, 44, 65, 82, 67, 86, 43, 53, 65],
  [22, 37, 54, 29, 48, 41, 67, 54, 74, 51, 64, 88, 68, 41, 54, 47, 77, 94, 82, 71, 99],
];

export default function Visits() {
  const [week, setWeek] = useState(1);
  return (
    <div className="stack">
      <div className="spread">
        <div>
          <div className="field-hint">{week ? '本周' : '上周'}访问量</div>
          <div className="row">
            <strong style={{ fontSize: 'var(--text-3xl)', letterSpacing: '-.04em' }}>{week ? '12,840' : '11,424'}</strong>
            <span className="badge" data-tone="success">{week ? '+12.4%' : '+8.2%'}</span>
          </div>
        </div>
        <div className="row">
          <Button data-size="icon-sm" aria-label="上周" disabled={!week} onClick={() => setWeek(0)}><ChevronLeft trigger="auto" /></Button>
          <Button data-size="icon-sm" aria-label="本周" disabled={!!week} onClick={() => setWeek(1)}><ChevronRight trigger="auto" /></Button>
        </div>
      </div>
      <div className="spread" aria-hidden="true" style={{ alignItems: 'end', gap: 'var(--space-1)', height: 'calc(60 * var(--ui-unit))' }}>
        {weeks[week]!.map((value, i) => (
          <span key={i} style={{ flex: 1, height: value + '%', borderRadius: 'var(--radius-xs)',
            background: 'var(--color-accent)', opacity: i < 15 ? 0.26 + value / 300 : 1 }} />
        ))}
      </div>
    </div>
  );
}
