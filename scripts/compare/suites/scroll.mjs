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
  scroll: {
    components: ['scroll-area'],
    title: '滚动区',
    // Two 240-tall frames plus the gap, at 390 as well: the sheet is read at 1×
    // first, and a clipped 240px list is what the fade is for.
    height: 600,
    fixtures: { hero: 'scroll.jsx', ours: 'scroll.jsx' },
    views: ['scroll'],
    probes: [
      // The scroller itself. The reference makes the shadow root the scroller and
      // we put the scroll on an inner viewport, so each side names its own node.
      { key: 'scroll/scroller', within: '#list',
        selector: { hero: '[data-slot=scroll-shadow]', ours: '[data-slot=scroll-area-viewport]' } },
      // The rows are authored identically in both fixtures: the first row proves
      // the content starts at the same inset, and the row at the bottom of the
      // frame proves the two scrollers cut at the same offset.
      { key: 'scroll/row-first', within: '#list', selector: '[data-row]' },
      { key: 'scroll/row-fourth', within: '#list', selector: '[data-row]', index: 3 },
      // The second frame is parked 96 down on both sides, so its first visible
      // row is the same row and both edges have content behind them.
      { key: 'deep/row-first', within: '#deep', selector: '[data-row]' },
      { key: 'deep/row-fourth', within: '#deep', selector: '[data-row]', index: 3 },
    ],
  },
};

export default suite;
