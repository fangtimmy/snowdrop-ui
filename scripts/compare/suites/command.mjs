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
  command: {
    components: ['command'],
    title: '命令面板',
    // Tall enough for a six-row palette and its search row on both sides.
    height: 460,
    // The same palette in two states: six results with their group headings, and
    // a query that matches nothing.
    views: ['list', 'empty'],
    fixtures: { hero: 'command.jsx', ours: 'command.jsx' },
    // HeroUI 3.2.9 ships no command palette: its fixture is composed from a
    // Popover, a SearchField and a ListBox. Every verdict below is against that
    // composition, not against a HeroUI component we claim to equal.
    //
    // The reference opens its panel from the real trigger. Ours is the panel —
    // it has no shell of its own, so it is on the page before any step runs —
    // and its step clicks the search icon, which is inert in both views, so the
    // resting state is what the default sheet shows on both sides. The caret
    // goes into the search field in `change`.
    open: [['click', { hero: 'main button', ours: '.command-search > svg' }]],
    opened: '[role=listbox]',
    probes: [
      // The panel: the popover's own surface on the reference side, the command
      // root on ours. Both carry the rim, the radius and the shadow.
      //
      // Width, height and the panel's own type are not facts about a part: the
      // reference's popover hugs its content while our panel is a block in the
      // flow and takes the column it is put in (300 here, from this harness's
      // view layout), so every width below is that column's; its height is the
      // sum of the search row's shape and the list's; and the first text inside
      // it is the group heading's, which `row/heading` measures on its own.
      {
        key: 'palette/panel',
        selector: { hero: '.popover', ours: '[data-slot=command]' },
        // The panel's corner is this library's overlay radius (20) against the
        // reference popover's 24: every floating surface here shares one radius,
        // and a command palette is not the place to fork it.
        accept: ['width', 'height', 'font.size', 'font.weight', 'radius'],
      },
      // The search row. Ours is a full-width band that owns the divider; the
      // reference's is a filled field inset 12 into the panel, because the
      // composition has no palette shape to copy. The band has no radius and
      // pads its own inline edges — the field's box does neither. Height is left
      // in the list: 36 on both sides at 1200, and 40 here against 36 at 390,
      // where our field ladder lifts a field to 40 with 16 for a touch screen.
      {
        key: 'palette/search',
        selector: { hero: '[data-slot=search-field-group]', ours: '.command-search' },
        accept: ['width', 'radius', 'padding', 'color.background'],
      },
      // The field inside the row: the reference's input pads itself inside its
      // filled group, ours is a bare field in a padded row. Same text, same box
      // height minus that padding.
      {
        key: 'palette/search-input',
        selector: { hero: '[data-slot=search-field-input]', ours: '[data-slot=command-input]' },
        accept: ['width', 'padding'],
      },
      // A result row is the element its own stylesheet names: HeroUI's list-box
      // item, our command item. Both carry the icon, the label and the shortcut.
      // The row's width is the palette's width.
      // The row is an action here (14/400, the menu's step) and a list-box option
      // there (14/500); and the first row is pre-highlighted because Enter runs
      // it, where the reference's list-box waits for the pointer.
      { key: 'row/first', views: ['list'], selector: { hero: '.list-box-item', ours: '[data-slot=command-item]' }, index: 0,
        accept: ['width', 'font.weight', 'color.background'] },
      { key: 'row/last', views: ['list'], selector: { hero: '.list-box-item', ours: '[data-slot=command-item]' }, index: 5,
        accept: ['width', 'font.weight'] },
      // The group heading is a separate node on both sides, above the rows.
      { key: 'row/heading', views: ['list'], selector: { hero: '[data-slot=header]', ours: '[data-slot=command-group-label]' }, index: 0, accept: ['width'] },
      // The trailing shortcut: one keycap per key in the reference (its Kbd is
      // how HeroUI prints a shortcut), one text run in ours. The keycap's own
      // 24-height box and 8-radius are the wrapper's, not the type's — the type
      // is what this row is for, and it is now the same 14/500 in the muted ink.
      {
        key: 'row/shortcut',
        views: ['list'],
        selector: { hero: '.kbd', ours: '[data-slot=command-shortcut]' },
        index: 0,
        accept: ['height', 'radius'],
      },
      // No match. The reference puts HeroUI's generic EmptyState in the list's
      // place (8 evenly, no alignment of its own); ours replaces the rows inside
      // the list, so its padding is the box's and its message is centred. Width
      // is the palette's width again.
      { key: 'empty', views: ['empty'], selector: { hero: '[data-slot=empty-state]', ours: '[data-slot=command-empty]' },
        accept: ['width', 'height', 'padding'] },
    ],
    // The field with the caret in it: the state a palette is in while it is open,
    // and the one place where the two sides are known to differ on purpose (a
    // ring outside the reference's field, a line under ours).
    change: [['focus', { hero: '[data-slot=search-field-input]', ours: '[data-slot=command-input]' }]],
  },
};

export default suite;
