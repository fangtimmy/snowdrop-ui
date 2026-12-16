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
    title: '滑块',
    height: 830,
    fixtures: { hero: 'slider.jsx', ours: 'slider.jsx' },
    probes: [
      { key: 'slider/root', within: '#canary', selector: '[data-slot=slider]' },
      // The label and the value are the same two captions on both sides; only
      // where they live differs, so each probe names its own node.
      { key: 'slider/label', within: '#canary', selector: { hero: '[data-slot=label]', ours: '.field-label' } },
      { key: 'slider/output', within: '#canary', selector: { hero: '[data-slot=slider-output]', ours: '[data-slot=slider-value]' } },
      { key: 'slider/track', within: '#canary', selector: '[data-slot=slider-track]' },
      { key: 'slider/fill', within: '#canary', selector: { hero: '[data-slot=slider-fill]', ours: '[data-slot=slider-indicator]' } },
      { key: 'slider/thumb', within: '#canary', selector: '[data-slot=slider-thumb]' },
      // The knob is a pseudo-element on both sides, so this row's box is the
      // thumb's and its fill is the knob's: it proves the thumb has a light core
      // inside an accent rim, which is the shape neither side can drop without
      // the thumb vanishing into one half of the rail.
      { key: 'slider/knob', within: '#canary', selector: '[data-slot=slider-thumb]', pseudo: { hero: '::after', ours: '::after' } },
      { key: 'slider/mark', within: '#canary', selector: { hero: '[data-slot=slider-mark]', ours: '.slider-mark' }, index: 1 },
      { key: 'range/thumb', within: '#budget', selector: '[data-slot=slider-thumb]', index: 1 },
      { key: 'range/fill', within: '#budget', selector: { hero: '[data-slot=slider-fill]', ours: '[data-slot=slider-indicator]' } },
      { key: 'disabled/thumb', within: '#hold', selector: '[data-slot=slider-thumb]' },
    ],
    // Keyboard focus: the one state where the two implementations are known to
    // differ on purpose (a ring outside vs a line inside the thumb).
    change: [['focus', { hero: '#canary [data-slot=slider-thumb] input', ours: '#canary [data-slot=slider-thumb-input]' }]],
  },
};

export default suite;
