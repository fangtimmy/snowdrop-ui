import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaCanvas,
  ColorPickerAreaThumb,
  ColorPickerEyeDropper,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSliderThumb,
  ColorPickerSwatch,
  ColorPickerSwatchItem,
  ColorPickerSwatches,
} from '@ui-sdk/react/color-picker';
import { Pipette } from 'lucide-react';
import { Demo, Snippet } from './parts';

/** The `color-picker` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'color-picker',
  group: '输入',
  order: 47,
  title: '取色器',
  note: '两个通道一起拖的区域、每通道一条滑块、一个能读任意 CSS 颜色的字段；拖动和方向键沿用滑块的语义，值最后写成一个颜色。',
};

// The product's own palette: the accent 皮肤工坊 writes into `--color-accent`,
// then the hues the design system ships for charts and states.
const brandColors = ['#3b62d9', '#6f5bd6', '#c9507d', '#c2751f', '#2f9e6e', '#0e7490', '#5b6474'];

// Labels are a smaller, darker set: they have to read on a white card.
const labelColors = ['#0f766e', '#7c3aed', '#b45309', '#be123c', '#0369a1', '#4d7c0f'];

export default function Demo_color_picker() {
  return (
    <>
      <Demo label="完整取色器">
        <ColorPicker aria-label="强调色" defaultValue="#3b62d9">
          <ColorPickerArea>
            <ColorPickerAreaThumb aria-label="饱和度和明度" />
          </ColorPickerArea>
          <ColorPickerSlider channel="hue">
            <ColorPickerSliderThumb aria-label="色相" />
          </ColorPickerSlider>
          <ColorPickerSlider channel="alpha">
            <ColorPickerSliderThumb aria-label="不透明度" />
          </ColorPickerSlider>
          {/* A hex value is a field: the fill, the line and the focus all come from
              `.input-group`, so the picker does not grow a second set of field rules. */}
          <span className="input-group">
            <ColorPickerSwatch />
            <ColorPickerInput className="input" aria-label="颜色值" />
            <ColorPickerEyeDropper className="input-action" aria-label="从屏幕取色">
              <Pipette aria-hidden="true" />
            </ColorPickerEyeDropper>
          </span>
          <ColorPickerSwatches aria-label="品牌色板">
            {brandColors.map((color) => (
              <ColorPickerSwatchItem key={color} value={color} />
            ))}
          </ColorPickerSwatches>
        </ColorPicker>
      </Demo>
      <Demo label="紧凑：色板加十六进制">
        <ColorPicker aria-label="标签颜色" defaultValue="#0f766e">
          <span className="input-group">
            <ColorPickerSwatch />
            <ColorPickerInput className="input" aria-label="标签颜色值" />
          </span>
          <ColorPickerSwatches aria-label="标签色板">
            {labelColors.map((color) => (
              <ColorPickerSwatchItem key={color} value={color} />
            ))}
          </ColorPickerSwatches>
        </ColorPicker>
      </Demo>
      <Demo label="OKLCH：色域边缘">
        <ColorPicker aria-label="发布面板的强调色" space="oklch" defaultValue="oklch(0.62 0.19 259)">
          <ColorPickerArea>
            <ColorPickerAreaCanvas />
            <ColorPickerAreaThumb aria-label="彩度和亮度" />
          </ColorPickerArea>
          <ColorPickerSlider channel="hue">
            <ColorPickerSliderThumb aria-label="色相" />
          </ColorPickerSlider>
          <span className="input-group">
            <ColorPickerSwatch />
            <ColorPickerInput className="input" aria-label="颜色值" />
          </span>
        </ColorPicker>
      </Demo>
      <Demo label="禁用：已归档的强调色">
        <ColorPicker aria-label="已归档项目的强调色" defaultValue="#3b62d9" disabled>
          <ColorPickerArea>
            <ColorPickerAreaThumb aria-label="饱和度和明度" />
          </ColorPickerArea>
          <ColorPickerSlider channel="hue">
            <ColorPickerSliderThumb aria-label="色相" />
          </ColorPickerSlider>
          <span className="input-group">
            <ColorPickerSwatch />
            <ColorPickerInput className="input" aria-label="颜色值" />
          </span>
        </ColorPicker>
      </Demo>
      <Snippet code={`import {
  ColorPicker, ColorPickerArea, ColorPickerAreaThumb, ColorPickerInput, ColorPickerSlider,
  ColorPickerSliderThumb, ColorPickerSwatchItem, ColorPickerSwatches,
} from "@ui-sdk/react/color-picker";

const brandColors = ["#3b62d9", "#6f5bd6", "#c9507d", "#2f9e6e"];

export const BrandColorPicker = () => (
  <ColorPicker aria-label="强调色" defaultValue="#3b62d9">
    <ColorPickerArea>
      <ColorPickerAreaThumb aria-label="饱和度和明度" />
    </ColorPickerArea>
    <ColorPickerSlider channel="hue">
      <ColorPickerSliderThumb aria-label="色相" />
    </ColorPickerSlider>
    <ColorPickerSwatches aria-label="品牌色板">
      {brandColors.map((color) => (
        <ColorPickerSwatchItem key={color} value={color} />
      ))}
    </ColorPickerSwatches>
    <ColorPickerInput className="input" aria-label="颜色值" />
  </ColorPicker>
);`} />
    </>
  );
}
