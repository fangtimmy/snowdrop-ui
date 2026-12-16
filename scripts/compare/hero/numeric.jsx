import { createRoot } from 'react-dom/client';
import { Description, FieldError, Label, NumberField } from '@heroui/react';

// Mirror of `numeric.jsx`: same copy, same values, same six states. HeroUI's
// stepper splits the shell — decrement at the inline start, increment at the
// inline end — so the markup order is the reference's, not ours.
const column = { width: '100%', maxWidth: '18rem' };
const stack = { display: 'grid', gap: '20px', maxWidth: '300px', margin: '0 auto' };

createRoot(document.querySelector('main')).render(<div style={stack}>
  <section id="quantity">
    <NumberField defaultValue={3} minValue={1} maxValue={99} step={1} fullWidth style={column}>
      <Label>数量</Label>
      <NumberField.Group>
        <NumberField.DecrementButton />
        <NumberField.Input />
        <NumberField.IncrementButton />
      </NumberField.Group>
      <Description>单笔订单最多 99 件。</Description>
    </NumberField>
  </section>
  <section id="floor">
    <NumberField defaultValue={1} minValue={1} maxValue={120} fullWidth style={column}>
      <Label>最低库存</Label>
      <NumberField.Group>
        <NumberField.DecrementButton />
        <NumberField.Input />
        <NumberField.IncrementButton />
      </NumberField.Group>
    </NumberField>
  </section>
  <section id="hold">
    <NumberField defaultValue={120} minValue={1} maxValue={120} fullWidth style={column}>
      <Label>库存上限</Label>
      <NumberField.Group>
        <NumberField.DecrementButton />
        <NumberField.Input />
        <NumberField.IncrementButton />
      </NumberField.Group>
    </NumberField>
  </section>
  <section id="narrow">
    <div style={{ width: '190px' }}>
      <NumberField defaultValue={1234567} minValue={0} fullWidth>
        <Label>合同金额（元）</Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input />
          <NumberField.IncrementButton />
        </NumberField.Group>
      </NumberField>
    </div>
  </section>
  <section id="invalid">
    <NumberField defaultValue={0} minValue={0} maxValue={500} isInvalid fullWidth style={column}>
      <Label>席位数量</Label>
      <NumberField.Group>
        <NumberField.DecrementButton />
        <NumberField.Input />
        <NumberField.IncrementButton />
      </NumberField.Group>
      <FieldError>至少 1 个席位。</FieldError>
    </NumberField>
  </section>
  <section id="off">
    <NumberField defaultValue={60} minValue={1} maxValue={120} isDisabled fullWidth style={column}>
      <Label>席位上限</Label>
      <NumberField.Group>
        <NumberField.DecrementButton />
        <NumberField.Input />
        <NumberField.IncrementButton />
      </NumberField.Group>
      <Description>由套餐决定，需要调整请联系管理员。</Description>
    </NumberField>
  </section>
</div>);
