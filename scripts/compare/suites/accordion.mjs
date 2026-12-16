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

// The revealed copy: HeroUI keeps its inset on a child of the panel
// (`accordion-body-inner`, `disclosure-body`), so its panel is unpadded while
// ours carries the same 16 itself. The padding field is accepted there and the
// paragraph below it proves the inset both sides actually paint — the text is
// 268 wide inside a 300 panel either way.
const inset = ['padding'];

const accordion = {
  components: ['accordion'],
  title: '折叠',
  height: 1260,
  views: ['accordion'],
  fixtures: { hero: 'accordion.jsx', ours: 'accordion.jsx' },
  probes: [
    // The group is not a card on either side: no fill, no border, no radius. It
    // is a 300-wide stack, so this row also proves the rows span it.
    { key: 'group', within: '#single', selector: '[data-slot=accordion]' },
    // An open header and a closed one. Both sides put the whole row in the
    // button, so height and inset are the same fact measured on the same node.
    { key: 'trigger/open', within: '#single', selector: '[data-slot=accordion-trigger][aria-expanded=true]' },
    { key: 'trigger/closed', within: '#single', selector: '[data-slot=accordion-trigger][aria-expanded=false]' },
    // The chevron: 16 on both sides in the same muted grey. HeroUI's is a filled
    // glyph, ours is lucide's stroked one — the sheet, not this row, judges the
    // weight the two strokes carry.
    { key: 'indicator/open', within: '#single',
      selector: { hero: '[data-slot=accordion-indicator]', ours: '[data-slot=accordion-trigger] > svg' } },
    // The open item's box: header, panel and the 1px boundary the next item
    // starts on. The crop is where the separator is judged, because the two
    // sides paint it from different layers (HeroUI's item bottom, our next
    // item's top).
    { key: 'item/open', within: '#single', selector: '[data-slot=accordion-item]', index: 0 },
    { key: 'item/closed', within: '#single', selector: '[data-slot=accordion-item]', index: 1 },
    // The revealed copy: flush under the header, 16 in from the row's edge, and
    // the same 20px line box on both sides.
    { key: 'panel/open', within: '#single', selector: '[data-slot=accordion-panel]', accept: inset },
    { key: 'panel/open-text', within: '#single',
      selector: { hero: '#single [data-slot=accordion-body] p', ours: '#single [data-slot=accordion-panel] p' } },
    // The item the change step opens below, measured in the changed state: the
    // closed row above it returns to the base surface and loses its panel.
    { key: 'panel/second', within: '#single', selector: '[data-slot=accordion-panel]', accept: inset },
    // Two items open at once, which the reference allows with
    // `allowsMultipleExpanded` and the SDK with `multiple`.
    { key: 'trigger/multi-open', within: '#multiple',
      selector: '[data-slot=accordion-trigger][aria-expanded=true]', index: 1 },
    { key: 'panel/multi', within: '#multiple', selector: '[data-slot=accordion-panel]', index: 1, accept: inset },
    { key: 'panel/multi-text', within: '#multiple',
      selector: { hero: '#multiple [data-slot=accordion-body] p', ours: '#multiple [data-slot=accordion-panel] p' }, index: 1 },
    // A two-line row: title over a caption. Neither library has a description
    // slot, so the same two spans sit inside the button on both sides; what is
    // compared is the row the trigger grows into.
    { key: 'trigger/described', within: '#described', selector: '[data-slot=accordion-trigger]' },
    { key: 'item/described', within: '#described', selector: '[data-slot=accordion-item]', index: 2 },
    // The disabled row keeps its box and its boundary and drops to the same half
    // opacity — the fade is the eye's job, the box is this row's.
    { key: 'trigger/disabled', within: '#disabled', selector: '[data-slot=accordion-trigger]', index: 1 },
    // A closed stack: nothing but headers and boundaries, four of them.
    { key: 'item/compact', within: '#compact', selector: '[data-slot=accordion-item]', index: 2 },
  ],
  // The second item opens and the first closes: one visible state change, and
  // the `-changed` sheet is where the row that gave its panel back is judged.
  change: [['click', { hero: '#single [data-slot=accordion-trigger]', ours: '#single [data-slot=accordion-trigger]' }, 1]],
};

// One standalone disclosure. HeroUI answers with `Disclosure`, which has no
// container and no separator of its own — the same arrangement our `Collapsible`
// publishes. It is a suite of its own because the row this library gives it is
// a different decision from the accordion's (see docs/components.md).
const disclosure = {
  components: ['accordion'],
  title: '独立展开',
  height: 220,
  views: ['disclosure'],
  fixtures: { hero: 'accordion.jsx', ours: 'accordion.jsx' },
  probes: [
    // HeroUI keeps this trigger a bare inline text button (16/400, no inset,
    // shrink-to-fit); ours is the accordion's 52px row (14/500, 16 inset). That
    // is the decision, not a drift — the two libraries disagree on what a
    // standalone disclosure is.
    { key: 'disclosure/trigger',
      selector: { hero: '[data-slot=disclosure-trigger]', ours: '[data-slot=collapsible-trigger]' },
      accept: ['width', 'height', 'padding', 'font.size', 'font.weight'] },
    // The copy under it. HeroUI's disclosure body is body prose — 16/24 in the
    // foreground, inset 8 — because their trigger is bare text; ours is the same
    // 14/20 muted secondary copy an accordion panel holds, inset to the row's
    // 16. The line box, the type size, the ink and the width all follow from
    // that one decision, so they are listed here rather than "fixed" one field
    // at a time.
    { key: 'disclosure/panel',
      selector: { hero: '[data-slot=disclosure-content]', ours: '[data-slot=collapsible-panel]' },
      accept: [...inset, 'height', 'font.size', 'color.foreground'] },
    { key: 'disclosure/panel-text',
      selector: { hero: '[data-slot=disclosure-body] p', ours: '[data-slot=collapsible-panel] p' },
      accept: ['width', 'height', 'font.size', 'color.foreground'] },
  ],
};

export default { accordion, disclosure };
