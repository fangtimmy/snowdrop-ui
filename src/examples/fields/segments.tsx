import { DateInput } from '@ui-sdk/react/date-input';
import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field';
import { TimeInput } from '@ui-sdk/react/time-input';

export const meta = {
  order: 3,
  label: 'SDK 分段日期和时间',
  note: '年月日和时分各是一段，方向键上下加减，早于下限的时间当场标错。',
};

export default function FieldsSegments() {
  return (
    <div className="grid">
      <Field>
        <FieldLabel>计划日期</FieldLabel>
        <DateInput locale="zh-CN" defaultValue="2026-11-21" />
      </Field>
      <Field>
        <FieldLabel>开始时间</FieldLabel>
        <TimeInput locale="zh-CN" defaultValue="09:30" />
      </Field>
      <Field>
        <FieldLabel>最早可预约时间</FieldLabel>
        <TimeInput locale="zh-CN" defaultValue="08:00" min="09:00" />
        <FieldDescription>早于 09:00 时提示错误。</FieldDescription>
      </Field>
    </div>
  );
}
