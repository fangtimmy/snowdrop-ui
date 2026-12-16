import {
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@ui-sdk/react/field';
import { Demo, Snippet } from './parts';

/** The `field` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'field',
  group: '输入',
  order: 9,
  title: '字段',
  note: '手写的 .field 只管外观，Field 还会把标签、说明和错误真正绑到控件上，并让整条字段一起报错。',
};

// A field is as wide as a form column, not as wide as the page.
const narrow = { maxInlineSize: '20rem' };

export default function Demo_field() {
  return (
    <>
      <Demo label="带说明的字段">
        <div style={narrow}>
          <Field name="projectName">
            <FieldLabel>项目名称</FieldLabel>
            <FieldControl defaultValue="设计系统" />
            <FieldDescription>显示在侧栏和页面标题上。</FieldDescription>
          </Field>
        </div>
      </Demo>
      <Demo label="校验失败">
        <div style={narrow}>
          <Field name="email" invalid>
            <FieldLabel>通知邮箱</FieldLabel>
            <FieldControl type="email" defaultValue="hello@" />
            <FieldDescription>发布通知和每周摘要都发到这里。</FieldDescription>
            <FieldError match>请输入完整的邮箱地址，例如 lin@example.com。</FieldError>
          </Field>
        </div>
      </Demo>
      <Demo label="字段组">
        <div style={narrow}>
          <FieldSet>
            <FieldLegend>账单联系人</FieldLegend>
            <FieldDescription>发票通过邮件发送给这个人。</FieldDescription>
            <FieldGroup>
              <Field name="billingName">
                <FieldLabel>姓名</FieldLabel>
                <FieldControl defaultValue="林知" autoComplete="name" />
              </Field>
              <Field name="billingPhone">
                <FieldLabel>手机号</FieldLabel>
                <FieldControl type="tel" placeholder="138 0000 0000" />
                <FieldDescription>只在账单出问题时联系。</FieldDescription>
              </Field>
            </FieldGroup>
          </FieldSet>
        </div>
      </Demo>
      <Snippet code={`import { Field, FieldControl, FieldDescription, FieldLabel } from "@ui-sdk/react/field";

export const ProjectNameField = () => (
  <Field name="projectName">
    <FieldLabel>项目名称</FieldLabel>
    <FieldControl defaultValue="设计系统" />
    <FieldDescription>显示在侧栏和页面标题上。</FieldDescription>
  </Field>
);`} />

    </>
  );
}
