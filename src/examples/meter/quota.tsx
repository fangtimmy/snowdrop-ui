import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from '@ui-sdk/react/meter';

export const meta = {
  order: 2,
  label: '配额警告',
  note: '阈值不在组件里：谁定规则谁给 data-tone="warning"，条只负责把颜色换过来。',
};

// A meter is as wide as a summary block, not as wide as the page.
const column = { inlineSize: '100%', maxInlineSize: '360px' };
const hint = { margin: 0, color: 'var(--color-muted)', fontSize: 'var(--text-xs)' };

export default function MeterQuota() {
  return (
    <div className="stack" style={column}>
      <Meter
        value={92}
        data-tone="warning"
        getValueLabel={(value) => `本月调用配额已用 ${value}%`}
      >
        <MeterLabel>本月调用配额</MeterLabel>
        <MeterValue>92%</MeterValue>
        <MeterTrack><MeterIndicator /></MeterTrack>
      </Meter>
      <p style={hint}>只剩 8%，用完后的调用按每千次 0.4 元计费。</p>
    </div>
  );
}
