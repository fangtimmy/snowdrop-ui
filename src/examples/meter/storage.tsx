import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from '@ui-sdk/react/meter';

export const meta = {
  order: 1,
  label: '存储用量',
  note: '标签、读数和轨道在同一块里：读数是 8.4 / 10 GB，条只是这句话的图形，不是任务的百分比。',
};

// A meter is as wide as a summary block, not as wide as the page.
const column = { inlineSize: '100%', maxInlineSize: '360px' };

export default function MeterStorage() {
  return (
    <div className="stack" style={column}>
      <Meter
        value={8.4}
        max={10}
        format={{ style: 'unit', unit: 'gigabyte', maximumFractionDigits: 1 }}
        getValueLabel={(value, details) => `团队存储已用 ${value} GB，共 ${details.max} GB`}
      >
        <MeterLabel>团队存储</MeterLabel>
        <MeterValue>8.4 / 10 GB</MeterValue>
        <MeterTrack><MeterIndicator /></MeterTrack>
      </Meter>
    </div>
  );
}
