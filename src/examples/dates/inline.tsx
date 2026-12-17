import { Calendar } from '@ui-sdk/react/calendar';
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
} from '@ui-sdk/react/date-picker';
import { ChevronDown, ChevronLeft, ChevronRight } from 'kubai-icons-react/line';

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

export default function DatesInline({
  weekStartsOn = 1, showOutsideDays = false, fixedWeeks = false, disabled = false,
}: {
  weekStartsOn?: 1 | 0;
  showOutsideDays?: boolean;
  fixedWeeks?: boolean;
  disabled?: boolean;
}) {
  return (
    <div className="row">
      <Calendar defaultValue="2026-11-12" locale="zh-CN" monthFormat="short" weekStartsOn={weekStartsOn} min="2026-11-10" max="2027-01-31"
        showOutsideDays={showOutsideDays} fixedWeeks={fixedWeeks} disabled={disabled}>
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
        <NumberedGrid />
      </Calendar>
    </div>
  );
}
