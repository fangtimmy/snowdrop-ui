import { Calendar } from '@ui-sdk/react/calendar';
import {
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
} from '@ui-sdk/react/date-picker';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const meta = {
  order: 1,
  label: '内联日历',
  note: '月网格跟着语言和周一开头走；11 月 10 日之前不可选，箭头换月，方向键在日期间移动。',
};

/** Day numbers instead of the grid's default labels: a month view is read by
 *  its numbers. The calendar sizes itself, so it is the example's whole body. */
function NumberedGrid() {
  return (
    <CalendarGrid>
      <CalendarWeekdays>{(index) => <CalendarWeekday index={index} />}</CalendarWeekdays>
      <CalendarWeeks>{({ date }) => <CalendarDay value={date}>{Number(date.slice(-2))}</CalendarDay>}</CalendarWeeks>
    </CalendarGrid>
  );
}

export default function DatesInline() {
  return (
    <Calendar defaultValue="2026-11-12" locale="zh-CN" weekStartsOn={1} min="2026-11-10" max="2027-01-31" showOutsideDays={false}>
      <div className="calendar-head">
        <CalendarPrevious aria-label="上个月"><ChevronLeft aria-hidden="true" /></CalendarPrevious>
        <CalendarHeading />
        <CalendarNext aria-label="下个月"><ChevronRight aria-hidden="true" /></CalendarNext>
      </div>
      <NumberedGrid />
    </Calendar>
  );
}
