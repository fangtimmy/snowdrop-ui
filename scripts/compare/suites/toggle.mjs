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

// What an item accepts in every state, for the reason written at its first use.
const ITEM_ACCEPTS = ['height', 'width', 'radius', 'padding', 'color.background'];

const suite = {
  toggle: {
    components: ['toggle', 'choices'],
    title: '开关与开关按钮组',
    height: 520,
    fixtures: { hero: 'toggle.jsx', ours: 'toggle.jsx' },
    // A switch row needs its label and its note on one reading measure, and a
    // group is three controls wide, so the page is the block layout.
    views: ['toggle'],
    probes: [
      // The track. The reference keeps it as `[data-slot=switch-control]` inside
      // a field root; on our side the root button is the track itself. Neither
      // track carries text, so its inherited font is not a design fact: the
      // reference's root sets 14/500 and our button inherits the page's 16/400.
      { key: 'switch/track', within: '#weekly',
        selector: { hero: '[data-slot=switch-control]', ours: '[data-slot=switch]' },
        accept: ['font.size', 'font.weight'] },
      { key: 'switch/thumb', within: '#weekly', selector: '[data-slot=switch-thumb]',
        accept: ['font.size', 'font.weight'] },
      // The label hugs its text on the reference (56) and fills the column here
      // (166), where the note sits under it at the same width; the copy's start
      // and its type are the facts, and both are compared above and below.
      { key: 'switch/label', within: '#weekly',
        selector: { hero: '[data-slot=label]', ours: '.field-label' }, accept: ['width'] },
      // The reference reserves the switch's column inside the note's right
      // padding (52); here the control sits above the note, so that inset has no
      // counterpart.
      { key: 'switch/note', within: '#weekly',
        selector: { hero: '[data-slot=description]', ours: '.choice-hint' }, accept: ['width', 'padding'] },
      // Off: the same two boxes one state back. The pair images show where the
      // thumb sits in each, which is the distance a reading of the numbers alone
      // cannot give.
      // Same two nodes as the on state, so the same two fields are not facts.
      { key: 'off/track', within: '#night',
        selector: { hero: '[data-slot=switch-control]', ours: '[data-slot=switch]' },
        accept: ['font.size', 'font.weight'] },
      { key: 'off/thumb', within: '#night', selector: '[data-slot=switch-thumb]',
        accept: ['font.size', 'font.weight'] },
      // Disabled and on: the reference fades the whole control and paints the
      // thumb at 20% of the foreground; we fade the row and keep the on colour.
      { key: 'disabled/track', within: '#preview',
        selector: { hero: '[data-slot=switch-control]', ours: '[data-slot=switch]' },
        accept: ['font.size', 'font.weight'] },
      { key: 'disabled/thumb', within: '#preview', selector: '[data-slot=switch-thumb]',
        accept: ['font.size', 'font.weight'] },
      // The group: the reference joins the buttons into one capsule with square
      // inner corners, we draw a track and float the selected item inside it, so
      // the root, the item and the selected item are three separate facts.
      //
      // An item is also one rung lower: 32 (control-sm) against the reference's
      // 36, and 36 against its 40 below 48rem. That is the action ladder every
      // button here keeps; only text fields take the 40 rung on touch, and the
      // reason there is iOS zooming a 16px input, not the target's size.
      // Radius, padding and fill follow from the two containers above.
      // eslint-disable-next-line no-undef
      { key: 'group/track', within: '#align',
        selector: { hero: '[data-slot=toggle-button-group]', ours: '[data-slot=toggle-group]' },
        accept: ['radius', 'padding', 'width', 'color.background'] },
      { key: 'group/item', within: '#align',
        selector: { hero: '[data-slot=toggle-button]', ours: '[data-slot=toggle]' }, index: 0, accept: ITEM_ACCEPTS },
      { key: 'group/selected', within: '#align',
        selector: { hero: '[data-slot=toggle-button]', ours: '[data-slot=toggle]' }, index: 1, accept: ITEM_ACCEPTS },
      // Two selected at once: proving the second one is not a different rung.
      { key: 'multiple/selected', within: '#format',
        selector: { hero: '[data-slot=toggle-button]', ours: '[data-slot=toggle]' }, index: 0, accept: ITEM_ACCEPTS },
      { key: 'multiple/idle', within: '#format',
        selector: { hero: '[data-slot=toggle-button]', ours: '[data-slot=toggle]' }, index: 2, accept: ITEM_ACCEPTS },
      // The group nobody can press. The reference fades each button, we fade the
      // track once and keep the item's own fill.
      { key: 'disabled/item', within: '#pinned',
        selector: { hero: '[data-slot=toggle-button]', ours: '[data-slot=toggle]' }, index: 0, accept: ITEM_ACCEPTS },
    ],
    // The pointer over the selected item: the reference lightens the tint, we
    // swap the raised pill for the hover step of it.
    change: [['hover', { hero: '#align [data-slot=toggle-button]', ours: '#align [data-slot=toggle]' }, 1]],
  },
};

export default suite;
