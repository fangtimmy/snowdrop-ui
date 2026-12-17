import { useId, useState } from 'react';
import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field';
import { Input, InputClear, InputGroup } from '@ui-sdk/react/input';
import { Search, X } from 'kubai-icons-react/line';

export const meta = {
  order: 1,
  label: '文本与输入组',
  note: '标签在上、说明在下；输入组把图标和清除按钮放进同一个框；错误写在字段里并指向输入框。',
};

export default function FieldsText({
  readOnly = false, disabled = false, clearable = true,
}: {
  readOnly?: boolean;
  disabled?: boolean;
  clearable?: boolean;
}) {
  const emailError = useId();
  const [invalid, setInvalid] = useState(true);

  return (
    <div className="grid">
      <label className="field">
        <span className="field-label">项目名称</span>
        <input className="input" readOnly={readOnly} disabled={disabled} name="projectName" defaultValue="设计系统" />
        <span className="field-hint">显示在侧栏和页面标题上。</span>
      </label>
      <Field disabled={disabled}>
        <FieldLabel>查找项目</FieldLabel>
        <InputGroup>
          <Search trigger="auto" />
          <Input readOnly={readOnly} placeholder="名称、标识或链接" />
          {clearable && !readOnly && <InputClear aria-label="清除"><X trigger="auto" /></InputClear>}
        </InputGroup>
        {clearable && !readOnly && <FieldDescription>输入后可直接清除。</FieldDescription>}
      </Field>
      <label className="field">
        <span className="field-label">通知邮箱</span>
        <input className="input" readOnly={readOnly} disabled={disabled} type="email" required defaultValue="hello@"
          aria-invalid={invalid} aria-describedby={invalid ? emailError : undefined}
          onInput={(event) => setInvalid(!event.currentTarget.validity.valid)} />
        {invalid && <span className="field-error" id={emailError}>请输入有效的邮箱地址。</span>}
      </label>
    </div>
  );
}
