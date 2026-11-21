export interface CalendarHandle {
  /** Resync after programmatic changes to the input's value or bounds. */
  refresh(): void;
  /** Unbind events and hide the generated calendar. The native input is untouched. */
  destroy(): void;
}

export interface CalendarOptions {
  locale?: string;
  /** Controlled mode: the caller commits the selected ISO date, then calls refresh(). */
  onSelect?: (date: string) => void;
}

export function mountCalendar(root: HTMLElement, input: HTMLInputElement, options?: CalendarOptions): CalendarHandle;
