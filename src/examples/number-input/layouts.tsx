import { Field, FieldLabel } from '@ui-sdk/react/field';
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from '@ui-sdk/react/number-input';
import { ChevronDown, ChevronUp, Minus, Plus } from 'kubai-icons-react/line';

export const meta = {
  order: 4,
  label: '步进布局',
  note: '金额用右侧上下箭头，少量计数用紧凑的圆形按钮，宽度用两侧分隔的加减按钮。',
};

export default function NumberInputLayouts() {
  return (
    <div className="stack" style={{ maxInlineSize: '18rem' }}>
      <Field>
        <FieldLabel>每月预算</FieldLabel>
        <NumberInput defaultValue={99} min={0} locale="en-IE" format={{ style: 'currency', currency: 'EUR' }}>
          <NumberInputGroup data-variant="chevrons">
            <NumberInputControl />
            <NumberInputIncrement aria-label="增加预算"><ChevronUp trigger="auto" /></NumberInputIncrement>
            <NumberInputDecrement aria-label="减少预算"><ChevronDown trigger="auto" /></NumberInputDecrement>
          </NumberInputGroup>
        </NumberInput>
      </Field>
      <Field>
        <FieldLabel>席位</FieldLabel>
        <NumberInput defaultValue={1} min={0} max={99}>
          <NumberInputGroup data-variant="counter">
            <NumberInputDecrement aria-label="减少席位"><Minus trigger="auto" /></NumberInputDecrement>
            <NumberInputControl />
            <NumberInputIncrement aria-label="增加席位"><Plus trigger="auto" /></NumberInputIncrement>
          </NumberInputGroup>
        </NumberInput>
      </Field>
      <Field>
        <FieldLabel>画布宽度</FieldLabel>
        <NumberInput defaultValue={1024} min={1} locale="en-US" format={{ useGrouping: true }}>
          <NumberInputGroup data-variant="split">
            <NumberInputDecrement aria-label="减小宽度"><Minus trigger="auto" /></NumberInputDecrement>
            <NumberInputControl />
            <NumberInputIncrement aria-label="增加宽度"><Plus trigger="auto" /></NumberInputIncrement>
          </NumberInputGroup>
        </NumberInput>
      </Field>
    </div>
  );
}
