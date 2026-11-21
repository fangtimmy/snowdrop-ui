export interface CalendarHandle {
  /** Resync after programmatic changes to the input's value or bounds. */
  refresh(): void;
  /** Unbind events and hide the generated calendar. The native input is untouched. */
  destroy(): void;
}

export function mountCalendar(root: HTMLElement, input: HTMLInputElement, options?: { locale?: string }): CalendarHandle;
