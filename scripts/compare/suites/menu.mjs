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
    // Two levels: the flat action list, and a parent level whose last row opens
    // a submenu. The `submenu` view exists because a second level is a different
    // composition on the two sides — the reference wraps the trigger item and its
    // own popover in a submenu-trigger root, we nest a `menu-content` inside the
    // parent's — so it needs its own sheet rather than a row in the first one.
    views: ['', 'submenu'],
    fixtures: { hero: 'menu.jsx', ours: 'menu.jsx' },
    // The panel only exists once the real trigger is pressed, on both sides.
    open: [['click', 'main button', 0]],
    opens: {
      // Same trigger press, then the submenu. The pointer is the one step the
      // runner has that opens a submenu on both sides, and `delay` is 0 in both
      // fixtures so the wait below is the second panel existing, not a timer.
      //
      // Ours is already open when the parent is (its `MenuSub` takes
      // `defaultOpen`); the hover is kept because it is the same interaction,
      // and because the reference has nothing else to open it with.
      submenu: [
        ['click', 'main button', 0],
        ['hover', { hero: '[data-has-submenu]', ours: '[role=menuitem][aria-haspopup=menu]' }, 0],
      ],
    },
    // No `opened` wait: it applies to every view, and the flat list has no second
    // panel to wait for. Both fixtures set the submenu's hover `delay` to 0, so
    // the panel is up when the two frames after the open steps have passed.
    probes: [
      // Both fixtures put the trigger inside a wrapper, as an app would, so the
      // button hugs its label on both sides and the width is a fact.
      { key: 'trigger', role: 'button', name: 'Actions' },
      // The painted surface and the inner list are different elements on the two
      // sides: rounding lives on the wrapper for HeroUI, on [role=menu] for us.
      { key: 'panel', selector: '[role=menu]', accept: ['radius', 'color.background'] },
      // Rows are picked by position: both sides put the shortcut or the second
      // line inside the row, so an accessible name match would depend on how
      // each one composes its children. They belong to the flat list only — the
      // second level has rows of its own, measured below.
      { key: 'item/plain', views: [''], within: '[role=menu]', selector: '[role=menuitem]', index: 0 },
      { key: 'item/icon', views: [''], within: '[role=menu]', selector: '[role=menuitem]', index: 1 },
      { key: 'item/two-line', views: [''], within: '[role=menu]', selector: '[role=menuitem]', index: 2 },
      { key: 'item/danger', views: [''], within: '[role=menu]', selector: '[role=menuitem]', index: 3 },

      // The row that opens the second level. Its box, radius, type and highlight
      // are an item's; `padding` is accepted because the arrow sits differently
      // in the two structures — the reference reserves 28 at the end of the row
      // for an absolutely positioned indicator, while ours puts the indicator in
      // the flow and leaves the shared 10. The arrow's own edge lands 9 there and
      // 10 here, which is what the crop shows.
      { key: 'sub/trigger', views: ['submenu'], selector: '[role=menuitem][aria-haspopup=menu]', accept: ['padding'] },
      // The arrow itself. The reference ships a submenu-indicator part; the SDK
      // leaves the arrow to the app, so ours is the trigger's last icon part —
      // both are a 16 box with a 14 chevron in the muted ink. `font.weight` is
      // accepted because there is no text to set: the reference's span resets to
      // 400, ours inherits the row's 500, and neither draws a glyph.
      {
        key: 'sub/indicator',
        views: ['submenu'],
        selector: {
          hero: '[data-slot=submenu-indicator]',
          ours: '[role=menuitem][aria-haspopup=menu] > [data-slot=menu-item-icon]',
        },
        accept: ['font.weight'],
      },
      // The second panel: the same surface, inset and row recipe as the first
      // level, in the same 220 minimum. Radius and fill are accepted for the same
      // reason as `panel`: they are painted by the popover wrapper over there.
      { key: 'sub/panel', views: ['submenu'], selector: '[role=menu]', index: 1, accept: ['radius', 'color.background'] },
    ],
    // The fourth row in document order is the danger action in the flat list and
    // the first row of the second level in the submenu view — the fixtures put
    // the submenu last for exactly that reason.
    change: [['hover', '[role=menu] [role=menuitem]', 3]],
  }
};

export default suite;
