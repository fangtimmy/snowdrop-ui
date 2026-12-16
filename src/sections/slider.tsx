import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack, SliderValue } from '@ui-sdk/react/slider';
import { Demo, Snippet } from './parts';

/** The `slider` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'slider',
  group: '输入',
  order: 11,
  title: '滑块',
  note: '轨道和滑块由 SDK 定位；拖动、方向键和表单值都沿用原生范围输入的语义。',
};

export default function Demo_slider() {
  return (
    <>
          <Demo label="单值">
            <div className="slider-demo">
              <Slider defaultValue={42} min={0} max={100} aria-label="音量">
                <div className="slider-head"><span className="field-label">音量</span><SliderValue /></div>
                <SliderControl>
                  <SliderTrack><SliderIndicator /></SliderTrack>
                  <SliderThumb index={0} aria-label="音量" />
                </SliderControl>
              </Slider>
            </div>
          </Demo>
          <Demo label="区间">
            <div className="slider-demo">
              <Slider defaultValue={[240, 680]} min={0} max={1000} step={10} aria-label="价格区间">
                <div className="slider-head"><span className="field-label">价格区间</span><SliderValue /></div>
                <SliderControl>
                  <SliderTrack><SliderIndicator /></SliderTrack>
                  <SliderThumb index={0} aria-label="最低价" />
                  <SliderThumb index={1} aria-label="最高价" />
                </SliderControl>
              </Slider>
            </div>
          </Demo>
          <Snippet code={`import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from "@ui-sdk/react/slider";

export const Volume = () => (
  <Slider defaultValue={42} min={0} max={100} aria-label="音量">
    <SliderControl>
      <SliderTrack><SliderIndicator /></SliderTrack>
      <SliderThumb index={0} aria-label="音量" />
    </SliderControl>
  </Slider>
);`} />
        
    </>
  );
}
