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
  DatePickerPreset,
  DatePickerTrigger,
} from '@ui-sdk/react/date-picker';
import { Field, FieldDescription, FieldLabel } from '@ui-sdk/react/field';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const meta = {
  order: 3,
  label: '范围',
  note: '起止同屏：两个月连在一张面板里，起点 11 月 12 日、终点 12 月 5 日；今天只是底部的预设。',
};

/** Day numbers instead of the grid's default labels. The second month is the
 *  same grid shifted one month on, so both panes share a column grid. */
function NumberedGrid({ offset }: { offset: number }) {
  return (
    <CalendarGrid offset={offset}>
      <CalendarWeekdays>{(index) => <CalendarWeekday index={index} />}</CalendarWeekdays>
      <CalendarWeeks>{({ date }) => <CalendarDay value={date}>{Number(date.slice(-2))}</CalendarDay>}</CalendarWeeks>
    </CalendarGrid>
  );
}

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
            defaultValue={['2026-11-12', '2026-12-05']}
            defaultOpen
            months={2}
            pageBy="page"
            locale="zh-CN"
            weekStartsOn={1}
            today="2026-11-12"
            showOutsideDays={false}
          >
            <span className="input-group" ref={setField}>
              <DatePickerInput className="input" aria-label="开始日期" />
              <DatePickerInput className="input" end aria-label="结束日期" />
              <DatePickerTrigger className="input-action" aria-label="打开日历" />
            </span>
            <DatePickerContent anchor={field} side="bottom" align="start" aria-label="选择发布窗口">
              <div className="calendar-head">
                <CalendarPrevious aria-label="上个月"><ChevronLeft aria-hidden="true" /></CalendarPrevious>
                <CalendarHeading />
                <CalendarNext aria-label="下个月"><ChevronRight aria-hidden="true" /></CalendarNext>
              </div>
              <NumberedGrid offset={0} />
              <NumberedGrid offset={1} />
              <div className="row">
                <DatePickerPreset value={['2026-11-12', '2026-11-12']}>今天</DatePickerPreset>
              </div>
            </DatePickerContent>
          </DatePicker>
          <FieldDescription>两个月一起翻页；点第一下是天，点第二下是结束日期。</FieldDescription>
        </Field>
      </div>
    </div>
  );
}
