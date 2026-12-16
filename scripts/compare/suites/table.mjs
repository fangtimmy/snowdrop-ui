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
  table: {
    components: ['table'],
    title: '表格',
    height: 420,
    fixtures: { hero: 'table.jsx', ours: 'table.jsx' },
    // The empty view keeps the header and the frame, so it is a second page
    // rather than a second fixture: same file, the path picks the state.
    views: ['list', 'empty'],
    probes: [
      // HeroUI wraps the scroll container and the table in a root div; we publish
      // one frame. Both carry the neutral shell, so the shell is the probe. The
      // rest of the accepted fields are inherited text, not the shell: the
      // frame's own font is whatever the page sets, and the reference's header
      // rule brings 4px that its own body does not.
      { key: 'frame', selector: { hero: '[data-slot=table]', ours: '.table-frame' },
        accept: ['height', 'font.size', 'font.weight', 'color.foreground'] },
      { key: 'header/row', views: ['list'], selector: 'thead tr', accept: ['color.foreground'] },
      // The band is painted on <thead> by the reference and on each <th> by us;
      // the crop is the evidence that it is the same band. The ink is our muted,
      // which is deliberately darker than HeroUI's for 12px copy.
      // Block inset is on the cell for HeroUI and on the row's fixed height for
       // us: the text sits in the same place, the padding is a different fact.
       { key: 'header/cell', views: ['list'], selector: 'thead th', index: 0,
        accept: ['color.background', 'color.foreground', 'padding'] },
      // A row that is not selected: the first row carries the selection on both
      // sides. The reference paints the body surface on every cell, we paint the
      // body plane once and let the cells stay transparent, so a selected row
      // composites onto one surface instead of replacing the cells' own fill.
      { key: 'body/cell', views: ['list'], selector: 'tbody tr:nth-child(2) td', index: 0,
        accept: ['color.background', 'padding'] },
      // Row height is the row's own box, so a cell with an avatar cannot be
      // mistaken for the rhythm. Cells carry no block padding on our side: the
      // row is a fixed ladder height and a taller control must not inflate it.
      { key: 'row/height', views: ['list'], selector: 'tbody tr', index: 1, accept: ['padding'] },
      // The selected row is React Aria selection on one side and the documented
      // row attribute on the other; the cell is where the fill is painted.
      // The corner is drawn on the cell on HeroUI's side and by the body's
       // clip-path on ours, so the cell's own radius reads 0 while the crop shows
       // the same rounded band.
       { key: 'row/selected', views: ['list'], selector: 'tr[data-selected=true] td', index: 0,
        accept: ['color.background', 'padding', 'radius'] },
      // Our empty state is a composition and HeroUI's is a bare block handed to
      // renderEmptyState, so only the row that holds it is compared.
      { key: 'empty/row', views: ['empty'], selector: 'tbody tr', index: 0,
        accept: ['height', 'padding', 'font.weight', 'color.background'] },
    ],
  },
};

export default suite;
