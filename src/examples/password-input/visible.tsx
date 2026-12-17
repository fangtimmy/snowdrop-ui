import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field';
import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from '@ui-sdk/react/password-input';
import { Eye, EyeOff } from 'kubai-icons-react/line';

export const meta = {
  order: 2,
  label: '已显示密码',
  note: '显示状态由 aria-pressed 表达，眼睛按钮因此换成实心底；光标位置和密码管理器都不受影响。',
};

// A field is as wide as a form column, not as wide as the page.
const column = { inlineSize: '100%', maxInlineSize: '20rem' };

const eye = (visible: boolean) =>
  visible ? <EyeOff trigger="auto" /> : <Eye trigger="auto" />;

export default function PasswordInputVisible() {
  return (
    <div style={column}>
      <Field name="currentPassword">
        <FieldLabel>当前密码</FieldLabel>
        <PasswordInput defaultValue="snowdrop-2024" defaultVisible>
          <PasswordInputControl />
          <PasswordInputToggle aria-label="隐藏密码">
            {(state) => eye(state.visible)}
          </PasswordInputToggle>
        </PasswordInput>
        <FieldDescription>修改密码前需要先确认。</FieldDescription>
      </Field>
    </div>
  );
}
