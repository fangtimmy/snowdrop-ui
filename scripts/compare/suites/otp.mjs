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

// `font.size` is accepted wherever it appears: this library's type scale has no
// 18 step (12/13/14/16/19), so the cell digit is the 16 step where the reference
// uses 18. The weight is matched at 600. Everything else accepted here was looked
// at in the crops and is explained per probe.
const suite = {
  otp: {
    title: '验证码',
    components: ['otp-input'],
    // Five fields: six digits half typed, a four-digit pickup code split in two,
    // an empty code, a rejected one and an expired one.
    height: 830,
    views: ['otp'],
    fixtures: { hero: 'otp.jsx', ours: 'otp.jsx' },
    ready: '#code [data-slot$=slot]',
    probes: [
      // HeroUI's root is the input-otp container and is 100% wide; ours is an
      // inline-flex run, blockified to a full-width flex item by the field's
      // grid. The run, not the root, is what the reader sees.
      // The reference's root also reports a 40px inner overflow: that is its
      // hidden input (`width: calc(100% + 40px)`), not a drawn box.
      { key: 'otp/root', within: '#code', selector: { hero: '[data-input-otp-container]', ours: '[data-slot=otp-input]' }, accept: ['width', 'font.size'] },
      // The run of cells: 8 apart on both sides.
      // `width`: six square 40 cells (--control-lg) make 280 against the
      // reference's 268 from 38-wide cells. A square cell is the control band
      // this library uses for a 40-high control; the 2px is the reference's
      // non-square cell, not a difference in gap.
      { key: 'otp/group', within: '#code', selector: { hero: '[data-slot=input-otp-group]', ours: '[data-slot=otp-input-group]' }, accept: ['width', 'font.size'] },
      // One cell: 40 high, 12 rounded, 8 apart on both sides.
      // `color.background`: the shared field fill is a translucent ink tint here
      // and an opaque `--default` there (see the numeric suite).
      // `padding`: our 2px inner line is a transparent border, which the measure
      // counts as inset; the reference draws its line outside instead. The digit
      // is centred in both.
      { key: 'otp/slot', within: '#code', selector: { hero: '[data-slot=input-otp-slot]', ours: '[data-slot=otp-input-slot]' }, accept: ['width', 'font.size', 'color.background', 'padding'] },
      // The cell that the next digit fills. Both sides mark it; the reference
      // rings it from outside (2px box-shadow, border 0) and we move the cell's
      // own 2px border to the accent, which cannot shift the row. Same accent,
      // 3.1:1 in light and 4.6:1 in dark against the cell.
      { key: 'otp/active', within: '#code', selector: '[data-active]', accept: ['font.size', 'borderWidth', 'color.border', 'padding'] },
      // An empty cell: the same box as a filled one, no digit.
      { key: 'otp/empty', within: '#empty', selector: { hero: '[data-slot=input-otp-slot]', ours: '[data-slot=otp-input-slot]' }, accept: ['width', 'font.size', 'color.background', 'padding'] },
      // The dash between the two runs: a 6x2 block in `--separator` there, an
      // 8x1 line in the field's own line tone here. Ours is the weight of every
      // other line in a field, and the 16-wide box keeps the two runs a readable
      // distance apart (208 for the four digits against 190).
      { key: 'otp/separator', within: '#pickup', selector: { hero: '[data-slot=input-otp-separator]', ours: '[data-slot=otp-input-separator]' }, pseudo: { ours: '::before' }, accept: ['width', 'height', 'radius', 'color.background'] },
      { key: 'otp/pickup', within: '#pickup', selector: { hero: '[data-slot=input-otp-group]', ours: '[data-slot=otp-input-group]' }, index: 1, accept: ['width', 'font.size'] },
      // Invalid reaches every cell on both sides, from `aria-invalid` on the one
      // real input. Same red-border-vs-outline mechanism as the numeric suite.
      { key: 'otp/invalid', within: '#invalid', selector: { hero: '[data-slot=input-otp-slot]', ours: '[data-slot=otp-input-slot]' }, accept: ['width', 'font.size', 'color.background', 'padding', 'borderWidth', 'color.border'] },
      // Same error line, same slot name, same reasoning as the numeric suite:
      // ours aligns with the label and uses the text-safe danger tone (4.79:1
      // against the reference's 3.27:1).
      { key: 'otp/invalid/error', within: '#invalid', selector: '[data-slot=field-error]', accept: ['padding', 'color.foreground'] },
      { key: 'otp/off', within: '#off', selector: { hero: '[data-slot=input-otp-slot]', ours: '[data-slot=otp-input-slot]' }, accept: ['width', 'font.size', 'color.background', 'padding'] },
    ],
  },
};

export default suite;
