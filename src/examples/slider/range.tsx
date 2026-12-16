import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack, SliderValue } from '@ui-sdk/react/slider';

export const meta = {
  order: 2,
  label: '区间',
  note: '两个拇指共用一个轨道，值在同一行连起来读；步长 10 让预算落在整十档。',
};

export default function SliderPriceRange() {
  return (
    <Slider defaultValue={[240, 680]} min={0} max={1000} step={10} aria-label="价格区间">
      <div className="spread">
        <span className="field-label">价格区间</span>
        <SliderValue />
      </div>
      <SliderControl>
        <SliderTrack><SliderIndicator /></SliderTrack>
        <SliderThumb index={0} aria-label="最低价" />
        <SliderThumb index={1} aria-label="最高价" />
      </SliderControl>
    </Slider>
  );
}
