export interface SegmentedHandle {
  /** Align the indicator after programmatically setting a radio's checked state. */
  refresh(): void;
  /** Remove the animation and return to the CSS-only appearance. */
  destroy(): void;
}

export function mountSegmented(root: HTMLElement): SegmentedHandle;
