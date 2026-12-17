import { useState } from 'react';
import {
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@ui-sdk/react/field';

export const meta = {
  order: 2,
  label: '校验失败',
  note: '错误挂在 Field 上，控件边框、标签和说明一起变红；输入合法后 FieldError 自己消失。',
};

// A field is as wide as a form column, not as wide as the page.
const column = { inlineSize: '100%', maxInlineSize: '20rem' };

export default function FieldInvalid() {
  const [invalid, setInvalid] = useState(true);

  return (
    <div style={column}>
      <Field name="email" invalid={invalid}>
        <FieldLabel>通知邮箱</FieldLabel>
        <FieldControl
          type="email" required defaultValue="hello@"
          onInput={(event) => setInvalid(!event.currentTarget.validity.valid)}
        />
        <FieldDescription>发布通知和每周摘要都发到这里。</FieldDescription>
        <FieldError>请输入完整的邮箱地址，例如 lin@example.com。</FieldError>
      </Field>
    </div>
  );
}
