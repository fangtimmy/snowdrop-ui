import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack, SliderValue } from '@ui-sdk/react/slider';

export const meta = {
  order: 4,
  label: '纵向',
  note: '分别调节三个环境的流量比例，按 ↑ 增加，按 ↓ 减少。',
};

const lanes = [
  { label: '预发', value: 20 },
  { label: '灰度', value: 45 },
  { label: '生产', value: 100 },
];

export default function SliderVertical() {
  return (
    <div className="row">
      {lanes.map((lane) => (
        <div key={lane.label} style={{ flex: '1 1 0', maxInlineSize: 'calc(96 * var(--ui-unit))' }}>
          <Slider
            defaultValue={lane.value}
            min={0}
            max={100}
            orientation="vertical"
            thumbAlignment="edge"
            aria-label={`${lane.label}流量（%）`}
          >
            <SliderValue />
            <SliderControl>
              <SliderTrack><SliderIndicator /></SliderTrack>
              <SliderThumb index={0} aria-label={`${lane.label}流量`} />
            </SliderControl>
            <span className="field-label">{lane.label}</span>
          </Slider>
        </div>
      ))}
    </div>
  );
}
