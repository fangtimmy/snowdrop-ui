import { Field, FieldControl, FieldDescription, FieldLabel } from '@ui-sdk/react/field';

export const meta = {
  order: 1,
  label: '带说明的字段',
  note: '标签、控件和说明由 Field 绑成一个整体，屏幕阅读器把说明念在控件后面，而不是当成另一段话。',
};

// A field is as wide as a form column, not as wide as the page.
const column = { inlineSize: '100%', maxInlineSize: '20rem' };

export default function FieldDescribed({
  description = true, required = false, readOnly = false, disabled = false,
}: {
  description?: boolean;
  required?: boolean;
  readOnly?: boolean;
  disabled?: boolean;
}) {
  return (
    <div style={column}>
      <Field name="projectName" disabled={disabled}>
        <FieldLabel>项目名称{required && ' *'}</FieldLabel>
        <FieldControl required={required} readOnly={readOnly} defaultValue="设计系统" />
        {description && <FieldDescription>显示在侧栏和页面标题上。</FieldDescription>}
      </Field>
    </div>
  );
}
