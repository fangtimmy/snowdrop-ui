import { useEffect, useRef, useState, type CSSProperties, type DragEvent, type FormEvent } from 'react';
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@ui-sdk/react/dialog';
import { Field, FieldControl, FieldLabel } from '@ui-sdk/react/field';
import { DateInput } from '@ui-sdk/react/date-input';
import { TimeInput } from '@ui-sdk/react/time-input';
import { Button } from '@ui-sdk/react/button';
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control';
import { ChevronLeft, ChevronRight, Plus } from 'kubai-icons-react/line';

/** One working week. Copy this file with the published Snowdrop stylesheet. */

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
  /** Use events with onEventsChange to own the schedule in the parent. */
  events?: AgendaEvent[];
  defaultEvents?: AgendaEvent[];
  onEventsChange?: (next: AgendaEvent[]) => void;
  /** Height of the frame. The hour rows divide whatever the header leaves. */
  blockSize?: number;
  /** Pressing an event: the block places them and leaves what opens to the app. */
  onOpenEvent?: (event: AgendaEvent) => void;
}

export default function Agenda({
  view: initialView = 'week',
  date = '2026-11-12',
  now = '2026-11-12T10:24',
  events,
  defaultEvents = week,
  onEventsChange,
  blockSize = 520,
  onOpenEvent,
}: AgendaProps) {
  const [view, setView] = useState<AgendaView>(initialView);
  const [anchorKey, setAnchorKey] = useState(date);
  const side = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLElement | null>(null);
  const dragging = useRef<{ event: AgendaEvent; offset: number } | null>(null);
  const [draft, setDraft] = useState<AgendaEvent | null>(null);
  const [local, setLocal] = useState(defaultEvents);
  const schedule = events ?? local;
  const editable = !events || !!onEventsChange;
  const [announcement, setAnnouncement] = useState('');

  const anchor = parseDay(anchorKey);
  const days = windowOf(view, anchor);
  const keys = days.map(dayKey);

  const nowDate = now.slice(0, 10);
  const nowMinutes = toMinutes(now.slice(11, 16));
  const nowVisible = nowMinutes >= DAY_START && nowMinutes <= DAY_END && keys.includes(nowDate);

  // The anchor follows newly created or moved events, even on a narrow week.
  useEffect(() => {
    const box = side.current;
    const day = box?.querySelector<HTMLElement>('[data-anchor-day]');
    if (!box || !day || box.scrollWidth <= box.clientWidth) return;
    const left = day.getBoundingClientRect().left - box.getBoundingClientRect().left + box.scrollLeft;
    box.scrollLeft = left - (box.clientWidth - day.offsetWidth) / 2;
  }, [view, anchorKey]);

  const visible = schedule.filter((event) => keys.includes(event.date));
  const allDay = visible.filter((event) => !event.start);
  const timed = visible.filter(({ start, end }) => start && end && toMinutes(start) < DAY_END &&
    toMinutes(end) > DAY_START && toMinutes(start) < toMinutes(end));

  function openEditor(button: HTMLElement, event?: AgendaEvent) {
    if (event && onOpenEvent) {
      onOpenEvent(event);
      return;
    }
    launcher.current = button;
    setDraft(event ?? { id: '', date: anchorKey, title: '', start: '09:00', end: '10:00' });
  }

  function change(event: AgendaEvent, remove = false) {
    const next = remove ? schedule.filter((item) => item.id !== event.id)
      : event.id ? schedule.map((item) => item.id === event.id ? event : item)
      : [...schedule, { ...event, id: crypto.randomUUID?.() ?? crypto.getRandomValues(new Uint32Array(4)).join('-') }];
    if (!events) setLocal(next);
    onEventsChange?.(next);
    if (!remove) setAnchorKey(event.date);
    setAnnouncement(remove ? '已删除' + event.title : '已保存' + event.title + '，' + event.date + ' ' + (event.start ?? '全天'));
    setDraft(null);
  }

  function drop(e: DragEvent<HTMLDivElement>, date: string) {
    const move = dragging.current;
    if (!move || !editable) return;
    e.preventDefault();
    dragging.current = null;
    const { event, offset } = move;
    const box = e.currentTarget.getBoundingClientRect();
    const duration = toMinutes(event.end!) - toMinutes(event.start!);
    const minutes = (e.clientY - box.top - offset) / box.height * (DAY_END - DAY_START);
    const start = Math.min(DAY_END - duration, Math.max(DAY_START, DAY_START + Math.round(minutes / 15) * 15));
    change({ ...event, date, start: clock(start), end: clock(start + duration) });
  }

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
    blockSize,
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
              <ChevronLeft trigger="auto" />
            </Button>
            <Button data-size="sm" data-variant="ghost" onClick={() => setAnchorKey(nowDate)}>今天</Button>
            <Button
              data-size="icon-sm"
              data-variant="ghost"
              aria-label={view === 'day' ? '后一天' : '下一周'}
              onClick={() => step(shift)}
            >
              <ChevronRight trigger="auto" />
            </Button>
          </div>
          <SegmentedControl aria-label="日程视图" value={view} onValueChange={(next) => setView(next as AgendaView)}>
            <SegmentedControlIndicator />
            <SegmentedControlItem value="day">日</SegmentedControlItem>
            <SegmentedControlItem value="week">周</SegmentedControlItem>
          </SegmentedControl>
          {editable && (
            <Button data-size="icon-sm" data-variant="primary" aria-label="添加日程" title="添加日程"
              onClick={(e) => openEditor(e.currentTarget)}>
              <Plus trigger="auto" />
            </Button>
          )}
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
                data-anchor-day={dayKey(day) === anchorKey || undefined}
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
                      onClick={(e) => openEditor(e.currentTarget, event)}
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
                  onDragOver={(e) => { if (dragging.current) e.preventDefault(); }}
                  onDrop={(e) => drop(e, key)}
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
                          draggable={editable && minutes === toMinutes(event.end!) - toMinutes(event.start!)}
                          onDragStart={(e) => {
                            const offset = e.clientY - e.currentTarget.getBoundingClientRect().top;
                            dragging.current = { event, offset };
                            e.dataTransfer.effectAllowed = 'move';
                            e.dataTransfer.setData('text/plain', event.title);
                          }}
                          onDragEnd={() => { dragging.current = null; }}
                          data-compact={minutes < 60 || undefined}
                          data-lines={tall ? 2 : 1}
                          data-meta={roomy || undefined}
                          data-state={state(event)}
                          title={`${clock(start)}–${clock(end)} ${event.title}${meta === '' ? '' : ` · ${meta}`}`}
                          onClick={(e) => openEditor(e.currentTarget, event)}
                        >
                          <span className="visually-hidden">{clock(start)} 到 {clock(end)}，</span>
                          <span className="agenda-event-title">{event.title}</span>
                          {roomy && <span className="agenda-event-meta">{meta}</span>}
                          {event.declined && <span className="visually-hidden">，已拒绝</span>}
                          {editable && <span className="agenda-event-grip" aria-hidden="true" />}
                        </button>
                      </div>
                    );
                  })}

                  {today && nowVisible && <span className="agenda-now" aria-hidden="true" />}
                </div>
              );
            })}

            {!allDay.length && !timed.length && (
              <div className="agenda-empty">
                <p className="agenda-empty-title">{view === 'week' ? '这一周' : '这一天'}没有安排</p>
                <p className="agenda-empty-note">工作时间为 08:00 至 18:00。</p>
                {editable && (
                  <Button data-size="sm" data-variant="primary" onClick={(e) => openEditor(e.currentTarget)}>新建日程</Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      <span role="status" className="visually-hidden">{announcement}</span>
      <Dialog open={draft !== null} onOpenChange={(open) => { if (!open) setDraft(null); }}>
        <DialogBackdrop />
        <DialogContent finalFocus={() => launcher.current?.isConnected ? launcher.current : side.current}>
          {draft && <EventEditor event={draft} editable={editable} onChange={change} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function EventEditor({ event, editable, onChange }: {
  event: AgendaEvent;
  editable: boolean;
  onChange: (event: AgendaEvent, remove?: boolean) => void;
}) {
  const [allDay, setAllDay] = useState(!event.start);
  const [error, setError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!editable) return;
    const data = new FormData(e.currentTarget);
    const title = String(data.get('title') ?? '').trim();
    const date = String(data.get('date') ?? '');
    const start = String(data.get('start') ?? '');
    const end = String(data.get('end') ?? '');
    if (!title || !date) return setError('请填写标题和日期。');
    if (!allDay && (!start || !end || toMinutes(start) < DAY_START || toMinutes(end) > DAY_END || start >= end)) {
      return setError('请在 08:00 至 18:00 之间安排日程，结束时间应晚于开始时间。');
    }
    onChange({ ...event, title, date, start: allDay ? undefined : start, end: allDay ? undefined : end });
  }

  return (
    <form className="stack" onSubmit={save} noValidate onInput={() => { setConfirmDelete(false); setError(''); }}>
      <DialogTitle>{!editable ? '日程详情' : event.id ? '编辑日程' : '新建日程'}</DialogTitle>
      <DialogDescription>
        {[event.owner, event.venue, event.declined && '已拒绝'].filter(Boolean).join(' · ') || '工作时间为 08:00 至 18:00。'}
      </DialogDescription>
      <Field name="title">
        <FieldLabel>标题</FieldLabel>
        <FieldControl required defaultValue={event.title} readOnly={!editable} placeholder="例如，发布评审" />
      </Field>
      <Field>
        <FieldLabel>日期</FieldLabel>
        <DateInput locale="zh-CN" name="date" defaultValue={event.date} required readOnly={!editable} />
      </Field>
      <label className="choice">
        <input type="checkbox" className="checkbox" checked={allDay} disabled={!editable}
          onChange={(e) => setAllDay(e.currentTarget.checked)} />
        全天
      </label>
      <div className="agenda-times" hidden={allDay}>
        <Field>
          <FieldLabel>开始时间</FieldLabel>
          <TimeInput name="start" locale="zh-CN" defaultValue={event.start ?? '09:00'} readOnly={!editable} />
        </Field>
        <Field>
          <FieldLabel>结束时间</FieldLabel>
          <TimeInput name="end" locale="zh-CN" defaultValue={event.end ?? '10:00'} readOnly={!editable} />
        </Field>
      </div>
      {error && <p className="field-error" role="alert">{error}</p>}
      {confirmDelete && <p className="field-error" role="alert">再次点击确认删除这条日程。</p>}
      <div className="dialog-actions">
        {editable && event.id && (
          <Button type="button" data-variant="ghost" data-tone="danger"
            onClick={() => confirmDelete ? onChange(event, true) : setConfirmDelete(true)}>
            {confirmDelete ? '确认删除' : '删除'}
          </Button>
        )}
        <DialogClose type="button">{editable ? '取消' : '关闭'}</DialogClose>
        {editable && <Button type="submit" data-variant="primary">保存</Button>}
      </div>
    </form>
  );
}
