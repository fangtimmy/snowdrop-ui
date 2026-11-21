/** Animate the existing native radio selection; CSS remains usable without this module. */
export function mountSegmented(root) {
  const doc = root.ownerDocument;
  const view = doc.defaultView;
  const indicator = doc.createElement('span');
  indicator.className = 'segment-indicator';
  indicator.setAttribute('aria-hidden', 'true');
  indicator.hidden = true;
  root.append(indicator);
  root.setAttribute('data-sliding', '');

  const controller = new AbortController();
  const { signal } = controller;
  const reducedMotion = view.matchMedia('(prefers-reduced-motion: reduce)');
  let selection;
  let animation;

  function update(slide) {
    const selected = root.querySelector(':scope > .segment:has(> input[type="radio"]:checked)');
    if (!selected) {
      animation?.cancel();
      indicator.hidden = true;
      selection = undefined;
      return;
    }
    // In-flight computed positions allow rapid changes to start where the indicator is now.
    const animate = slide && selection && selected !== selection && !reducedMotion.matches;
    let from;
    if (animate) {
      const { left, top, width, height } = view.getComputedStyle(indicator);
      from = { left, top, width, height };
    }
    animation?.cancel();
    const to = {
      left: `${selected.offsetLeft}px`, top: `${selected.offsetTop}px`,
      width: `${selected.offsetWidth}px`, height: `${selected.offsetHeight}px`,
    };
    Object.assign(indicator.style, to);
    indicator.hidden = false;
    selection = selected;
    if (from) {
      const easing = view.getComputedStyle(root).getPropertyValue('--motion-ease').trim();
      animation = indicator.animate([from, to], { duration: 200, easing: easing || 'ease-out' });
    }
  }

  const observer = new view.ResizeObserver(() => update(false));
  observer.observe(root);
  for (const segment of root.querySelectorAll(':scope > .segment')) observer.observe(segment);
  root.addEventListener('change', (event) => {
    if (event.target.matches('input[type="radio"]')) update(true);
  }, { signal });
  root.querySelector('input[type="radio"]')?.form?.addEventListener('reset', () => {
    view.setTimeout(() => { if (!signal.aborted) update(false); });
  }, { signal });
  reducedMotion.addEventListener('change', () => update(false), { signal });
  update(false);

  return {
    refresh() { if (!signal.aborted) update(false); },
    destroy() {
      controller.abort();
      observer.disconnect();
      animation?.cancel();
      indicator.remove();
      root.removeAttribute('data-sliding');
    },
  };
}
