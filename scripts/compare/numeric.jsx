import { createRoot } from 'react-dom/client';
import { Minus, Plus } from 'lucide-react';
import { Field, FieldDescription, FieldError, FieldLabel } from '@ui-sdk/react/field';
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from '@ui-sdk/react/number-input';

// Mirror of `hero/numeric.jsx`: same copy, same values, same six states — a
// normal quantity, the floor and the ceiling where one stepper goes inert, a
// long value in a narrow column, the error line, and a disabled field.
//
// A field is as wide as a form column, not as wide as the page; the narrow one
// is narrower still, because a seven-digit number has to stay readable there.
const column = { inlineSize: '100%', maxInlineSize: '18rem' };
const stack = { display: 'grid', gap: '20px', maxInlineSize: '300px', margin: '0 auto' };

function Steppers({ down, up }) {
  return <>
    <NumberInputDecrement aria-label={down}><Minus aria-hidden="true" /></NumberInputDecrement>
    <NumberInputIncrement aria-label={up}><Plus aria-hidden="true" /></NumberInputIncrement>
  </>;
}

createRoot(document.querySelector('main')).render(<div style={stack}>
  <section id="quantity">
    <Field name="quantity" style={column}>
      <FieldLabel>数量</FieldLabel>
      <NumberInput defaultValue={3} min={1} max={99} step={1}>
        <NumberInputGroup>
          <NumberInputControl />
          <Steppers down="减少一件" up="增加一件" />
        </NumberInputGroup>
      </NumberInput>
      <FieldDescription>单笔订单最多 99 件。</FieldDescription>
    </Field>
  </section>
  <section id="floor">
    <Field name="floor" style={column}>
      <FieldLabel>最低库存</FieldLabel>
      <NumberInput defaultValue={1} min={1} max={120}>
        <NumberInputGroup>
          <NumberInputControl />
          <Steppers down="降低最低库存" up="提高最低库存" />
        </NumberInputGroup>
      </NumberInput>
    </Field>
  </section>
  <section id="hold">
    <Field name="hold" style={column}>
      <FieldLabel>库存上限</FieldLabel>
      <NumberInput defaultValue={120} min={1} max={120}>
        <NumberInputGroup>
          <NumberInputControl />
          <Steppers down="降低库存上限" up="提高库存上限" />
        </NumberInputGroup>
      </NumberInput>
    </Field>
  </section>
  <section id="narrow">
    <div style={{ inlineSize: '190px' }}>
      <Field name="amount">
        <FieldLabel>合同金额（元）</FieldLabel>
        <NumberInput defaultValue={1234567} min={0}>
          <NumberInputGroup>
            <NumberInputControl />
            <Steppers down="减少金额" up="增加金额" />
          </NumberInputGroup>
        </NumberInput>
      </Field>
    </div>
  </section>
  <section id="invalid">
    <Field name="invalidSeats" invalid style={column}>
      <FieldLabel>席位数量</FieldLabel>
      <NumberInput defaultValue={0} min={0} max={500}>
        <NumberInputGroup>
          <NumberInputControl />
          <Steppers down="减少席位" up="增加席位" />
        </NumberInputGroup>
      </NumberInput>
      <FieldError match>至少 1 个席位。</FieldError>
    </Field>
  </section>
  <section id="off">
    <Field name="offSeats" disabled style={column}>
      <FieldLabel>席位上限</FieldLabel>
      <NumberInput defaultValue={60} min={1} max={120} disabled>
        <NumberInputGroup>
          <NumberInputControl />
          <Steppers down="减少上限" up="提高上限" />
        </NumberInputGroup>
      </NumberInput>
      <FieldDescription>由套餐决定，需要调整请联系管理员。</FieldDescription>
    </Field>
  </section>
</div>);
