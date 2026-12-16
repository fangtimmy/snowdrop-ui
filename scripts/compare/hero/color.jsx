import { createRoot } from 'react-dom/client';
import {
  ColorArea,
  ColorField,
  ColorPicker,
  ColorSlider,
  ColorSwatch,
  ColorSwatchPicker,
  ColorSwatchPickerIndicator,
  ColorSwatchPickerItem,
  ColorSwatchPickerSwatch,
} from '@heroui/react';

// The same copy, value and states as `scripts/compare/color.jsx`.
//
// HeroUI needs six components to draw one colour picker: a two-channel canvas
// (`ColorArea`), a channel bar (`ColorSlider`), the value field (`ColorField`
// over `ColorInputGroup`), a display chip (`ColorSwatch`) and the preset grid
// (`ColorSwatchPicker`). Snowdrop ships one. The four views are the four
// segments worth comparing: the collapsed row, the open panel, the preset grid
// and the disabled picker.
//
// The reference's panel is a popover, so it renders in a portal and cannot sit
// in a side-by-side image. The shell below is the popover's own element wearing
// its own class in flow: its min-width, padding, gap, radius and shadow are the
// reference's own numbers, not a retyping of them.
const view = location.pathname.slice(1);

const value = '#3b62d9';
// Eight saved colours, the first one the current value. A light and a dark chip
// are in the set so the selected mark has to read on both.
const saved = ['#3b62d9', '#6f5bd6', '#c9507d', '#c2751f', '#2f9e6e', '#0e7490', '#f2f4f7', '#1f2937'];

// The reference's panel *is* a surface: 8 of padding on each side inside it. Its
// intrinsic width grows with the value field, so both columns are pinned here to
// 240 of *content* — the reference's panel is then 256 wide, ours is the 240 of
// content alone and the popover around it would draw the padding. Pinning the
// content instead of the box is what makes the field, the grid and the plate
// comparable at one width.
const content = 240;
const shell = { width: content + 16, minWidth: content + 16 };

function Presets({ isDisabled }) {
  return (
    <ColorSwatchPicker aria-label="已保存的色板" defaultValue={value} isDisabled={isDisabled}>
      {saved.map((color) => (
        <ColorSwatchPickerItem key={color} color={color}>
          <ColorSwatchPickerSwatch />
          <ColorSwatchPickerIndicator />
        </ColorSwatchPickerItem>
      ))}
    </ColorSwatchPicker>
  );
}

function HexField({ isDisabled }) {
  return (
    <ColorField aria-label="颜色值" isDisabled={isDisabled} fullWidth>
      <ColorField.Group variant="secondary">
        <ColorField.Prefix><ColorSwatch color={value} /></ColorField.Prefix>
        <ColorField.Input />
      </ColorField.Group>
    </ColorField>
  );
}

function Panel({ isDisabled }) {
  return (
    <ColorPicker aria-label="强调色" defaultValue={value} isDisabled={isDisabled}>
      <div className="color-picker__popover" style={shell}>
        {/* The value is a hex string, so the plate has to be told which space its
            two axes are in: saturation across, brightness up. */}
        <ColorArea xChannel="saturation" yChannel="brightness" colorSpace="hsb">
          <ColorArea.Thumb />
        </ColorArea>
        {/* `data-probe` is the suite's way of telling the two channel rows apart:
            the reference's row carries no channel attribute. */}
        <ColorSlider channel="hue" colorSpace="hsl" data-probe="hue">
          <ColorSlider.Track><ColorSlider.Thumb /></ColorSlider.Track>
        </ColorSlider>
        <ColorSlider channel="alpha" colorSpace="hsl" data-probe="alpha">
          <ColorSlider.Track><ColorSlider.Thumb /></ColorSlider.Track>
        </ColorSlider>
        <HexField isDisabled={isDisabled} />
        <Presets isDisabled={isDisabled} />
      </div>
    </ColorPicker>
  );
}

// The collapsed row: a chip and the value. HeroUI keeps it in the picker's
// trigger; the same chip and digits in a field is `ColorField`, which is what a
// form uses when the picker is not open. Both are here — Snowdrop has no trigger
// part, so the field is the row that can be compared.
function Collapsed() {
  return (
    <>
      <div style={{ width: content }}>
        <ColorPicker aria-label="强调色" defaultValue={value}>
          <ColorPicker.Trigger>
            <ColorSwatch size="xs" />
            <span>{value}</span>
          </ColorPicker.Trigger>
        </ColorPicker>
      </div>
      <div style={{ width: content, marginTop: 24 }}>
        <HexField />
      </div>
    </>
  );
}

createRoot(document.querySelector('main')).render(
  view === 'trigger' ? <Collapsed />
    : view === 'swatches' ? (
      <ColorPicker aria-label="强调色" defaultValue={value}>
        <div className="color-picker__popover" style={shell}><Presets /></div>
      </ColorPicker>
    )
      : <Panel isDisabled={view === 'disabled'} />,
);
