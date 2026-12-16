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
  separator: {
    components: ['separator'],
    title: '分隔线',
    height: 520,
    fixtures: { hero: 'separator.jsx', ours: 'separator.jsx' },
    // The block layout: a rule is a line between blocks, so the sheet has to
    // show the blocks and the air each of them gives it, not a 1px strip.
    views: ['separator'],
    probes: [
      // Between two paragraphs. Both sides paint a background rather than a
      // border, which is why this row reads a colour and not a border width.
      { key: 'rule/horizontal', within: '#plan', selector: '[data-slot=separator]' },
      // Between two figures in a row: the line's height is the row's, so this
      // row is also the one that proves the stretch.
      { key: 'rule/vertical', within: '#stats', selector: '[data-slot=separator]', index: 0 },
      { key: 'rule/vertical-end', within: '#stats', selector: '[data-slot=separator]', index: 1 },
      // Broken by a word: the same rule at half the width. The gap either side
      // of the word is the row's gap on both sides, so only the line is a fact.
      { key: 'rule/labelled-start', within: '#or', selector: '[data-slot=separator]', index: 0 },
      { key: 'rule/labelled-end', within: '#or', selector: '[data-slot=separator]', index: 1 },
    ],
  },
};

export default suite;
