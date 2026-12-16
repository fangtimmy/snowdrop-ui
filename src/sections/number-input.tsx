import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field';
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputScrubArea,
} from '@ui-sdk/react/number-input';
import { Minus, Plus } from 'lucide-react';
import { Demo, Snippet } from './parts';

/** The `number-input` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'number-input',
  group: '输入',
  order: 19,
  title: '数字输入',
  note: '步进按钮和拖拽区都长在字段里；和文本输入的区别是它只收数字、按步长走，并显示格式化后的值。',
};

// A field is as wide as a form column, not as wide as the page.
const narrow = { maxInlineSize: '18rem' };

export default function Demo_number_input() {
  return (
    <>
      <Demo label="数量步进">
        <div style={narrow}>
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
      </Demo>
      <Demo label="拖拽调整">
        <div style={narrow}>
          <Field name="rowHeight">
            <NumberInput defaultValue={24} min={16} max={48}>
              <NumberInputScrubArea pixelsPerStep={2}>
                <FieldLabel>行高（拖拽调整）</FieldLabel>
              </NumberInputScrubArea>
              <NumberInputGroup>
                <NumberInputControl />
                <NumberInputDecrement aria-label="调矮一像素">
                  <Minus aria-hidden="true" />
                </NumberInputDecrement>
                <NumberInputIncrement aria-label="调高一像素">
                  <Plus aria-hidden="true" />
                </NumberInputIncrement>
              </NumberInputGroup>
            </NumberInput>
            <FieldDescription>在 16 到 48 之间，按住标签左右拖动。</FieldDescription>
          </Field>
        </div>
      </Demo>
      <Demo label="禁用">
        <div style={narrow}>
          <Field name="seatLimit" disabled>
            <FieldLabel>库存上限</FieldLabel>
            <NumberInput defaultValue={60} min={1} max={120}>
              <NumberInputGroup>
                <NumberInputControl />
                <NumberInputDecrement aria-label="减少上限">
                  <Minus aria-hidden="true" />
                </NumberInputDecrement>
                <NumberInputIncrement aria-label="提高上限">
                  <Plus aria-hidden="true" />
                </NumberInputIncrement>
              </NumberInputGroup>
            </NumberInput>
            <FieldDescription>由套餐决定，需要调整请联系管理员。</FieldDescription>
          </Field>
        </div>
      </Demo>
      <Snippet code={`import {
  NumberInput, NumberInputControl, NumberInputDecrement,
  NumberInputGroup, NumberInputIncrement,
} from "@ui-sdk/react/number-input";

export const QuantityField = () => (
  <NumberInput defaultValue={3} min={1} max={99} aria-label="数量">
    <NumberInputGroup>
      <NumberInputControl />
      <NumberInputDecrement aria-label="减少一件">−</NumberInputDecrement>
      <NumberInputIncrement aria-label="增加一件">+</NumberInputIncrement>
    </NumberInputGroup>
  </NumberInput>
);`} />
    </>
  );
}
