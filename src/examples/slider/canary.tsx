import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack, SliderValue } from '@ui-sdk/react/slider';

export const meta = {
  order: 1,
  label: '灰度',
  note: '发布面板的灰度比例：0、50、100 三个刻度写在轨道下，数值读在标签右侧，拖动和方向键都改同一个值。',
};

const marks = [0, 50, 100];

export default function SliderCanary() {
  return (
    <Slider defaultValue={42} min={0} max={100} aria-label="发布面板灰度" thumbAlignment="edge">
      <div className="spread">
        <span className="field-label">发布面板灰度（%）</span>
        <SliderValue />
      </div>
      <SliderControl>
        <SliderTrack><SliderIndicator /></SliderTrack>
        <SliderThumb index={0} aria-label="发布面板灰度" />
      </SliderControl>
      <div className="slider-marks">
        {marks.map((value) => <span key={value} className="slider-mark">{value}</span>)}
      </div>
    </Slider>
  );
}
