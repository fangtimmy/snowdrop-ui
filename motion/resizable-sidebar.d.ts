/** Structural shape of an SDK layout change: this helper reads the fractions
 *  and `reason` only, so it stays decoupled from a specific @ui-sdk version. */
export type SidebarMotionDetails = { reason?: string };

/** Decorates SDK layout changes with interruptible sidebar motion, never changing the layout. */
export function createResizableSidebarMotion(
  getPanel: () => HTMLElement | null,
): (layout: number[], details: SidebarMotionDetails) => void;
