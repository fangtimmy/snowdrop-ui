import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field';
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from '@ui-sdk/react/number-input';
import { Minus, Plus } from 'kubai-icons-react/line';

export const meta = {
  order: 3,
  label: '禁用',
  note: '禁用是整条字段的事：标签、壳和两个步进按钮一起淡出，也不再响应指针。',
};

// A field is as wide as a form column, not as wide as the page.
const column = { inlineSize: '100%', maxInlineSize: '18rem' };

export default function NumberInputDisabled() {
  return (
    <div style={column}>
      <Field name="seatLimit" disabled>
        <FieldLabel>库存上限</FieldLabel>
        <NumberInput defaultValue={60} min={1} max={120}>
          <NumberInputGroup data-variant="split">
            <NumberInputDecrement aria-label="减少上限">
              <Minus trigger="auto" />
            </NumberInputDecrement>
            <NumberInputControl />
            <NumberInputIncrement aria-label="提高上限">
              <Plus trigger="auto" />
            </NumberInputIncrement>
          </NumberInputGroup>
        </NumberInput>
        <FieldDescription>由套餐决定，需要调整请联系管理员。</FieldDescription>
      </Field>
    </div>
  );
}
