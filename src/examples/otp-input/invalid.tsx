import { Field, FieldError, FieldLabel } from '@ui-sdk/react/field';
import { OTPInput, OTPInputGroup, OTPInputSlot } from '@ui-sdk/react/otp-input';

export const meta = {
  order: 3,
  label: '校验失败',
  note: '位数不够时整排格子一起变红，因为错误挂在 Field 上，而不是挂在某一格上。',
};

const digits = [0, 1, 2, 3, 4, 5];

export default function OTPInputInvalid() {
  return (
    <Field name="confirmedCode" invalid>
      <FieldLabel>验证码</FieldLabel>
      <OTPInput maxLength={6} defaultValue="248">
        <OTPInputGroup>
          {digits.map((index) => <OTPInputSlot key={index} index={index} />)}
        </OTPInputGroup>
      </OTPInput>
      <FieldError match>验证码不正确，请重新输入。</FieldError>
    </Field>
  );
}
