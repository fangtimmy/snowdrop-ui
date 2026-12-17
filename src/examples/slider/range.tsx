import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack, SliderValue } from '@ui-sdk/react/slider';

export const meta = {
  order: 2,
  label: '区间',
  note: '两个拇指共用一个轨道，中间那段就是区间；读数由两个值拼成一句，拇指不会互相穿过。',
};

export default function SliderBudgetRange({ step = 10 }: { step?: 10 | 20 | 40 }) {
  return (
    <Slider defaultValue={[240, 680]} min={0} max={1000} step={step} aria-label="月度预算" thumbAlignment="edge">
      <div className="spread">
        <span className="field-label">月度预算（元）</span>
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
