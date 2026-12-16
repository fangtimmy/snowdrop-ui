import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaCanvas,
  ColorPickerAreaThumb,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSliderThumb,
  ColorPickerSwatch,
} from '@ui-sdk/react/color-picker';

export const meta = {
  order: 3,
  label: 'OKLCH：色域边缘',
  note: '声明 space="oklch" 之后，字段读的是 oklch()，区域换成画布画的彩度—亮度平面。',
};

export default function ColorPickerOklch() {
  return (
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
  );
}
