const toMonth = (value) => Number(value.slice(0, 4)) * 12 + Number(value.slice(5, 7)) - 1;
const firstDay = (month) => `${String(Math.floor(month / 12)).padStart(4, '0')}-${String(month % 12 + 1).padStart(2, '0')}-01`;
const toDate = (value) => new Date(`${value}T00:00:00Z`);
const isDate = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value) && value > '0000-12-31' &&
  Number.isFinite(toDate(value).getTime()) && toDate(value).toISOString().startsWith(`${value}T`);

function localToday() {
  const today = new Date();
  return `${String(today.getFullYear()).padStart(4, '0')}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
}

/** Enhance one native date input with an inline, single-date calendar. */
export function mountCalendar(root, input, { locale = root.closest('[lang]')?.lang || undefined, onSelect } = {}) {
  const monthLabel = root.querySelector('[data-calendar-month]');
  const previous = root.querySelector('[data-calendar-prev]');
  const next = root.querySelector('[data-calendar-next]');
  const weekdays = root.querySelector('[data-calendar-weekdays]');
  const days = root.querySelector('[data-calendar-days]');
  if (!monthLabel || !previous || !next || !weekdays || !days || input.type !== 'date') {
    throw new TypeError('mountCalendar requires calendar elements and an input[type="date"].');
  }

  const doc = root.ownerDocument;
  const controller = new AbortController();
  const { signal } = controller;
  const format = (options) => new Intl.DateTimeFormat(locale, { calendar: 'gregory', timeZone: 'UTC', ...options });
  const monthFormat = format({ month: 'long', year: 'numeric' });
  const weekdayFormat = format({ weekday: 'short' });
  const dayFormat = format({ dateStyle: 'full' });
  const dayNumber = new Intl.NumberFormat(locale, { useGrouping: false });
  for (let day = 1; day <= 7; day++) {
    const weekday = doc.createElement('span');
    // June 1, 2026 was a Monday. Use UTC in all month and weekday calculations.
    weekday.textContent = weekdayFormat.format(new Date(Date.UTC(2026, 5, day)));
    weekdays.append(weekday);
  }

  let month;
  let renderedMonth;
  let buttons = [];
  const bounds = () => [isDate(input.min) ? input.min : '0001-01-01', isDate(input.max) ? input.max : '9999-12-31'];
  const probe = doc.createElement('input');
  probe.type = 'date';
  function canSelect(value, min, max) {
    if (value < min || value > max || input.matches(':disabled') || input.readOnly) return false;
    if (!input.step || input.step === 'any') return true;
    // Let the native control apply the step base instead of duplicating its rules.
    probe.min = input.min;
    probe.step = input.step;
    probe.defaultValue = input.defaultValue;
    probe.value = value;
    return !probe.validity.stepMismatch;
  }

  function render(target) {
    const [min, max] = bounds();
    month = Math.max(toMonth(min), Math.min(toMonth(max), target));
    previous.disabled = month <= toMonth(min);
    next.disabled = month >= toMonth(max);
    const today = localToday();
    if (month !== renderedMonth) {
      renderedMonth = month;
      const first = firstDay(month);
      const date = toDate(first);
      monthLabel.textContent = monthFormat.format(date);
      const start = (date.getUTCDay() + 6) % 7 + 1; // CSS columns start at 1.
      date.setUTCMonth(date.getUTCMonth() + 1, 0);
      buttons = Array.from({ length: date.getUTCDate() }, (_, index) => {
        const day = index + 1;
        const value = first.slice(0, -2) + String(day).padStart(2, '0');
        const button = doc.createElement('button');
        button.type = 'button';
        button.className = 'calendar-day';
        button.textContent = dayNumber.format(day);
        button.dataset.date = value;
        button.setAttribute('aria-label', dayFormat.format(toDate(value)));
        if (day === 1) button.style.gridColumnStart = String(start);
        return button;
      });
      days.replaceChildren(...buttons);
    }
    for (const button of buttons) {
      const value = button.dataset.date;
      button.disabled = !canSelect(value, min, max);
      button.setAttribute('aria-pressed', String(value === input.value));
      if (value === today) button.setAttribute('aria-current', 'date');
      else button.removeAttribute('aria-current');
    }
  }

  function refresh() {
    if (!signal.aborted) render(toMonth(isDate(input.value) ? input.value : localToday()));
  }
  previous.addEventListener('click', () => render(month - 1), { signal });
  next.addEventListener('click', () => render(month + 1), { signal });
  days.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-date]');
    if (!button || button.parentElement !== days) return;
    const value = button.dataset.date;
    if (!canSelect(value, ...bounds()) || input.value === value) return;
    // A controlled input must be updated by its owner (e.g. React state), not by this module.
    if (onSelect) { onSelect(value); return; }
    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }, { signal });
  input.addEventListener('input', refresh, { signal });
  input.addEventListener('change', refresh, { signal });
  input.form?.addEventListener('reset', () => setTimeout(refresh), { signal });
  refresh();
  root.hidden = false;

  return {
    refresh,
    destroy() {
      controller.abort();
      root.hidden = true;
      weekdays.replaceChildren();
      days.replaceChildren();
      monthLabel.textContent = '';
    },
  };
}
