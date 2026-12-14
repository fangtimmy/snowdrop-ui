import { useState } from 'react';
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control';
import { type View, Demo, Snippet, views } from './parts';

/** The `segmented` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'segmented',
  group: '动作',
  order: 4,
  title: '分段控制',
  note: '同一组互斥选项；滑块位置由 SDK 测量，按下时和按钮一样有回弹。',
};

export default function Demo_segmented() {
  const [view, setView] = useState<View>('week');

  return (
    <>
          <Demo label="视图切换">
            <div className="row">
              <SegmentedControl value={view} onValueChange={(next) => next && setView(next)} aria-label="时间范围">
                <SegmentedControlIndicator />
                {views.map(([value, label]) => (
                  <SegmentedControlItem key={value} value={value}>{label}</SegmentedControlItem>
                ))}
              </SegmentedControl>
              <span className="hint">当前：{views.find(([value]) => value === view)?.[1]}</span>
            </div>
          </Demo>
          <Demo label="含禁用项">
            <SegmentedControl defaultValue="list" aria-label="布局">
              <SegmentedControlIndicator />
              <SegmentedControlItem value="list">列表</SegmentedControlItem>
              <SegmentedControlItem value="board">看板</SegmentedControlItem>
              <SegmentedControlItem value="timeline" disabled>时间线</SegmentedControlItem>
            </SegmentedControl>
          </Demo>
          <Snippet code={`import {
  SegmentedControl, SegmentedControlIndicator, SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";

export const TimeRange = () => (
  <SegmentedControl defaultValue="week" aria-label="时间范围">
    <SegmentedControlIndicator />
    <SegmentedControlItem value="day">日</SegmentedControlItem>
    <SegmentedControlItem value="week">周</SegmentedControlItem>
    <SegmentedControlItem value="month">月</SegmentedControlItem>
  </SegmentedControl>
);`} />
        
    </>
  );
}
