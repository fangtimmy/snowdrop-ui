import {
  ColorPicker,
  ColorPickerInput,
  ColorPickerSwatch,
  ColorPickerSwatchItem,
  ColorPickerSwatches,
} from '@ui-sdk/react/color-picker';

export const meta = {
  order: 2,
  label: '紧凑：色板加十六进制',
  note: '标签色只有六个固定值：一行十六进制字段加一排色板就够了，不用拖区域。',
};

// Labels are a smaller, darker set: they have to read on a white card.
const labelColors = ['#0f766e', '#7c3aed', '#b45309', '#be123c', '#0369a1', '#4d7c0f'];

export default function ColorPickerCompact() {
  return (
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
  );
}
