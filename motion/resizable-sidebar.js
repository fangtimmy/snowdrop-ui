/** Animate only crossings between an open sidebar and a zero-sized SDK panel. */
export function createResizableSidebarMotion(getPanel) {
  let running;
  return (layout, { reason }) => {
    const panel = getPanel();
    const root = panel?.parentElement;
    if (!root || !panel.isConnected) return;

    const peers = [...root.children].filter((el) => el.matches('[data-slot="resizable-panel"]'));
    const target = layout[peers.indexOf(panel)];
    if (target === undefined) return;
    const closing = target === 0;
    const crossing = closing !== panel.hasAttribute('data-collapsed');
    // flex-basis uses layout pixels. A bounding rect would apply any ancestor
    // transform twice. Sample before cancelling a motion that is being reversed.
    const view = panel.ownerDocument.defaultView;
    if (!view) return;
    const width = (el) => parseFloat(view.getComputedStyle(el).width);
    const from = crossing ? width(panel) : 0;
    const space = crossing ? peers.reduce((sum, el) => sum + width(el), 0) : 0;
    const active = running;
    if (active && (!crossing && closing && active.panel === panel && active.closing)) return;
    active?.stop();
    if (!crossing || reason === 'resize' || !space) return;

    if (view.matchMedia('(prefers-reduced-motion: reduce)').matches || !panel.animate) return;
    const style = view.getComputedStyle(panel);
    const duration = style.getPropertyValue('--motion-base').trim();
    const milliseconds = parseFloat(duration) * (duration.endsWith('ms') ? 1 : 1000);
    if (!(milliseconds > 0)) return;

    // Read the existing content width before canceling/retargeting it on a reversal.
    const to = target / 100 * space;
    if (Math.abs(from - to) < 0.5) return;
    const contentWidth = closing ? (active?.panel === panel ? active.contentWidth : from) : to;
    let animation;
    try {
      animation = panel.animate([{ flexBasis: `${from}px` }, { flexBasis: `${to}px` }], {
        duration: milliseconds,
        easing: style.getPropertyValue('--motion-ease').trim() || 'ease-out',
      });
    } catch {
      // Invalid custom easing can throw synchronously. Let the SDK finish
      // the layout without pinning any transitional styles.
      return;
    }
    panel.style.setProperty('--resizable-sidebar-content-width', `${contentWidth}px`);
    panel.setAttribute('data-resizing-transition', '');
    const motion = {
      panel, closing, contentWidth,
      stop() {
        if (running !== motion) return;
        running = undefined;
        animation.cancel();
        panel.style.removeProperty('--resizable-sidebar-content-width');
        panel.removeAttribute('data-resizing-transition');
      },
    };
    running = motion;
    void animation.finished.then(motion.stop, motion.stop);
  };
}
