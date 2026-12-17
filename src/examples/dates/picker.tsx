import { useState } from 'react';
import { Button } from '@ui-sdk/react/button';
import {
  CalendarDay,
  CalendarGrid,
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
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight } from 'kubai-icons-react/line';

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
  const [field, setField] = useState<HTMLSpanElement | null>(null);
  const [month, setMonth] = useState('2026-11');
  const [view, setView] = useState<'days' | 'years' | 'months'>('days');
  const year = Number(month.slice(0, 4));
  const current = Number(month.slice(-2));
  const years = view === 'years';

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
            max="2043-12-31"
            month={month}
            onMonthChange={setMonth}
            onOpenChange={() => setView('days')}
            showOutsideDays={false}
          >
            <span className="input-group" ref={setField}>
              <DatePickerInput className="input" />
              <DatePickerTrigger className="input-action" aria-label="打开日历">
                <CalendarDays trigger="auto" />
              </DatePickerTrigger>
            </span>
            <DatePickerContent anchor={field} side="bottom" sideOffset={8} align="center" aria-label="选择日期">
              <div className="calendar-head">
                <button type="button" className="calendar-jump" aria-expanded={view !== 'days'}
                  onClick={() => setView(view === 'days' ? 'years' : 'days')}>
                  {year}年{current}月
                  {view === 'days' ? <ChevronRight trigger="auto" /> : <ChevronDown trigger="auto" />}
                </button>
                {view === 'days' && (
                  <>
                    <CalendarPrevious aria-label="上个月"><ChevronLeft trigger="auto" /></CalendarPrevious>
                    <CalendarNext aria-label="下个月"><ChevronRight trigger="auto" /></CalendarNext>
                  </>
                )}
              </div>
              {view === 'days' ? <NumberedGrid /> : (
                <div className="calendar-options" role="group" aria-label={years ? '选择年份' : '选择月份'}>
                  {Array.from({ length: years ? 18 : 12 }, (_, index) => {
                    const value = (years ? 2026 : 1) + index;
                    return (
                      <Button key={value} data-variant="ghost" data-size="sm"
                        aria-pressed={value === (years ? year : current)}
                        disabled={!years && year === 2026 && value < 11}
                        onClick={() => {
                          const nextYear = years ? value : year;
                          const nextMonth = years ? Math.max(nextYear === 2026 ? 11 : 1, current) : value;
                          setMonth(nextYear + '-' + String(nextMonth).padStart(2, '0'));
                          setView(years ? 'months' : 'days');
                        }}>
                        {value}{years ? '年' : '月'}
                      </Button>
                    );
                  })}
                </div>
              )}
            </DatePickerContent>
          </DatePicker>
          <FieldDescription>可直接输入，也可以从日历选择；点击年月标题可跳转到其他年份和月份。</FieldDescription>
        </Field>
      </div>
      <output className="field-hint">当前：{due || '未选择'}</output>
    </div>
  );
}
