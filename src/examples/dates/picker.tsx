import { useState } from 'react';
import {
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
  DatePicker,
  DatePickerContent,
  DatePickerInput,
  DatePickerTrigger,
} from '@ui-sdk/react/date-picker';
import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field';
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';

export const meta = {
  order: 2,
  label: '日期选择',
  note: '输入框可以直接打字，右侧按钮开日历；两者写同一个值，范围外不可选。',
};

function NumberedGrid() {
  return (
    <CalendarGrid>
      <CalendarWeekdays>{(index) => <CalendarWeekday index={index} />}</CalendarWeekdays>
      <CalendarWeeks>{({ date }) => <CalendarDay value={date}>{Number(date.slice(-2))}</CalendarDay>}</CalendarWeeks>
    </CalendarGrid>
  );
}

export default function DatesPicker() {
  const [due, setDue] = useState('2026-11-21');

  return (
    <div className="stack">
      <div className="grid">
        <Field name="due">
          <FieldLabel>截止日期</FieldLabel>
          <DatePicker
            name="due"
            value={due}
            onValueChange={(next) => setDue(typeof next === 'string' ? next : '')}
            locale="zh-CN"
            weekStartsOn={1}
            min="2026-11-12"
            max="2027-02-28"
            showOutsideDays={false}
          >
            <span className="input-group">
              <CalendarDays aria-hidden="true" />
              <DatePickerInput className="input" />
              <DatePickerTrigger className="input-action" aria-label="打开日历" />
            </span>
            <DatePickerContent side="bottom" align="start" aria-label="选择日期">
              <div className="calendar-head">
                <CalendarPrevious aria-label="上个月"><ChevronLeft aria-hidden="true" /></CalendarPrevious>
                <CalendarHeading />
                <CalendarNext aria-label="下个月"><ChevronRight aria-hidden="true" /></CalendarNext>
              </div>
              <NumberedGrid />
            </DatePickerContent>
          </DatePicker>
          <FieldDescription>可直接输入，也可以从日历选择；今天之前的日期不可选。</FieldDescription>
        </Field>
      </div>
      <output className="field-hint">当前：{due || '未选择'}</output>
    </div>
  );
}
