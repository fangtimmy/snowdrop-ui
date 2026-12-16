/**
 * What the comparison renders, and what it measures.
 *
 * A suite pairs one HeroUI fixture with one Snowdrop fixture: same copy, fonts,
 * viewport and theme. The probes are the contract between the two documents —
 * they name a part by role and accessible name, or by a selector when the
 * reference has no role, so the same list measures both sides.
 *
 * A family with no suite is reported as missing, never as passing.
 */

export const suites = {
  controls: {
    title: '基础控件',
    height: 830,
    fixtures: { hero: 'reference.jsx', ours: 'snowdrop.jsx' },
    ready: '#accordion button',
    probes: [
      { key: 'button/primary', within: '#actions', role: 'button', name: '保存更改' },
      { key: 'button/secondary', within: '#actions', role: 'button', name: '取消' },
      { key: 'button/ghost', within: '#actions', role: 'button', name: '更多' },
      { key: 'button/outline', within: '#actions', role: 'button', name: '导出' },
      { key: 'button/danger', within: '#actions', role: 'button', name: '删除' },
      { key: 'button/sm', within: '#sizes', role: 'button', name: '上传', index: 0 },
      { key: 'button/md', within: '#sizes', role: 'button', name: '上传', index: 1 },
      { key: 'button/lg', within: '#sizes', role: 'button', name: '上传', index: 2 },
      { key: 'chip/neutral', within: '#chips', selector: ':scope > *', index: 0 },
      { key: 'chip/success', within: '#chips', selector: ':scope > *', index: 2 },
      { key: 'avatar/md', within: '#avatars', selector: ':scope > *', index: 1 },
      { key: 'checkbox/off', within: '#choices', selector: { hero: '[data-slot=checkbox-control]', ours: '[data-slot=checkbox]' }, index: 0 },
      { key: 'checkbox/on', within: '#choices', selector: { hero: '[data-slot=checkbox-control]', ours: '[data-slot=checkbox]' }, index: 1, pseudo: { hero: '::before' } },
      { key: 'switch/off', within: '#choices', selector: { hero: '[data-slot=switch-control]', ours: '[data-slot=switch]' }, index: 0 },
      { key: 'switch/on', within: '#choices', selector: { hero: '[data-slot=switch-control]', ours: '[data-slot=switch]' }, index: 1 },
      { key: 'field/input', within: '#field', selector: 'input', accept: ['borderWidth'] },
      { key: 'progress/track', within: '#progress', selector: '[role=progressbar] > *' },
      { key: 'segmented/item', within: '#segmented', selector: '[role=radio], [role=tab]', index: 0 },
      { key: 'tabs/root', within: '#tabs', selector: '[role=tablist]' },
      { key: 'tabs/active', within: '#tabs', selector: '[role=tab][aria-selected=true], [role=tab][data-selected]' },
      // The track is painted on the list container on HeroUI's side and on the
      // tablist itself on ours; the surface is the same layer, one node apart.
      { key: 'tabs/pill', within: '#tabs-primary', selector: '[role=tablist]', accept: ['color.background'] },
      { key: 'tabs/pill-active', within: '#tabs-primary', selector: '[role=tab][aria-selected=true]', accept: ['color.background'] },
      { key: 'accordion/trigger', within: '#accordion', selector: 'button', index: 0 },
      { key: 'accordion/panel', within: '#accordion', selector: '[role=region], [data-slot=accordion-panel]' },
    ],
    change: [
      ['click', '#accordion button', 1],
      ['click', '#tabs [role=tab]', 1],
      ['click', '#segmented [role=radio], #segmented [role=tab]', 1],
      ['focus', '#field input'],
      ['hover', '#actions button', 0],
    ],
  },
  menu: {
    title: '动作菜单',
    height: 370,
    fixtures: { hero: 'menu.jsx', ours: 'menu.jsx' },
    // The panel only exists once the real trigger is pressed, on both sides.
    open: [['click', 'main button', 0]],
    probes: [
      // Both fixtures put the trigger inside a wrapper, as an app would, so the
      // button hugs its label on both sides and the width is a fact.
      { key: 'trigger', role: 'button', name: 'Actions' },
      // The painted surface and the inner list are different elements on the two
      // sides: rounding lives on the wrapper for HeroUI, on [role=menu] for us.
      { key: 'panel', selector: '[role=menu]', accept: ['radius', 'color.background'] },
      // Rows are picked by position: both sides put the shortcut or the second
      // line inside the row, so an accessible name match would depend on how
      // each one composes its children.
      { key: 'item/plain', within: '[role=menu]', selector: '[role=menuitem]', index: 0 },
      { key: 'item/icon', within: '[role=menu]', selector: '[role=menuitem]', index: 1 },
      { key: 'item/two-line', within: '[role=menu]', selector: '[role=menuitem]', index: 2 },
      { key: 'item/danger', within: '[role=menu]', selector: '[role=menuitem]', index: 3 },
    ],
    change: [['hover', '[role=menu] [role=menuitem]', 3]],
  },
  pickers: {
    title: '选择器',
    height: 340,
    // `search` is not here: our search field lives inside a Select panel while
    // HeroUI's is an Autocomplete popover, so a shared probe would compare two
    // different components. It is tracked as a feature gap, not as parity.
    views: ['select', 'combobox', 'suggest', 'listbox'],
    fixtures: { hero: 'pickers.jsx', ours: 'pickers.jsx' },
    // A picker is closed until its trigger is pressed; the panel only exists then.
    // HeroUI exposes the popup contract on a button with aria-haspopup, not on a
    // role=combobox node, so the selector names the contract both sides share.
    opens: {
      select: [['click', '[aria-haspopup=listbox], [role=combobox]', 0]],
      search: [['click', '[aria-haspopup=listbox], [role=combobox]', 0]],
      combobox: [['click', '[aria-haspopup=listbox], [role=combobox]', 0]],
      suggest: [['click', { hero: 'button[aria-haspopup=listbox]', ours: '[aria-label="展开"]' }, 0]],
    },
    opened: '[role=listbox]',
    probes: [
      // The visible box differs by implementation: HeroUI paints the trigger
      // button, ours paints the field wrapper around the input. Measure the box
      // the reader sees on each side, not a node with the same tag.
      { key: 'trigger', views: ['select'], selector: '[aria-haspopup=listbox]', accept: ['width', 'height'] },
      { key: 'trigger', views: ['combobox', 'suggest'],
        selector: { hero: '[data-slot=combo-box-input-group]', ours: '.input-group' },
        // The group inherits the page's text size while the input inside it
        // carries the control's; the group is here for surface and box facts.
        // HeroUI paints the field fill on the input, ours on the group, so the
        // fill is a node away — the crop shows it and the size still compares.
        // The 2px inner line and its colour are our focus rule (an inset line
        // instead of an outer ring), recorded as a deliberate difference.
        accept: ['width', 'height', 'font.size', 'borderWidth', 'color.border', 'color.background'] },
      { key: 'option/first', within: '[role=listbox]', selector: '[role=option]', index: 0 },
      { key: 'option/disabled', within: '[role=listbox]', selector: '[role=option]', index: 3 },
    ],
    change: [['hover', '[role=option]', 1]],
  },
};
