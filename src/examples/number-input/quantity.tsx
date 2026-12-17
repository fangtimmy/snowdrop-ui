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
  order: 1,
  label: '数量步进',
  note: '步进按钮和输入值共用同一个输入外框，到达上下限时那一侧的按钮自己变灰。',
};

// A field is as wide as a form column, not as wide as the page.
const column = { inlineSize: '100%', maxInlineSize: '18rem' };

export default function NumberInputQuantity({
  step = 1, wheel = false, readOnly = false, disabled = false,
}: {
  step?: 1 | 5 | 10;
  wheel?: boolean;
  readOnly?: boolean;
  disabled?: boolean;
}) {
  return (
    <div style={column}>
      <Field name="quantity" disabled={disabled}>
        <FieldLabel>数量</FieldLabel>
        <NumberInput defaultValue={3} min={1} max={99} step={step} wheel={wheel} readOnly={readOnly}>
          <NumberInputGroup data-variant="split">
            <NumberInputDecrement aria-label="减少数量">
              <Minus trigger="auto" />
            </NumberInputDecrement>
            <NumberInputControl />
            <NumberInputIncrement aria-label="增加数量">
              <Plus trigger="auto" />
            </NumberInputIncrement>
          </NumberInputGroup>
        </NumberInput>
        <FieldDescription>单笔订单最多 99 件。</FieldDescription>
      </Field>
    </div>
  );
}
