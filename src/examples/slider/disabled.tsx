import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack, SliderValue } from '@ui-sdk/react/slider';

export const meta = {
  order: 3,
  label: '禁用与刻度',
  note: '禁用的滑块仍把数值写成文字，不靠指针位置读；带刻度的滑块把 0、50、100 标在轨道下。',
};

export default function SliderRetention() {
  return (
    <div className="stack">
      <Slider
        defaultValue={60}
        min={0}
        max={100}
        disabled
        format={(value) => `${value} 天`}
        aria-label="审计日志保留"
      >
        <div className="spread">
          <span className="field-label">审计日志保留</span>
          <SliderValue />
        </div>
        <SliderControl>
          <SliderTrack><SliderIndicator /></SliderTrack>
          <SliderThumb index={0} aria-label="审计日志保留" />
        </SliderControl>
      </Slider>

      <Slider
        defaultValue={35}
        min={0}
        max={100}
        step={5}
        format={(value) => `${value}%`}
        aria-label="发布面板灰度"
      >
        <div className="spread">
          <span className="field-label">发布面板灰度</span>
          <SliderValue />
        </div>
        <SliderControl>
          <SliderTrack><SliderIndicator /></SliderTrack>
          <SliderThumb index={0} aria-label="发布面板灰度" />
        </SliderControl>
        <div className="spread">
          <span className="field-hint">0</span>
          <span className="field-hint">50</span>
          <span className="field-hint">100</span>
        </div>
      </Slider>
    </div>
  );
}
