import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaThumb,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSliderThumb,
  ColorPickerSwatch,
} from '@ui-sdk/react/color-picker';

export const meta = {
  order: 4,
  label: '禁用：已归档的强调色',
  note: '归档的项目还能读自己的强调色，但整块取色器一次变暗、不能拖，也没有第二层按钮禁用。',
};

export default function ColorPickerDisabled() {
  return (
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
  );
}
