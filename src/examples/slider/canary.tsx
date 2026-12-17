import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack, SliderValue } from '@ui-sdk/react/slider';

export const meta = {
  order: 1,
  label: '灰度',
  note: '拖动手柄或用方向键调整灰度比例，读数随之更新。',
};

const ticks = [0, 50, 100];

export default function SliderCanary({
  step = 1, marks = true, readOnly = false, disabled = false,
}: {
  step?: 1 | 5 | 10;
  marks?: boolean;
  readOnly?: boolean;
  disabled?: boolean;
}) {
  return (
    <Slider step={step} readOnly={readOnly} disabled={disabled} defaultValue={42} min={0} max={100}
      aria-label="发布面板灰度" thumbAlignment="edge">
      <div className="spread">
        <span className="field-label">发布面板灰度（%）</span>
        <SliderValue />
      </div>
      <SliderControl>
        <SliderTrack><SliderIndicator /></SliderTrack>
        <SliderThumb index={0} aria-label="发布面板灰度" />
      </SliderControl>
      {marks && (
        <div className="slider-marks">
          {ticks.map((value) => <span key={value} className="slider-mark">{value}</span>)}
        </div>
      )}
    </Slider>
  );
}
