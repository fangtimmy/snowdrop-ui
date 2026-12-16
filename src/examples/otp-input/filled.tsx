import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field';
import { OTPInput, OTPInputGroup, OTPInputSlot } from '@ui-sdk/react/otp-input';

export const meta = {
  order: 1,
  label: '6 位验证码，已填 4 位',
  note: '六个格子是同一个值，光标停在第五格；粘贴和自动填充会把剩下的位数一次填满。',
};

const digits = [0, 1, 2, 3, 4, 5];

export default function OTPInputFilled() {
  return (
    <Field name="code">
      <FieldLabel>验证码</FieldLabel>
      <OTPInput maxLength={6} defaultValue="2481">
        <OTPInputGroup>
          {digits.map((index) => <OTPInputSlot key={index} index={index} />)}
        </OTPInputGroup>
      </OTPInput>
      <FieldDescription>已发送到 138 0000 0000，10 分钟内有效。</FieldDescription>
    </Field>
  );
}
