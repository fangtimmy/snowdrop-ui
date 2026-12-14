import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  createResizableController,
  type ResizableLayoutChangeDetails,
  type ResizableLayoutCommitDetails,
} from '@ui-sdk/react/resizable';
import { createResizableSidebarMotion } from '../../motion/resizable-sidebar.js';

/**
 * A docked side panel: collapsible, resizable, persisted.
 *
 * The collapse animation is design-system/resizable-sidebar (WAAPI on
 * flex-basis with the content width pinned) — the panel clips and the content
 * does not reflow, which is what makes the motion read as smooth rather than
 * as a layout jump.
 */
export type DockOptions = {
  /** Storage namespace and panel id suffix. */
  key: string;
  /** 0 = leading panel (left), 1 = trailing panel (right). */
  index: 0 | 1;
  min: number;
  max: number;
  initial: number;
  initiallyOpen: boolean;
};

function read(key: string) {
  try {
    return localStorage.getItem(`snowdrop.docs.${key}`);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(`snowdrop.docs.${key}`, value);
  } catch {
    /* Storage is optional. */
  }
}

function usePanelDock({ key, index, min, max, initial, initiallyOpen }: DockOptions) {
  const panelId = `${key}-panel`;
  const openKey = `${key}.open`;
  const widthKey = `${key}.width`;

  const [open, setOpenState] = useState(() => {
    const saved = read(openKey);
    return saved === null ? initiallyOpen : saved !== 'false';
  });
  const [width, setWidth] = useState(() => {
    const saved = Number(read(widthKey));
    return saved >= min && saved <= max ? saved : initial;
  });
  const [initialLayout] = useState<number[] | undefined>(() =>
    open ? undefined : index === 0 ? [0, 100] : [100, 0],
  );
  const [group, setGroup] = useState<HTMLDivElement | null>(null);

  const panel = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLDivElement>(null);
  const [controller] = useState(createResizableController);
  // The getter is called by the motion library on later frames, never during
  // render; reading the ref here only captures it.
  // oxlint-disable-next-line react/refs
  const [animate] = useState(() => createResizableSidebarMotion(() => panel.current));
  const preference = useRef({ open, width });

  useLayoutEffect(() => {
    preference.current = { open, width };
  }, [open, width]);

  // The layout the SDK is given is a percentage of whatever the group measured
  // when it mounted. A persisted pixel width is therefore only right for that
  // one group size: after a rail collapse, a window resize or a remount the
  // panel drifts. Apply the stored pixel width once the group exists, then let
  // the observer below keep it there.
  useEffect(() => {
    if (!group) return;
    const current = preference.current;
    if (!current.open) {
      controller.collapse(panelId, { reason: 'imperative' });
      return;
    }
    controller.resize(panelId, `${current.width}px`, { reason: 'imperative' });
  }, [group, controller, panelId]);

  // Re-apply the preferred pixel width after the viewport or the sibling pane
  // changes size, so the panel never drifts.
  useEffect(() => {
    if (!group) return;
    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (group.hasAttribute('data-dragging')) return;
        const current = preference.current;
        if (current.open) controller.resize(panelId, `${current.width}px`, { reason: 'resize' });
        else controller.collapse(panelId, { reason: 'resize' });
      });
    });
    observer.observe(group);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [group, controller, panelId]);

  const setOpen = (next: boolean) => {
    if (next && controller.isCollapsed(panelId)) controller.resize(panelId, `${width}px`);
    else if (!next) controller.collapse(panelId);
  };

  return {
    open,
    width,
    panelId,
    panel,
    handle,
    setOpen,
    toggle: () => setOpen(!open),
    groupProps: {
      ref: setGroup,
      controller,
      defaultLayout: initialLayout,
      onLayoutChange(layout: number[], details: ResizableLayoutChangeDetails) {
        animate(layout, details);
        if (details.reason === 'resize') return;
        const next = (layout[index] ?? 0) !== 0;
        if (!next && panel.current?.contains(document.activeElement)) {
          document.getElementById(`${key}-toggle`)?.focus({ preventScroll: true });
        }
        setOpenState(next);
        write(openKey, String(next));
      },
      onLayoutCommit(layout: number[], { reason }: ResizableLayoutCommitDetails) {
        if (reason === 'resize' || !group) return;
        const size = layout[index] ?? 0;
        const expanded = size > 0;
        const dragging = expanded && (reason === 'drag' || reason === 'step-key');
        const space = group.clientWidth - (handle.current?.offsetWidth ?? 0);
        if (dragging) {
          const pixels = Math.max(min, Math.min(max, Math.round((size / 100) * space)));
          setWidth(pixels);
          write(widthKey, String(pixels));
        }
        write(openKey, String(expanded));
      },
    },
  };
}

export const NAV_MIN = 200;
export const NAV_MAX = 360;

const NARROW = 860;

export function useNavDock() {
  // A preference saved on a wide window must not open a drawer over a phone
  // page, so below the breakpoint the stored answer is dropped, not read.
  if (window.innerWidth <= NARROW) {
    try {
      localStorage.removeItem('snowdrop.docs.docs.open');
    } catch {
      /* storage is optional */
    }
  }
  return usePanelDock({
    key: 'docs',
    index: 0,
    min: NAV_MIN,
    max: NAV_MAX,
    initial: 232,
    // Below the sidebar breakpoint there is no room for a docked panel next to
    // the page: it starts collapsed and the bar's button floats it over the
    // content instead.
    initiallyOpen: window.innerWidth > NARROW,
  });
}
