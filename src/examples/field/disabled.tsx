import { Field, FieldControl, FieldDescription, FieldLabel } from '@ui-sdk/react/field';

export const meta = {
  order: 4,
  label: '禁用',
  note: '整条字段一起变淡：标签、控件和说明读作一个不可编辑的值，而不是三个各管各的东西。',
};

// A field is as wide as a form column, not as wide as the page.
const column = { inlineSize: '100%', maxInlineSize: '20rem' };

export default function FieldDisabled() {
  return (
    <div style={column}>
      <Field name="workspace" disabled>
        <FieldLabel>工作区标识</FieldLabel>
        <FieldControl defaultValue="sne-design" />
        <FieldDescription>工作区创建后不能修改，路径里一直用它。</FieldDescription>
      </Field>
    </div>
  );
}
