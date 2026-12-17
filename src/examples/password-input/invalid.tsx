import { Field, FieldDescription, FieldError, FieldLabel } from '@ui-sdk/react/field';
import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from '@ui-sdk/react/password-input';
import { Eye, EyeOff } from 'kubai-icons-react/line';

export const meta = {
  order: 3,
  label: '校验失败',
  note: '校验失败时边框、标签和说明一起变红，规则由 FieldDescription 先讲，错误文案由 FieldError 后说。',
};

// A field is as wide as a form column, not as wide as the page.
const column = { inlineSize: '100%', maxInlineSize: '20rem' };

const eye = (visible: boolean) =>
  visible ? <EyeOff trigger="auto" /> : <Eye trigger="auto" />;

export default function PasswordInputInvalid() {
  return (
    <div style={column}>
      <Field name="newPassword" invalid>
        <FieldLabel>新密码</FieldLabel>
        <PasswordInput defaultValue="12345678">
          <PasswordInputControl />
          <PasswordInputToggle aria-label="显示密码">
            {(state) => eye(state.visible)}
          </PasswordInputToggle>
        </PasswordInput>
        <FieldDescription>至少 8 位，且不能只有数字。</FieldDescription>
        <FieldError match>密码强度不足，请加入字母。</FieldError>
      </Field>
    </div>
  );
}
