import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field';
import { Input, InputClear, InputGroup } from '@ui-sdk/react/input';
import { Search, X } from 'lucide-react';

export const meta = {
  order: 1,
  label: '文本与输入组',
  note: '标签在上、说明在下；输入组把图标和清除按钮放进同一个框；错误写在字段里并指向输入框。',
};

export default function FieldsText() {
  return (
    <div className="row">
      <label className="field">
        <span className="field-label">项目名称</span>
        <input className="input" name="projectName" defaultValue="设计系统" />
        <span className="field-hint">显示在侧栏和页面标题上。</span>
      </label>
      <Field>
        <FieldLabel>查找项目</FieldLabel>
        <InputGroup>
          <Search aria-hidden="true" />
          <Input placeholder="名称、标识或链接" />
          <InputClear aria-label="清除"><X aria-hidden="true" /></InputClear>
        </InputGroup>
        <FieldDescription>输入后可直接清除。</FieldDescription>
      </Field>
      <label className="field">
        <span className="field-row">
          <span className="field-label">通知邮箱</span>
          <span className="badge" data-variant="outline" data-tone="warning">未验证</span>
        </span>
        <input className="input" defaultValue="hello@" aria-invalid="true" aria-describedby="email-error" />
        <span className="field-error" id="email-error">请输入有效的邮箱地址。</span>
      </label>
    </div>
  );
}
