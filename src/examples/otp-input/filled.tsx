import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field';
import { OTPInput, OTPInputGroup, OTPInputSlot } from '@ui-sdk/react/otp-input';

export const meta = {
  order: 1,
  label: '验证码',
  note: '每个格子对应同一个输入值中的一位，粘贴或自动填充时可一次填入。',
};

const digits = [0, 1, 2, 3, 4, 5];

export default function OTPInputFilled({
  maxLength = 6, readOnly = false, disabled = false,
}: {
  maxLength?: 6 | 4 | 5;
  readOnly?: boolean;
  disabled?: boolean;
}) {
  return (
    <Field name="code" disabled={disabled}>
      <FieldLabel>验证码</FieldLabel>
      <OTPInput key={maxLength} maxLength={maxLength} readOnly={readOnly} defaultValue="2481">
        <OTPInputGroup>
          {digits.slice(0, maxLength).map((index) => <OTPInputSlot key={index} index={index} />)}
        </OTPInputGroup>
      </OTPInput>
      <FieldDescription>已发送到 138 0000 0000，10 分钟内有效。</FieldDescription>
    </Field>
  );
}
