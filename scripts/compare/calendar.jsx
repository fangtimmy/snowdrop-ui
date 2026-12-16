import { createRoot } from 'react-dom/client';
import {
  Calendar,
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
} from '@ui-sdk/react/calendar';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Mirror of `hero/calendar.jsx`: the same month, the same selected 2026-11-12,
// the same pinned "today", and the same closed weekends. The clock pin is the
// same shim on both sides, so neither fixture compares a different day.
const RealDate = Date;
const pinned = new RealDate(2026, 10, 23, 10, 0, 0);
class PinnedDate extends RealDate {
  constructor(...args) {
    if (args.length === 0) super(pinned.getTime());
    else super(...args);
  }
  static now() { return pinned.getTime(); }
}
globalThis.Date = PinnedDate;

// Day numbers, exactly as `src/examples/dates/inline.tsx` writes them: the SDK's
// default label is the locale's full day ("12日" in zh-CN), which does not fit a
// 34 square, and the reference renders a bare number.
createRoot(document.querySelector('main')).render(
  <Calendar
    aria-label="发布面板日期"
    defaultValue="2026-11-12"
    locale="zh-CN"
    weekStartsOn={1}
    unavailable={{ weekday: [0, 6] }}
  >
    <div className="calendar-head">
      <CalendarPrevious aria-label="上个月"><ChevronLeft aria-hidden="true" /></CalendarPrevious>
      <CalendarHeading />
      <CalendarNext aria-label="下个月"><ChevronRight aria-hidden="true" /></CalendarNext>
    </div>
    <CalendarGrid>
      <CalendarWeekdays>{(index) => <CalendarWeekday index={index} />}</CalendarWeekdays>
      <CalendarWeeks>{({ date }) => <CalendarDay value={date}>{Number(date.slice(-2))}</CalendarDay>}</CalendarWeeks>
    </CalendarGrid>
  </Calendar>
);
