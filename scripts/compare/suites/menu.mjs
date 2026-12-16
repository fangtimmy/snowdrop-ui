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
  menu: {
    title: '动作菜单',
    components: ['menu'],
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
  }
};

export default suite;
