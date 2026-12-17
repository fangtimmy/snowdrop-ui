import { useState } from 'react';
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control';

export const meta = {
  order: 1,
  label: '视图切换',
  note: '同一组互斥选项；滑块位置由 SDK 测量，选中项是一个真实的单选，表单提交拿得到值。',
};

const views = [
  ['day', '日'],
  ['week', '周'],
  ['month', '月'],
] as const;

export default function SegmentedViews({
  orientation = 'horizontal', loop = true, readOnly = false, disabled = false,
}: {
  orientation?: 'horizontal' | 'vertical';
  loop?: boolean;
  readOnly?: boolean;
  disabled?: boolean;
}) {
  const [view, setView] = useState<'day' | 'week' | 'month'>('week');

  return (
    <div className="row">
      <SegmentedControl orientation={orientation} loop={loop} readOnly={readOnly} disabled={disabled}
        value={view} onValueChange={(next) => next && setView(next)} aria-label="时间范围">
        <SegmentedControlIndicator />
        {views.map(([value, label]) => (
          <SegmentedControlItem key={value} value={value}>{label}</SegmentedControlItem>
        ))}
      </SegmentedControl>
      <span className="field-hint">当前：{views.find(([value]) => value === view)?.[1]}</span>
    </div>
  );
}
