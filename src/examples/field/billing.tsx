import {
  Field,
  FieldControl,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@ui-sdk/react/field';

export const meta = {
  order: 3,
  label: '字段组',
  note: 'FieldSet 把两条字段收成一组，图例就是组名；组内两条字段的间距只由 FieldGroup 决定。',
};

// A field is as wide as a form column, not as wide as the page.
const column = { inlineSize: '100%', maxInlineSize: '20rem' };

export default function FieldBilling() {
  return (
    <div style={column}>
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
  );
}
