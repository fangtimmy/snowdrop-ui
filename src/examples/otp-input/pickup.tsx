import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field';
import {
  OTPInput,
  OTPInputGroup,
  OTPInputSeparator,
  OTPInputSlot,
} from '@ui-sdk/react/otp-input';

export const meta = {
  order: 2,
  label: '4 位取货码，中间断开',
  note: '分隔符只是排版：两段读起来顺手，值仍然是 3941，删格子和粘贴都按四位算。',
};

export default function OTPInputPickup() {
  return (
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
  );
}
