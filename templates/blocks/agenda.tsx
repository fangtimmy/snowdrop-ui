import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Button } from '@ui-sdk/react/button';
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Agenda: one week or one day of a team's calendar, placed by time.
 *
 * Copy this file. It needs `styles/compositions/agenda.css` and nothing else
 * from the handbook.
 *
 * An agenda is not a new primitive. It is a grid: a time gutter, one column per
 * day, and an all-day band above the hours. Events are absolutely positioned
 * inside their column from two numbers the data already has — the start and the
 * duration — and two events that overlap split their column between them
 * (`--agenda-lane` / `--agenda-lanes`). Nothing here drags; the grip and the
 * grab cursor are the affordance, and moving an event stays the app's job.
 *
 * The visible hours are the working day (08:00–18:00), not a scroll through 24:
 * a page answers "what is today", and midnight-to-midnight answers it twice.
 */

export type AgendaView = 'week' | 'day';

export type AgendaEvent = {
  id: string;
  title: string;
  /** `YYYY-MM-DD`. An event without a start is all-day and sits in the band. */
  date: string;
  /** `HH:MM`, 24-hour. Both bounds are required for a timed event. */
  start?: string;
  end?: string;
  /** Where it happens: 3 号会议室, 线上. */
  venue?: string;
  /** Who called it. Shown on the second line when the slot is tall enough. */
  owner?: string;
  /** The invite was turned down: the event stays on the grid, struck through. */
  declined?: boolean;
};

/** The hours the grid shows, as minutes from midnight. */
const DAY_START = 8 * 60;
const DAY_END = 18 * 60;
const SLOTS = (DAY_END - DAY_START) / 60;

const WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'] as const;

const pad = (value: number) => String(value).padStart(2, '0');

const dayKey = (date: Date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

function parseDay(key: string) {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year!, month! - 1, day!);
}

function addDays(date: Date, count: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + count);
  return next;
}

function toMinutes(time: string) {
  const [hour, minute] = time.split(':').map(Number);
  return hour! * 60 + minute!;
}

const clock = (minutes: number) => `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;

/** The week around a date starts on Monday; a day view is just that one day. */
function windowOf(view: AgendaView, date: Date) {
  if (view === 'day') return [date];
  const monday = addDays(date, -((date.getDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, index) => addDays(monday, index));
}

function rangeLabel(days: Date[]) {
  const first = days[0]!;
  const last = days[days.length - 1]!;
  const year = first.getFullYear();
  if (days.length === 1) return `${year} 年 ${first.getMonth() + 1} 月 ${first.getDate()} 日 · ${WEEKDAYS[first.getDay()]}`;
  if (first.getMonth() === last.getMonth()) {
    return `${year} 年 ${first.getMonth() + 1} 月 ${first.getDate()}–${last.getDate()} 日`;
  }
  return `${year} 年 ${first.getMonth() + 1} 月 ${first.getDate()} 日 – ${last.getMonth() + 1} 月 ${last.getDate()} 日`;
}

type Placed = { event: AgendaEvent; lane: number; lanes: number };

/**
 * Splits one day's timed events into side-by-side lanes.
 *
 * A cluster is a run of events that touch each other; every event takes the
 * first lane whose last event has already ended, and the whole cluster shares
 * the widest lane count. Two events at the same time therefore read as two
 * half-width blocks instead of one hiding the other.
 */
function placeDay(events: AgendaEvent[]): Placed[] {
  const sorted = events
    .filter((event) => event.start !== undefined && event.end !== undefined)
    .sort((a, b) => toMinutes(a.start!) - toMinutes(b.start!) || toMinutes(b.end!) - toMinutes(a.end!));

  const placed: Placed[] = [];
  let cluster: Placed[] = [];
  let clusterEnd = -1;

  const close = () => {
    const lanes = Math.max(1, ...cluster.map((item) => item.lane + 1));
    for (const item of cluster) item.lanes = lanes;
    cluster = [];
    clusterEnd = -1;
  };

  for (const event of sorted) {
    const start = toMinutes(event.start!);
    const end = toMinutes(event.end!);
    if (start >= clusterEnd) close();
    let lane = 0;
    while (cluster.some((item) => item.lane === lane && toMinutes(item.event.end!) > start)) lane += 1;
    const item = { event, lane, lanes: 1 };
    cluster.push(item);
    placed.push(item);
    clusterEnd = Math.max(clusterEnd, end);
  }

  close();
  return placed;
}

/** 2026-11-12 as the handbook's team sees it: a Thursday, mostly booked. */
export const week: AgendaEvent[] = [
  { id: 'mon-standup', title: '站会', date: '2026-11-09', start: '09:30', end: '10:00', owner: '林知', venue: '线上' },
  { id: 'mon-review', title: '手册改版评审', date: '2026-11-09', start: '14:00', end: '15:00', owner: '陈默', venue: '3 号会议室' },
  {
    id: 'tue-weekly',
    title: '设计系统周会（含 2.4.0 灰度复盘）',
    date: '2026-11-10',
    start: '09:30',
    end: '11:00',
    owner: '林知',
    venue: '大会议室',
  },
  { id: 'tue-one-on-one', title: '1:1 周野', date: '2026-11-10', start: '15:00', end: '17:00', owner: '林知', venue: '线上', declined: true },
  { id: 'wed-rollout', title: '灰度检查', date: '2026-11-11', start: '11:00', end: '12:30', owner: '陈默', venue: '发布面板' },
  { id: 'thu-standup', title: '站会', date: '2026-11-12', start: '09:00', end: '09:30', owner: '林知', venue: '线上' },
  { id: 'thu-release', title: '发布评审', date: '2026-11-12', start: '10:30', end: '12:00', owner: '陈默', venue: '3 号会议室' },
  { id: 'thu-billing', title: '计费后台对账', date: '2026-11-12', start: '13:00', end: '14:00', owner: '周野', venue: '线上' },
  { id: 'thu-mobile', title: '移动端工作台走查', date: '2026-11-12', start: '15:00', end: '16:00', owner: '吴桐', venue: '线上', declined: true },
  { id: 'fri-plan', title: '手册改版排期', date: '2026-11-13', start: '09:30', end: '10:30', owner: '周野', venue: '2 号会议室' },
  { id: 'fri-window', title: '发布窗口 2.4.0', date: '2026-11-13', start: '14:00', end: '16:00', owner: '林知', venue: '3 号会议室' },
  { id: 'freeze', title: '发布冻结', date: '2026-11-12' },
  { id: 'chen-off', title: '陈默 休假', date: '2026-11-13' },
];

/** The same Thursday on its own, where the columns are wide enough for a venue. */
export const focus: AgendaEvent[] = [
  { id: 'focus-standup', title: '站会', date: '2026-11-12', start: '09:00', end: '09:30', owner: '林知', venue: '线上' },
  {
    id: 'focus-review',
    title: '发布窗口前的灰度比例复核（含回滚预案）',
    date: '2026-11-12',
    start: '10:00',
    end: '11:30',
    owner: '陈默',
    venue: '3 号会议室',
  },
  { id: 'focus-billing', title: '计费后台对账', date: '2026-11-12', start: '10:30', end: '11:30', owner: '周野', venue: '线上' },
  { id: 'focus-one-on-one', title: '1:1 周野', date: '2026-11-12', start: '13:00', end: '14:00', owner: '林知', venue: '线上' },
  { id: 'focus-mobile', title: '移动端工作台走查', date: '2026-11-12', start: '15:00', end: '16:00', owner: '吴桐', venue: '线上', declined: true },
  { id: 'focus-plan', title: '手册改版排期', date: '2026-11-12', start: '16:30', end: '18:00', owner: '周野', venue: '2 号会议室' },
  { id: 'focus-freeze', title: '发布冻结', date: '2026-11-12' },
];

export interface AgendaProps {
  /** Which window opens first; the 日 / 周 control switches it from there. */
  view?: AgendaView;
  /** The day the window is built around, `YYYY-MM-DD`. */
  date?: string;
  /** When "now" is, `YYYY-MM-DDTHH:MM`: the current-time line and 今天 read it,
      so an app passes its clock here. The default is the handbook's. */
  now?: string;
  events?: AgendaEvent[];
  /** Height of the frame. The hour rows divide whatever the header leaves. */
  blockSize?: number;
  /** Pressing an event: the block places them and leaves what opens to the app. */
  onOpenEvent?: (event: AgendaEvent) => void;
}

export default function Agenda({
  view: initialView = 'week',
  date = '2026-11-12',
  now = '2026-11-12T10:24',
  events = week,
  blockSize,
  onOpenEvent,
}: AgendaProps) {
  const [view, setView] = useState<AgendaView>(initialView);
  const [anchorKey, setAnchorKey] = useState(date);
  const side = useRef<HTMLDivElement>(null);

  const anchor = parseDay(anchorKey);
  const days = windowOf(view, anchor);
  const keys = days.map(dayKey);

  const nowDate = now.slice(0, 10);
  const nowMinutes = toMinutes(now.slice(11, 16));
  const nowVisible = nowMinutes >= DAY_START && nowMinutes <= DAY_END && keys.includes(nowDate);

  /* A narrow frame shows three of the seven days, and the week opens on
     today: Monday-first is the order of the data, not of the reader. Only
     scrolls when the columns actually overflow. */
  useEffect(() => {
    const box = side.current;
    const today = box?.querySelector<HTMLElement>('[data-today]');
    if (!box || !today || box.scrollWidth <= box.clientWidth) return;
    const offset = today.getBoundingClientRect().left - box.getBoundingClientRect().left + box.scrollLeft;
    box.scrollLeft = Math.max(0, offset - (box.clientWidth - today.offsetWidth) / 2);
  }, [view, anchorKey]);

  const visible = events.filter((event) => keys.includes(event.date));
  const allDay = visible.filter((event) => event.start === undefined);
  const timed = visible.filter((event) => event.start !== undefined);

  const step = (count: number) => setAnchorKey(dayKey(addDays(anchor, count)));
  const shift = view === 'day' ? 1 : 7;

  const state = (event: AgendaEvent) => {
    if (event.declined) return 'declined';
    // An all-day event lasts the whole day, so only a day behind us is past.
    const over = event.end === undefined
      ? event.date < nowDate
      : event.date < nowDate || (event.date === nowDate && toMinutes(event.end) <= nowMinutes);
    return over ? 'past' : undefined;
  };

  const style = {
    ...(blockSize === undefined ? {} : { blockSize }),
    '--agenda-days': days.length,
    '--agenda-slots': SLOTS,
    ...(nowVisible ? { '--agenda-now': `${((nowMinutes - DAY_START) / (DAY_END - DAY_START)) * 100}%` } : {}),
  } as CSSProperties;

  return (
    <div className="agenda" data-view={view} style={style}>
      <header className="agenda-head">
        <div className="agenda-heading">
          <h3 className="agenda-title">日程</h3>
          <p className="agenda-range">{rangeLabel(days)}</p>
        </div>
        <div className="agenda-tools">
          <div className="agenda-step">
            <Button
              data-size="icon-sm"
              data-variant="ghost"
              aria-label={view === 'day' ? '前一天' : '上一周'}
              onClick={() => step(-shift)}
            >
              <ChevronLeft aria-hidden="true" />
            </Button>
            <Button data-size="sm" data-variant="ghost" onClick={() => setAnchorKey(nowDate)}>今天</Button>
            <Button
              data-size="icon-sm"
              data-variant="ghost"
              aria-label={view === 'day' ? '后一天' : '下一周'}
              onClick={() => step(shift)}
            >
              <ChevronRight aria-hidden="true" />
            </Button>
          </div>
          <SegmentedControl aria-label="日程视图" value={view} onValueChange={(next) => setView(next as AgendaView)}>
            <SegmentedControlIndicator />
            <SegmentedControlItem value="day">日</SegmentedControlItem>
            <SegmentedControlItem value="week">周</SegmentedControlItem>
          </SegmentedControl>
        </div>
      </header>

      <div className="agenda-body">
        <div className="agenda-corner" aria-hidden="true" />
        <div className="agenda-band-label" aria-hidden="true">全天</div>
        <div className="agenda-hours" aria-hidden="true">
          {Array.from({ length: SLOTS }, (_, hour) => {
            // The current time takes the place of the hour label it lands on:
            // two numbers 11 units apart would read as one line.
            const line = DAY_START + hour * 60;
            const taken = nowVisible && line / 60 === Math.floor(nowMinutes / 60);
            return <span className="agenda-hour" key={hour}>{taken ? '' : clock(line)}</span>;
          })}
          {nowVisible && <span className="agenda-now-label">{clock(nowMinutes)}</span>}
        </div>

        {/* The days scroll sideways on a narrow frame, so the side takes a tab
            stop of its own: a keyboard reaches the columns past the fold. */}
        <div
          className="agenda-side"
          role="region"
          aria-label={`日程，${rangeLabel(days)}`}
          tabIndex={0}
          ref={side}
        >
          <div className="agenda-heads">
            {days.map((day) => (
              <div
                className="agenda-dayhead"
                data-today={dayKey(day) === nowDate || undefined}
                key={`head-${dayKey(day)}`}
              >
                <span className="agenda-weekday">{WEEKDAYS[day.getDay()]}</span>
                <span className="agenda-date">{day.getDate()}</span>
              </div>
            ))}
          </div>

          <div className="agenda-band">
            {days.map((day) => (
              <div className="agenda-band-cell" key={`band-${dayKey(day)}`}>
                {allDay
                  .filter((event) => event.date === dayKey(day))
                  .map((event) => (
                    <button
                      type="button"
                      className="agenda-event"
                      data-allday=""
                      data-state={state(event)}
                      key={event.id}
                      title={`全天 ${event.title}${event.owner === undefined ? '' : ` · ${event.owner}`}`}
                      onClick={() => onOpenEvent?.(event)}
                    >
                      <span className="visually-hidden">全天，</span>
                      <span className="agenda-event-title">{event.title}</span>
                    </button>
                  ))}
              </div>
            ))}
          </div>

          <div className="agenda-timeline">
            {days.map((day) => {
              const key = dayKey(day);
              const today = key === nowDate;
              return (
                <div
                  className="agenda-day"
                  data-today={today || undefined}
                  role="group"
                  aria-label={`${day.getMonth() + 1} 月 ${day.getDate()} 日 ${WEEKDAYS[day.getDay()]}`}
                  key={`day-${key}`}
                >
                  {Array.from({ length: SLOTS }, (_, hour) => (
                    <span className="agenda-slot" aria-hidden="true" key={hour} />
                  ))}

                  {placeDay(timed.filter((event) => event.date === key)).map(({ event, lane, lanes }) => {
                    const start = Math.max(toMinutes(event.start!), DAY_START);
                    const end = Math.min(toMinutes(event.end!), DAY_END);
                    const minutes = end - start;
                    /* A slot of an hour and a half has room for the owner and
                       the venue under the title; two lines of title need two
                       hours. The thresholds are where the slot has room for
                       what is put in it, not where the data changes. */
                    const roomy = minutes >= 90;
                    const tall = minutes >= 120;
                    const meta = [event.owner, event.venue].filter(Boolean).join(' · ');

                    return (
                      <div
                        className="agenda-event-slot"
                        key={event.id}
                        style={{
                          '--agenda-top': `${((start - DAY_START) / (DAY_END - DAY_START)) * 100}%`,
                          '--agenda-height': `${(minutes / (DAY_END - DAY_START)) * 100}%`,
                          '--agenda-lane': lane,
                          '--agenda-lanes': lanes,
                        } as CSSProperties}
                      >
                        {/* The visible text is the button's name, so the time is
                            prepended as text and not as an `aria-label`: a
                            renamed button trips WCAG 2.5.3 (label in name). */}
                        <button
                          type="button"
                          className="agenda-event"
                          data-compact={minutes < 60 || undefined}
                          data-lines={tall ? 2 : 1}
                          data-meta={roomy || undefined}
                          data-state={state(event)}
                          title={`${clock(start)}–${clock(end)} ${event.title}${meta === '' ? '' : ` · ${meta}`}`}
                          onClick={() => onOpenEvent?.(event)}
                        >
                          <span className="visually-hidden">{clock(start)} 到 {clock(end)}，</span>
                          <span className="agenda-event-title">{event.title}</span>
                          {roomy && <span className="agenda-event-meta">{meta}</span>}
                          {event.declined && <span className="visually-hidden">，已拒绝</span>}
                          <span className="agenda-event-grip" aria-hidden="true" />
                        </button>
                      </div>
                    );
                  })}

                  {today && nowVisible && <span className="agenda-now" aria-hidden="true" />}
                </div>
              );
            })}

            {visible.length === 0 && (
              <div className="agenda-empty">
                <p className="agenda-empty-title">{view === 'week' ? '这一周' : '这一天'}没有安排</p>
                <p className="agenda-empty-note">把日程拖进网格，或者从新建开始。</p>
                <Button data-size="sm" data-variant="primary">新建日程</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
