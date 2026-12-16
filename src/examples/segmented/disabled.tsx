import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control';

export const meta = {
  order: 2,
  label: '含禁用项',
  note: '暂时用不上的选项留在原位并变淡：切换视图时按钮组不会因为少一项而挪位。',
};

export default function SegmentedDisabled() {
  return (
    <SegmentedControl defaultValue="list" aria-label="布局">
      <SegmentedControlIndicator />
      <SegmentedControlItem value="list">列表</SegmentedControlItem>
      <SegmentedControlItem value="board">看板</SegmentedControlItem>
      <SegmentedControlItem value="timeline" disabled>时间线</SegmentedControlItem>
    </SegmentedControl>
  );
}
