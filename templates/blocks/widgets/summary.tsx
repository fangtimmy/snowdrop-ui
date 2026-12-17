import { useState } from 'react';
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control';

const data = {
  周: [38, 60, 44, 92, 48, 69, 84],
  月: [44, 75, 56, 91],
};

export default function Summary() {
  const [range, setRange] = useState<'周' | '月'>('周');
  const total = data[range].reduce((a, b) => a + b, 0);
  return (
    <div className="stack" style={{ gap: 'var(--space-5)' }}>
      <div className="spread">
        <strong>完成任务</strong>
        <SegmentedControl aria-label="统计周期" value={range} onValueChange={(v) => setRange(v === '周' ? '周' : '月')}>
          <SegmentedControlIndicator />
          <SegmentedControlItem value="周">周</SegmentedControlItem>
          <SegmentedControlItem value="月">月</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <div><strong style={{ fontSize: 'var(--text-3xl)' }}>{total}</strong> 项 · 近 {data[range].length} {range}</div>
      <div className="spread" style={{ height: 'calc(148 * var(--ui-unit))', alignItems: 'end' }}>
        {data[range].map((v, i) => (
          <div key={i} className="stack" style={{ width: '100%', height: v + '%' }}>
            <span className="field-hint" style={{ textAlign: 'center' }}>{v}</span>
            <span style={{ height: 'calc(' + v + ' * var(--ui-unit))', background: 'var(--color-accent)', borderRadius: 'var(--radius-xs)' }} />
          </div>
        ))}
      </div>
      <div className="field-hint">设计系统团队 · 截至 11 月 12 日</div>
    </div>
  );
}
