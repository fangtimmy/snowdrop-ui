import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field';
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from '@ui-sdk/react/number-input';
import { Minus, Plus } from 'lucide-react';

export const meta = {
  order: 1,
  label: '数量步进',
  note: '步进按钮和输入值在同一个 32px 壳里，到达上下限时那一侧的按钮自己变灰。',
};

// A field is as wide as a form column, not as wide as the page.
const column = { inlineSize: '100%', maxInlineSize: '18rem' };

export default function NumberInputQuantity() {
  return (
    <div style={column}>
      <Field name="quantity">
        <FieldLabel>数量</FieldLabel>
        <NumberInput defaultValue={3} min={1} max={99} step={1}>
          <NumberInputGroup>
            <NumberInputControl />
            <NumberInputDecrement aria-label="减少一件">
              <Minus aria-hidden="true" />
            </NumberInputDecrement>
            <NumberInputIncrement aria-label="增加一件">
              <Plus aria-hidden="true" />
            </NumberInputIncrement>
          </NumberInputGroup>
        </NumberInput>
        <FieldDescription>单笔订单最多 99 件。</FieldDescription>
      </Field>
    </div>
  );
}
