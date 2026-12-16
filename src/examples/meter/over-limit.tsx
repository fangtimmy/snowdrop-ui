import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from '@ui-sdk/react/meter';

export const meta = {
  order: 3,
  label: '超过红线',
  note: '越过上限用 danger，接下来做什么由旁边的文案说清；条本身不会变成一条错误消息。',
};

// A meter is as wide as a summary block, not as wide as the page.
const column = { inlineSize: '100%', maxInlineSize: '360px' };
const hint = { margin: 0, color: 'var(--color-muted)', fontSize: 'var(--text-xs)' };

export default function MeterOverLimit() {
  return (
    <div className="stack" style={column}>
      <Meter
        value={19.6}
        max={20}
        data-tone="danger"
        format={{ style: 'unit', unit: 'gigabyte', maximumFractionDigits: 1 }}
        getValueLabel={(value, details) => `共享盘已用 ${value} GB，共 ${details.max} GB`}
      >
        <MeterLabel>共享盘</MeterLabel>
        <MeterValue>19.6 / 20 GB</MeterValue>
        <MeterTrack><MeterIndicator /></MeterTrack>
      </Meter>
      <p style={hint}>超过 20 GB 后新文件会被拒绝，请先归档 3 个月前的版本。</p>
    </div>
  );
}
