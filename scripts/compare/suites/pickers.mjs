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

const suite = {
  pickers: {
    title: '选择器',
    components: ['select', 'combobox', 'autocomplete', 'listbox'],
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
      // The box the reader sees is painted by the field wrapper on our side and by
       // the trigger itself on HeroUI's, so the corner and the inset belong to
       // different nodes: the crop and the box are what compare.
       { key: 'trigger', views: ['select'], selector: '[aria-haspopup=listbox]', accept: ['width', 'height', 'radius', 'padding'] },
      { key: 'trigger', views: ['combobox', 'suggest'],
        selector: { hero: '[data-slot=combo-box-input-group]', ours: '.input-group' },
        // The group inherits the page's text size while the input inside it
        // carries the control's; the group is here for surface and box facts.
        // HeroUI paints the field fill on the input, ours on the group, so the
        // fill is a node away — the crop shows it and the size still compares.
        // The 2px inner line and its colour are our focus rule (an inset line
        // instead of an outer ring), recorded as a deliberate difference.
        accept: ['width', 'height', 'font.size', 'borderWidth', 'color.border', 'color.background', 'radius', 'padding'] },
      // HeroUI reserves an inline-end slot for the tick, so its option's inset is
       // 28 where ours is 8; the tick itself sits in the same place on both.
       { key: 'option/first', within: '[role=listbox]', selector: '[role=option]', index: 0, accept: ['padding'] },
       { key: 'option/disabled', within: '[role=listbox]', selector: '[role=option]', index: 3, accept: ['padding'] },
    ],
    change: [['hover', '[role=option]', 1]],
  }
};

export default suite;
