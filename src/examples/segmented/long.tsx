import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control';

export const meta = {
  order: 3,
  label: '长选项',
  note: '四个长选项放不进一屏时也不换行：轨道在自己宽度里横向滚动，选中的那格照样跟着走。',
};

// The track is as wide as a settings panel, not the page.
const column = { inlineSize: '100%', maxInlineSize: '20rem' };

const sections = [
  ['overview', '概览'],
  ['members', '成员与权限'],
  ['releases', '发布记录'],
  ['audit', '审计日志'],
] as const;

export default function SegmentedLong() {
  return (
    <div className="stack" style={column}>
      <SegmentedControl defaultValue="releases" aria-label="项目设置">
        <SegmentedControlIndicator />
        {sections.map(([value, label]) => (
          <SegmentedControlItem key={value} value={value}>{label}</SegmentedControlItem>
        ))}
      </SegmentedControl>
    </div>
  );
}
