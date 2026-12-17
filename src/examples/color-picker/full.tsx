import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaThumb,
  ColorPickerEyeDropper,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSliderThumb,
  ColorPickerSwatch,
  ColorPickerSwatchItem,
  ColorPickerSwatches,
} from '@ui-sdk/react/color-picker';
import { Pipette } from 'kubai-icons-react/line';

export const meta = {
  order: 1,
  label: '完整取色器',
  note: '区域定饱和度和明度，两条滑块定色相与不透明度，字段能读任意 CSS 颜色，最后一行是这个产品自己的品牌色。',
};

// The product's own palette: the accent 皮肤工坊 writes into `--color-accent`,
// then the hues the design system ships for charts and states.
const brandColors = ['#3b62d9', '#6f5bd6', '#c9507d', '#c2751f', '#2f9e6e', '#0e7490', '#5b6474'];

export default function ColorPickerFull({
  alpha = true, swatches = true, readOnly = false, disabled = false,
}: {
  alpha?: boolean;
  swatches?: boolean;
  readOnly?: boolean;
  disabled?: boolean;
}) {
  return (
    <ColorPicker readOnly={readOnly} disabled={disabled} aria-label="强调色" defaultValue="#3b62d9">
      <ColorPickerArea>
        <ColorPickerAreaThumb aria-label="饱和度和明度" />
      </ColorPickerArea>
      <ColorPickerSlider channel="hue">
        <ColorPickerSliderThumb aria-label="色相" />
      </ColorPickerSlider>
      {alpha && (
        <ColorPickerSlider channel="alpha">
          <ColorPickerSliderThumb aria-label="不透明度" />
        </ColorPickerSlider>
      )}
      {/* A hex value is a field: the fill, the line and the focus all come from
          `.input-group`, so the picker does not grow a second set of field rules. */}
      <span className="input-group">
        <ColorPickerSwatch />
        <ColorPickerInput className="input" aria-label="颜色值" />
        <ColorPickerEyeDropper className="input-action" aria-label="从屏幕取色">
          <Pipette trigger="auto" />
        </ColorPickerEyeDropper>
      </span>
      {swatches && (
        <ColorPickerSwatches aria-label="品牌色板">
          {brandColors.map((color) => (
            <ColorPickerSwatchItem key={color} value={color} />
          ))}
        </ColorPickerSwatches>
      )}
    </ColorPicker>
  );
}
