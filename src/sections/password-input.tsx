import { Field, FieldDescription, FieldError, FieldLabel } from '@ui-sdk/react/field';
import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from '@ui-sdk/react/password-input';
import { Eye, EyeOff } from 'lucide-react';
import { Demo, Snippet } from './parts';

/** The `password-input` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'password-input',
  group: '输入',
  order: 20,
  title: '密码',
  note: '就是普通输入加一个眼睛按钮；显示与否由 SDK 的 aria-pressed 表达，光标位置和密码管理器都不受影响。',
};

// A field is as wide as a form column, not as wide as the page.
const narrow = { maxInlineSize: '20rem' };

const eye = (visible: boolean) =>
  visible ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />;

export default function Demo_password_input() {
  return (
    <>
      <Demo label="空字段">
        <div style={narrow}>
          <Field name="password">
            <FieldLabel>密码</FieldLabel>
            <PasswordInput>
              <PasswordInputControl placeholder="至少 8 位，含数字" />
              <PasswordInputToggle aria-label="显示密码">
                {(state) => eye(state.visible)}
              </PasswordInputToggle>
            </PasswordInput>
            <FieldDescription>不能用姓名或邮箱里的词。</FieldDescription>
          </Field>
        </div>
      </Demo>
      <Demo label="已显示密码">
        <div style={narrow}>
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
      </Demo>
      <Demo label="校验失败">
        <div style={narrow}>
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
      </Demo>
      <Snippet code={`import { Field, FieldDescription, FieldLabel } from "@ui-sdk/react/field";
import {
  PasswordInput, PasswordInputControl, PasswordInputToggle,
} from "@ui-sdk/react/password-input";

export const PasswordField = () => (
  <Field name="password">
    <FieldLabel>密码</FieldLabel>
    <PasswordInput>
      <PasswordInputControl placeholder="至少 8 位，含数字" />
      <PasswordInputToggle aria-label="显示密码">
        <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M1.5 8S4 4 8 4s6.5 4 6.5 4-2.5 4-6.5 4S1.5 8 1.5 8Z" fill="none" stroke="currentColor" />
      <circle cx="8" cy="8" r="2" fill="currentColor" />
        </svg>
      </PasswordInputToggle>
    </PasswordInput>
    <FieldDescription>不能用姓名或邮箱里的词。</FieldDescription>
  </Field>
);`} />

    </>
  );
}
