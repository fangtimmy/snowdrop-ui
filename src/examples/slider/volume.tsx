import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack, SliderValue } from '@ui-sdk/react/slider';

export const meta = {
  order: 1,
  label: '单值',
  note: '拖动、方向键和表单值都沿用原生范围输入；数值跟着滑块走，不用自己接状态。',
};

export default function SliderVolume() {
  return (
    <Slider defaultValue={42} min={0} max={100} aria-label="音量">
      <div className="spread">
        <span className="field-label">音量</span>
        <SliderValue />
      </div>
      <SliderControl>
        <SliderTrack><SliderIndicator /></SliderTrack>
        <SliderThumb index={0} aria-label="音量" />
      </SliderControl>
    </Slider>
  );
}
