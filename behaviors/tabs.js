/** Mount a tablist with automatic activation. Panels may be elsewhere in the same DOM root. */
export function mountTabs(tablist) {
  const root = tablist.getRootNode();
  const tabs = [...tablist.querySelectorAll('button[role="tab"]')].filter((tab) => tab.closest('[role="tablist"]') === tablist);
  const panels = tabs.map((tab) => root.getElementById?.(tab.getAttribute('aria-controls') ?? ''));
  if (!tabs.length || panels.some((panel, index) => panel?.getAttribute('role') !== 'tabpanel' || !tabs[index].id || panel.getAttribute('aria-labelledby') !== tabs[index].id) || new Set(panels).size !== panels.length) {
    throw new TypeError('Each tab needs an id and a unique associated tabpanel with aria-labelledby.');
  }
  const controller = new AbortController();
  const { signal } = controller;
  const enabled = (tab) => !tab.disabled && tab.getAttribute('aria-disabled') !== 'true';
  const selected = tabs.find((tab) => enabled(tab) && tab.getAttribute('aria-selected') === 'true') ?? tabs.find(enabled);
  if (!selected) throw new TypeError('At least one tab must be enabled.');

  function activate(current, focus = false) {
    tabs.forEach((tab, index) => {
      const active = tab === current;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[index].hidden = !active;
    });
    if (focus) current.focus();
  }
  activate(selected);
  for (const tab of tabs) {
    tab.addEventListener('click', (event) => {
      if (enabled(tab)) activate(tab);
      else event.preventDefault();
    }, { signal });
    tab.addEventListener('keydown', (event) => {
      const list = tabs.filter(enabled);
      if (!list.length) return;
      const vertical = tablist.getAttribute('aria-orientation') === 'vertical';
      const rtl = tablist.ownerDocument.defaultView?.getComputedStyle(tablist).direction === 'rtl';
      const forward = vertical ? 'ArrowDown' : rtl ? 'ArrowLeft' : 'ArrowRight';
      const backward = vertical ? 'ArrowUp' : rtl ? 'ArrowRight' : 'ArrowLeft';
      const index = list.indexOf(tab);
      let target;
      if (event.key === 'Home') target = list[0];
      else if (event.key === 'End') target = list.at(-1);
      else if (event.key === forward) target = list[(index + 1) % list.length];
      else if (event.key === backward) target = list[index < 0 ? list.length - 1 : (index + list.length - 1) % list.length];
      if (!target) return;
      event.preventDefault();
      activate(target, true);
    }, { signal });
  }
  return () => controller.abort();
}
