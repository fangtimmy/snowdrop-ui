import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from '@ui-sdk/react/meter';

export const meta = {
  order: 1,
  label: '存储用量',
  note: '改变已用容量和总配额，观察读数与轨道的比例。',
};

// A meter is as wide as a summary block, not as wide as the page.
const column = { inlineSize: '100%', maxInlineSize: '360px' };

export default function MeterStorage({
  value = 8.4, max = 10, showValue = true,
}: {
  value?: 0 | 5 | 8.4 | 10;
  max?: 10 | 20 | 50;
  showValue?: boolean;
}) {
  return (
    <div className="stack" style={column}>
      <Meter
        value={value}
        max={max}
        format={{ style: 'unit', unit: 'gigabyte', maximumFractionDigits: 1 }}
        getValueLabel={(value, details) => `团队存储已用 ${value} GB，共 ${details.max} GB`}
      >
        <MeterLabel>团队存储</MeterLabel>
        {showValue && <MeterValue>{value} / {max} GB</MeterValue>}
        <MeterTrack><MeterIndicator /></MeterTrack>
      </Meter>
    </div>
  );
}
