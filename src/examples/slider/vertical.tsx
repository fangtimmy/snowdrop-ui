import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack, SliderValue } from '@ui-sdk/react/slider';

export const meta = {
  order: 4,
  label: '纵向',
  note: '流量按环境排成三列：轨道竖起来，读数在上、名字在下，上下方向键改值，拖的是同一根拇指。',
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
        // The column the page would give it: a vertical slider takes its width
        // from here, not from the rail.
        <div key={lane.label} style={{ inlineSize: '96px' }}>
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
