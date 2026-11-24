import type { ResizableLayoutChangeDetails } from '@ui-sdk/core/resizable';

/** Decorates SDK layout changes with interruptible sidebar motion, never changing the layout. */
export function createResizableSidebarMotion(
  getPanel: () => HTMLElement | null,
): (layout: number[], details: ResizableLayoutChangeDetails) => void;
