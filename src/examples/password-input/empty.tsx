import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field';
import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from '@ui-sdk/react/password-input';
import { Eye, EyeOff } from 'kubai-icons-react/line';

export const meta = {
  order: 1,
  label: '空字段',
  note: '空密码框和文本输入同高同宽，眼睛按钮在框内的右侧，不占第二行列。',
};

// A field is as wide as a form column, not as wide as the page.
const column = { inlineSize: '100%', maxInlineSize: '20rem' };

const eye = (visible: boolean) =>
  visible ? <EyeOff trigger="auto" /> : <Eye trigger="auto" />;

export default function PasswordInputEmpty({
  showToggle = true, readOnly = false, disabled = false,
}: {
  showToggle?: boolean;
  readOnly?: boolean;
  disabled?: boolean;
}) {
  return (
    <div style={column}>
      <Field name="password" disabled={disabled}>
        <FieldLabel>密码</FieldLabel>
        <PasswordInput readOnly={readOnly}>
          <PasswordInputControl placeholder="至少 8 位，含数字" />
          {showToggle && (
            <PasswordInputToggle aria-label="显示密码">
              {(state) => eye(state.visible)}
            </PasswordInputToggle>
          )}
        </PasswordInput>
        <FieldDescription>不能用姓名或邮箱里的词。</FieldDescription>
      </Field>
    </div>
  );
}
