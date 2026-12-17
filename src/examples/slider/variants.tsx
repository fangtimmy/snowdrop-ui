import { type CSSProperties } from 'react';
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack, SliderValue } from '@ui-sdk/react/slider';

export const meta = {
  order: 5,
  label: '形态',
  note: '胶囊环显示透明度，细轨道调节笔宽，圆环标出色相。',
};

const opacity = {
  '--slider-track-background': 'linear-gradient(to right, var(--color-line), var(--color-accent))',
} as CSSProperties;

const hue = {
  '--slider-track-background': 'linear-gradient(to right in hsl longer hue, red, red)',
} as CSSProperties;

export default function SliderVariants() {
  return (
    <div className="stack">
      <Slider
        data-variant="ring"
        style={opacity}
        defaultValue={42}
        min={0}
        max={100}
        format={{ style: 'unit', unit: 'percent' }}
        aria-label="界面透明度"
        thumbAlignment="edge"
      >
        <div className="spread">
          <span className="field-label">界面透明度</span>
          <SliderValue />
        </div>
        <SliderControl>
          <SliderTrack />
          <SliderThumb index={0} aria-label="界面透明度" />
        </SliderControl>
      </Slider>

      <Slider
        data-variant="line"
        defaultValue={12}
        min={0}
        max={24}
        format={(value) => `${value} px`}
        aria-label="触控笔大小"
        thumbAlignment="edge"
      >
        <div className="spread">
          <span className="field-label">触控笔大小</span>
          <SliderValue />
        </div>
        <SliderControl>
          <SliderTrack><SliderIndicator /></SliderTrack>
          <SliderThumb index={0} aria-label="触控笔大小" />
        </SliderControl>
      </Slider>

      <Slider
        data-variant="color"
        style={hue}
        defaultValue={232}
        min={0}
        max={360}
        format={(value) => `${Math.round(value)}°`}
        aria-label="强调色色相"
        thumbAlignment="edge"
      >
        <div className="spread">
          <span className="field-label">强调色色相</span>
          <SliderValue />
        </div>
        <SliderControl>
          <SliderTrack />
          <SliderThumb index={0} aria-label="强调色色相" />
        </SliderControl>
      </Slider>
    </div>
  );
}
