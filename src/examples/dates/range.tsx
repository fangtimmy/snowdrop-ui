import { useState } from 'react';
import {
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarMonthSelect,
  CalendarYearSelect,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
  DatePicker,
  DatePickerContent,
  DatePickerInput,
  DatePickerPreset,
  DatePickerTrigger,
} from '@ui-sdk/react/date-picker';
import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field';
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight } from 'kubai-icons-react/line';

export const meta = {
  order: 3,
  label: '范围',
  note: '打开日历可查看整个发布窗口，起止日期之间用色带连接。点击「今天」选中当天。',
};

export default function DatesRange() {
  const [field, setField] = useState<HTMLSpanElement | null>(null);

  return (
    <div className="stack">
      <div className="grid">
        <Field name="release">
          <FieldLabel>发布窗口</FieldLabel>
          <DatePicker
            mode="range"
            name="release"
            defaultValue={['2026-11-12', '2026-11-24']}
            locale="zh-CN"
            monthFormat="short"
            weekStartsOn={1}
            today="2026-11-18"
          >
            <span className="input-group" ref={setField}>
              <DatePickerInput className="input" aria-label="开始日期" />
              <span className="input-addon" aria-hidden="true">–</span>
              <DatePickerInput className="input" end aria-label="结束日期" />
              <DatePickerTrigger className="input-action" aria-label="打开日历">
                <CalendarDays trigger="auto" />
              </DatePickerTrigger>
            </span>
            <DatePickerContent anchor={field} side="bottom" sideOffset={8} align="center" aria-label="选择发布窗口">
              <div className="calendar-head">
                <CalendarPrevious aria-label="上个月"><ChevronLeft trigger="auto" /></CalendarPrevious>
                <div className="row">
                  <CalendarHeading />
                  <CalendarYearSelect aria-label="选择年份" />
                  <CalendarMonthSelect aria-label="选择月份" />
                  <ChevronDown trigger="auto" />
                </div>
                <CalendarNext aria-label="下个月"><ChevronRight trigger="auto" /></CalendarNext>
              </div>
              <CalendarGrid>
                <CalendarWeekdays>{(index) => <CalendarWeekday index={index} />}</CalendarWeekdays>
                <CalendarWeeks>
                  {({ date }) => <CalendarDay value={date}>{Number(date.slice(-2))}</CalendarDay>}
                </CalendarWeeks>
              </CalendarGrid>
              <div className="row">
                <DatePickerPreset value={['2026-11-18', '2026-11-18']}>今天</DatePickerPreset>
              </div>
            </DatePickerContent>
          </DatePicker>
          <FieldDescription>点第一下是开始，点第二下是结束；按 Esc 关掉面板时保留已经选好的窗口。</FieldDescription>
        </Field>
      </div>
    </div>
  );
}
