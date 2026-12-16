import { createRoot } from 'react-dom/client';
import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaThumb,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSliderThumb,
  ColorPickerSwatch,
  ColorPickerSwatchItem,
  ColorPickerSwatches,
} from '@ui-sdk/react/color-picker';

// The same copy, value and states as `scripts/compare/hero/color.jsx`.
//
// Where the reference assembles six components, this is one: `ColorPicker` owns
// the value and every part reads it, so a view is a list of the parts it shows.
// The collapsed row is a composition — the chip beside a hex field — because the
// SDK has no trigger part and no popover of its own.
const view = location.pathname.slice(1);

const value = '#3b62d9';
const saved = ['#3b62d9', '#6f5bd6', '#c9507d', '#c2751f', '#2f9e6e', '#0e7490', '#f2f4f7', '#1f2937'];

function Presets() {
  return (
    <ColorPickerSwatches aria-label="已保存的色板">
      {saved.map((color) => <ColorPickerSwatchItem key={color} value={color} />)}
    </ColorPickerSwatches>
  );
}

function HexField() {
  return (
    <span className="input-group">
      <ColorPickerSwatch />
      <ColorPickerInput className="input" aria-label="颜色值" />
    </span>
  );
}

function Panel({ disabled = false }) {
  return (
    <ColorPicker aria-label="强调色" defaultValue={value} disabled={disabled}>
      <ColorPickerArea>
        <ColorPickerAreaThumb aria-label="饱和度和明度" />
      </ColorPickerArea>
      <ColorPickerSlider channel="hue">
        <ColorPickerSliderThumb aria-label="色相" />
      </ColorPickerSlider>
      <ColorPickerSlider channel="alpha">
        <ColorPickerSliderThumb aria-label="不透明度" />
      </ColorPickerSlider>
      <HexField />
      <Presets />
    </ColorPicker>
  );
}

// The collapsed row, and the only state a closed picker has here: the chip and
// the digits, inside the same field a form would show.
function Collapsed() {
  return (
    <ColorPicker aria-label="强调色" defaultValue={value}>
      <HexField />
    </ColorPicker>
  );
}

createRoot(document.querySelector('main')).render(
  view === 'trigger' ? <Collapsed />
    : view === 'swatches' ? (
      <ColorPicker aria-label="强调色" defaultValue={value}>
        <Presets />
      </ColorPicker>
    )
      : <Panel disabled={view === 'disabled'} />,
);
