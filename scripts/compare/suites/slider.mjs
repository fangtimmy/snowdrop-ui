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
  slider: {
    components: ['slider'],
    title: '滑块',
    height: 1060,
    fixtures: { hero: 'slider.jsx', ours: 'slider.jsx' },
    probes: [
      // 24 of control band rather than the rail's 20: the hit area's 24 floor.
       { key: 'slider/root', within: '#canary', selector: '[data-slot=slider]', accept: ['height'] },
      // The label and the value are the same two captions on both sides; only
      // where they live differs, so each probe names its own node.
      { key: 'slider/label', within: '#canary', selector: { hero: '[data-slot=label]', ours: '.field-label' } },
      { key: 'slider/output', within: '#canary', selector: { hero: '[data-slot=slider-output]', ours: '[data-slot=slider-value]' } },
      { key: 'slider/track', within: '#canary', selector: '[data-slot=slider-track]' },
      // The reference insets the value space by half a thumb and paints the
       // inset with the accent; we keep the SDK's thumb-centre-on-value mapping,
       // so the fill is 10 wider and pill-capped. The visible accent is the same:
       // the fill's end is always under the thumb.
       { key: 'slider/fill', within: '#canary', selector: { hero: '[data-slot=slider-fill]', ours: '[data-slot=slider-indicator]' }, accept: ['width', 'radius'] },
      { key: 'slider/thumb', within: '#canary', selector: '[data-slot=slider-thumb]' },
      // The knob is a pseudo-element on both sides, so this row's box is the
      // thumb's and its fill is the knob's: it proves the thumb has a light core
      // inside an accent rim, which is the shape neither side can drop without
      // the thumb vanishing into one half of the rail.
      { key: 'slider/knob', within: '#canary', selector: '[data-slot=slider-thumb]', pseudo: { hero: '::after', ours: '::after' } },
      { key: 'slider/mark', within: '#canary', selector: { hero: '[data-slot=slider-mark]', ours: '.slider-mark' }, index: 1 },
      { key: 'range/thumb', within: '#budget', selector: '[data-slot=slider-thumb]', index: 1 },
      { key: 'range/fill', within: '#budget', selector: { hero: '[data-slot=slider-fill]', ours: '[data-slot=slider-indicator]' }, accept: ['width', 'radius'] },
      { key: 'disabled/thumb', within: '#hold', selector: '[data-slot=slider-thumb]' },
      // Vertical is the same four parts turned, so the same numbers have to hold
      // on the other axis: a 20 rail across, a 28 thumb along it, and the knob
      // rotated with them. The three columns also prove one height reaches all
      // of them, which is the thing a vertical slider cannot be used without.
      { key: 'channels/root', within: '#channels', selector: '[data-slot=slider]' },
      // The reference reserves half a thumb inside the track (12 of transparent
      // border) and ours keeps the thumb's edge on the rail's edge, so the
      // padding is the same accepted structural difference as the horizontal
      // track above; the visible rail, the 20 across and the 28 thumb are not.
      { key: 'channels/track', within: '#channels', selector: '[data-slot=slider-track]', accept: ['padding'] },
      { key: 'channels/thumb', within: '#channels', selector: '[data-slot=slider-thumb]' },
      { key: 'channels/knob', within: '#channels', selector: '[data-slot=slider-thumb]', pseudo: { hero: '::after', ours: '::after' } },
      { key: 'channels/output', within: '#channels', selector: { hero: '[data-slot=slider-output]', ours: '[data-slot=slider-value]' } },
    ],
    // Keyboard focus: the one state where the two implementations are known to
    // differ on purpose (a ring outside vs a line inside the thumb).
    change: [['focus', { hero: '#canary [data-slot=slider-thumb] input', ours: '#canary [data-slot=slider-thumb-input]' }]],
  },
};

export default suite;
