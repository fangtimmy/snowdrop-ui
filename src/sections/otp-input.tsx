import { Field, FieldDescription, FieldError, FieldLabel } from '@ui-sdk/react/field';
import {
  OTPInput,
  OTPInputGroup,
  OTPInputSeparator,
  OTPInputSlot,
} from '@ui-sdk/react/otp-input';
import { Demo, Snippet } from './parts';

/** The `otp-input` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'otp-input',
  group: '输入',
  order: 21,
  title: '验证码',
  note: '每个字符一个格子，粘贴和自动填充一次填满；和密码框的区别是它只收固定长度的短码。',
};

const digits = [0, 1, 2, 3, 4, 5];

export default function Demo_otp_input() {
  return (
    <>
      <Demo label="6 位验证码，已填 4 位">
        <Field name="code">
          <FieldLabel>验证码</FieldLabel>
          <OTPInput maxLength={6} defaultValue="2481">
            <OTPInputGroup>
              {digits.map((index) => <OTPInputSlot key={index} index={index} />)}
            </OTPInputGroup>
          </OTPInput>
          <FieldDescription>已发送到 138 0000 0000，10 分钟内有效。</FieldDescription>
        </Field>
      </Demo>
      <Demo label="4 位取货码，中间断开">
        <Field name="pickupCode">
          <FieldLabel>取货码</FieldLabel>
          <OTPInput maxLength={4} defaultValue="3941">
            <OTPInputGroup>
              <OTPInputSlot index={0} />
              <OTPInputSlot index={1} />
            </OTPInputGroup>
            <OTPInputSeparator />
            <OTPInputGroup>
              <OTPInputSlot index={2} />
              <OTPInputSlot index={3} />
            </OTPInputGroup>
          </OTPInput>
          <FieldDescription>中间那一段只是读起来顺手，值仍是 3941。</FieldDescription>
        </Field>
      </Demo>
      <Demo label="校验失败">
        <Field name="confirmedCode" invalid>
          <FieldLabel>验证码</FieldLabel>
          <OTPInput maxLength={6} defaultValue="248">
            <OTPInputGroup>
              {digits.map((index) => <OTPInputSlot key={index} index={index} />)}
            </OTPInputGroup>
          </OTPInput>
          <FieldError match>验证码不正确，请重新输入。</FieldError>
        </Field>
      </Demo>
      <Snippet code={`import { Field, FieldLabel } from "@ui-sdk/react/field";
import { OTPInput, OTPInputGroup, OTPInputSlot } from "@ui-sdk/react/otp-input";

export const CodeField = () => (
  <Field name="code">
    <FieldLabel>验证码</FieldLabel>
    <OTPInput maxLength={6}>
      <OTPInputGroup>
        {[0, 1, 2, 3, 4, 5].map((index) => <OTPInputSlot key={index} index={index} />)}
      </OTPInputGroup>
    </OTPInput>
  </Field>
);`} />

    </>
  );
}
