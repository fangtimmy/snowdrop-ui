import { useLayoutEffect, type RefObject } from 'react';

/** A table becomes a keyboard stop only while its columns overflow. Observe
 * both boxes so font loading and sidebar resizing also update the result. */
export function useTableScroll(host: RefObject<HTMLElement | null>, content: unknown) {
  useLayoutEffect(() => {
    const frames = host.current?.querySelectorAll<HTMLElement>('.table-scroll, .props-frame');
    if (!frames?.length) return;
    const measure = () => {
      for (const frame of frames) {
        const overflowing = frame.scrollWidth > frame.clientWidth + 1;
        if (overflowing === frame.hasAttribute('tabindex')) continue;
        if (overflowing) {
          frame.tabIndex = 0;
          frame.setAttribute('role', 'region');
          frame.setAttribute('aria-label', '表格，可横向滚动');
        } else {
          frame.removeAttribute('tabindex');
          frame.removeAttribute('role');
          frame.removeAttribute('aria-label');
        }
      }
    };
    const observer = new ResizeObserver(measure);
    for (const frame of frames) {
      observer.observe(frame);
      observer.observe(frame.querySelector('table')!);
    }
    measure();
    return () => observer.disconnect();
  }, [host, content]);
}
