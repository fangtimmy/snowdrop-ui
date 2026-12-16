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
  drawer: {
    components: ['drawer'],
    title: '抽屉',
    // One screen tall: a side sheet is as tall as the room it opens into, so the
    // viewport height *is* the sheet's height on both sides.
    height: 520,
    // The same sheet from two edges. `right` is the desktop form; `bottom` is
    // where a phone's sheet comes from, and the only view with a grabber.
    views: ['right', 'bottom'],
    fixtures: { hero: 'drawer.jsx', ours: 'drawer.jsx' },
    // A sheet exists only once its trigger is pressed, on both sides.
    open: [['click', 'main button', 0]],
    opened: '[role=dialog]',
    // The sheet leaves `main` for the top layer on both sides; the pair image
    // shows the sheet itself, which both expose as `role=dialog`.
    pair: '[role=dialog]',
    probes: [
      // The sheet box. HeroUI's role=dialog node is its `drawer-dialog` inside a
      // fixed `drawer-content` viewport; ours *is* the content the SDK positions,
      // so the same node name resolves to the painted sheet on both sides.
      { key: 'sheet', views: ['right'], selector: '[role=dialog]' },
      // Seen from the bottom edge the sheet is as tall as its content, and two
      // real choices make ours 16 taller: the grabber is a 24 unit control here
      // (a finger and the keyboard both move it) where HeroUI's is a 12 tall
      // `aria-hidden` bar, and the body's 3 a side focus-ring bleed is not ours to
      // add. The radius is the family's: one overlay radius (24) for the edge that
      // meets the page, where HeroUI rounds its sheet 16.
      {
        key: 'sheet', views: ['bottom'], selector: '[role=dialog]',
        accept: ['height', 'radius'],
      },
      // The header is one node on both sides, but it does not hold the same
      // things: HeroUI's holds the heading alone and floats the close over it at
      // 16/16; ours holds the heading and the close in one row, so a long title
      // wraps instead of running under a disc. The row is as tall as the close in
      // it, and below 48rem that close takes the 36 rung this system gives an
      // isolated action on touch.
      { key: 'header', selector: { hero: '[data-slot=drawer-header]', ours: '.drawer-head' }, accept: ['width', 'height'] },
      // The heading is a block on HeroUI's side and a flex item on ours, so its
      // width is the text's, not the column's; the font and the box are the facts.
      { key: 'title', selector: { hero: '[data-slot=drawer-heading]', ours: '[data-slot=drawer-title]' }, accept: ['width'] },
      // An icon-only control has no text of its own, so the font it inherits is
      // not a fact about the design; the disc and the glyph are what the crop is
      // for. Both are 24 unit discs with a 16 glyph at 1200. HeroUI sets its own
      // label and keeps the 24 disc on a phone; ours moves to the 36 rung this
      // system gives an isolated action below 48rem, the same rule the dialog's
      // corner close follows. The glyph is inset by the reference's own padding
      // (4) and by ours having no padding to give — the box is the size, so the
      // mark is centred in it.
      {
        key: 'close',
        selector: { hero: '[data-slot=drawer-close-trigger]', ours: '.drawer-head > button' },
        accept: ['font.size', 'font.lineHeight', 'font.weight', 'padding', 'width', 'height', 'radius'],
      },
      // The only part that scrolls, so it is a named region on both sides rather
      // than the whole sheet. HeroUI pads it 3 a side for a child's focus ring;
      // we draw focus as an inset line, so that bleed has no job here — its
      // height travels with the padding it is part of.
      {
        key: 'body',
        selector: { hero: '[data-slot=drawer-body]', ours: '.drawer-body' },
        accept: ['width', 'height', 'padding'],
      },
      // The answers at the foot: HeroUI pins them with a growing body, and so do
      // we, so a short sheet shows them at the bottom on both sides.
      { key: 'footer', selector: { hero: '[data-slot=drawer-footer]', ours: '.drawer-actions' } },
      { key: 'action/cancel', role: 'button', name: '取消' },
      { key: 'action/confirm', role: 'button', name: '保存修改' },
      // The grabber is decorative in the reference (an `aria-hidden` div) and a
      // real control here, because this drawer moves between snap points from the
      // keyboard too. That is a box and a type's difference, not a drift: the
      // reference sets its 8 as padding under the bar, we spend it on the target
      // the bar sits in.
      {
        key: 'handle', views: ['bottom'],
        selector: '[data-slot=drawer-handle]',
        accept: ['height', 'width', 'padding', 'font.size', 'font.weight', 'font.lineHeight'],
      },
    ],
    // The deciding action on both sides.
    change: [['hover', { hero: '[data-slot=drawer-footer] button', ours: '.drawer-actions button' }, 1]],
  },
};

export default suite;
