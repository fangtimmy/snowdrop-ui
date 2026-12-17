import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field';
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputScrubArea,
  NumberInputScrubAreaCursor,
} from '@ui-sdk/react/number-input';
import { ArrowLeftRight, Minus, Plus } from 'kubai-icons-react/line';

export const meta = {
  order: 2,
  label: '拖拽调整',
  note: '按住标签左右拖动就改值，拖多少像素算一步由 pixelsPerStep 决定，比连点按钮快。',
};

// A field is as wide as a form column, not as wide as the page.
const column = { inlineSize: '100%', maxInlineSize: '18rem' };

export default function NumberInputScrub() {
  return (
    <div style={column}>
      <Field name="rowHeight">
        <NumberInput defaultValue={24} min={16} max={48}>
          <NumberInputScrubArea pixelsPerStep={2}>
            <FieldLabel>行高（拖拽调整）</FieldLabel>
            <NumberInputScrubAreaCursor><ArrowLeftRight trigger="auto" /></NumberInputScrubAreaCursor>
          </NumberInputScrubArea>
          <NumberInputGroup data-variant="split">
            <NumberInputDecrement aria-label="调矮一像素">
              <Minus trigger="auto" />
            </NumberInputDecrement>
            <NumberInputControl />
            <NumberInputIncrement aria-label="调高一像素">
              <Plus trigger="auto" />
            </NumberInputIncrement>
          </NumberInputGroup>
        </NumberInput>
        <FieldDescription>在 16 到 48 之间，按住标签左右拖动。</FieldDescription>
      </Field>
    </div>
  );
}
