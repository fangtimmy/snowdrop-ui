import { createRoot } from 'react-dom/client';
import { Calendar, I18nProvider } from '@heroui/react';
import { getDayOfWeek, parseDate } from '@internationalized/date';

// Both fixtures pin the clock, because "today" has to be the same day on the two
// sides: react-aria reads the machine clock, and Snowdrop's `today` prop would
// pin one side only — two different days behind one probe. The pin is local
// 2026-11-23 so today lands in the same month as the selected 2026-11-12.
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

// Weekends are closed, which Snowdrop writes as `{ weekday: [0, 6] }` with 0 =
// Sunday. This build of @internationalized/date has no `dayOfWeek` getter, so the
// index comes from `getDayOfWeek` against a Sunday-first locale.
const closed = (date) => [0, 6].includes(getDayOfWeek(date, 'en-US'));

createRoot(document.querySelector('main')).render(
  <I18nProvider locale="zh-CN">
    <Calendar
      aria-label="发布面板日期"
      defaultValue={parseDate('2026-11-12')}
      firstDayOfWeek="mon"
      isDateUnavailable={closed}
    >
      <Calendar.Header>
        <Calendar.Heading />
        <Calendar.NavButton slot="previous" aria-label="上个月" />
        <Calendar.NavButton slot="next" aria-label="下个月" />
      </Calendar.Header>
      <Calendar.Grid>
        <Calendar.GridHeader>
          {(day) => <Calendar.HeaderCell>{day}</Calendar.HeaderCell>}
        </Calendar.GridHeader>
        <Calendar.GridBody>
          {(date) => <Calendar.Cell date={date} />}
        </Calendar.GridBody>
      </Calendar.Grid>
    </Calendar>
  </I18nProvider>
);
