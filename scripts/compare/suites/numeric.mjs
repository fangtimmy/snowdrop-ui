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

// Every accept below is a row that was looked at in the crops, not a way to
// silence one: the comment says which side is closer to right and why.
const suite = {
  numeric: {
    title: '数字输入',
    components: ['number-input'],
    // Six fields: the normal one, both bounds, a long value in a narrow column,
    // the error line and the disabled column. 830 leaves the stack one screen
    // tall at 1200 wide, so the pair image needs no scrolling.
    height: 830,
    views: ['numeric'],
    fixtures: { hero: 'numeric.jsx', ours: 'numeric.jsx' },
    ready: '#quantity input',
    probes: [
      // Both sides put the caption and the hint in the same stack above and
      // below the shell, with the same words at the same place.
      // `width`: our shared `.field-label` fills its grid column (288) where the
      // reference sets fit-content (28). Same text, same origin; the wider box
      // only means a click to the right of the words also lands on the label.
      // The rule lives in fields.css, which this suite does not own.
      { key: 'field/label', within: '#quantity', selector: { hero: '[data-slot=label]', ours: '[data-slot=field-label]' }, accept: ['width'] },
      { key: 'field/hint', within: '#quantity', selector: { hero: '[data-slot=description]', ours: '[data-slot=field-description]' } },
      // The shell is one box on both sides: 36 high, 12 rounded, 288 wide.
      // `padding`: HeroUI insets with the input's own 12 between two 40-wide
      // button cells, we put the inset on the shell (10 inline start, 4 end)
      // and the steppers inside it — the same inset on a different node.
      // `color.background`: `--color-field-fill` is a translucent ink tint over
      // the canvas (4.5% light, 9% dark), the reference paints an opaque
      // `--default`. That token belongs to the field family, not to this file;
      // both read as a filled field on the canvas.
      // `height`/`font.size` (390 only): under 40rem a regular field in this
      // library is 40 high with 16 text (fields.css), while the reference keeps
      // a 36 shell and lets its 40 input stick out of it.
      { key: 'field/shell', within: '#quantity', selector: { hero: '[data-slot=number-field-group]', ours: '[data-slot=number-input-group]' }, accept: ['padding', 'color.background', 'height', 'font.size'] },
      // The value's box is the space the anatomy leaves it: the reference spends
      // 40 + 40 on split cells, we spend 24 + 24 on two buttons at the inline
      // end. The text is the same, starts at the same edge of its own box and is
      // start-aligned with tabular figures on both sides.
      // `height` is 32 here and 36 on the reference because our 2px border sits
      // on the shell; the text is centred in the same 36-high box either way.
      { key: 'field/value', within: '#quantity', selector: { hero: '[data-slot=number-field-input]', ours: '[data-slot=number-input-control]' }, accept: ['width', 'padding', 'height'] },
      // A stepper: HeroUI splits the shell into full-height 40-wide cells with a
      // 1px divider on the field side; ours is a 24 square ghost icon button
      // inside the shell's padding, the same shape as the password field's eye
      // (docs/components.md, 字段族). The 14 icon in a 24 box and the 16 in a 40
      // cell are the same relative glyph, and ours keeps a 24 hit floor.
      { key: 'field/step-down', within: '#quantity', selector: { hero: '[data-slot=number-field-decrement-button]', ours: '[data-slot=number-input-decrement]' }, accept: ['width', 'height', 'radius', 'font.size'] },
      { key: 'field/step-up', within: '#quantity', selector: { hero: '[data-slot=number-field-increment-button]', ours: '[data-slot=number-input-increment]' }, accept: ['width', 'height', 'radius', 'font.size'] },
      // At the floor the decrement is inert on both sides; the crop is what shows
      // it (the reference fades the whole cell, we fade the glyph in place —
      // contrast 4.8:1 enabled against ~2:1 at the bound, light).
      { key: 'bound/floor', within: '#floor', selector: { hero: '[data-slot=number-field-decrement-button]', ours: '[data-slot=number-input-decrement]' }, accept: ['width', 'height', 'radius', 'font.size'] },
      { key: 'bound/ceiling', within: '#hold', selector: { hero: '[data-slot=number-field-increment-button]', ours: '[data-slot=number-input-increment]' }, accept: ['width', 'height', 'radius', 'font.size'] },
      // 190 wide with a seven-digit value: both group the thousands and both keep
      // the digits inside the shell (no scroll inside the field on either side).
      { key: 'narrow/value', within: '#narrow', selector: { hero: '[data-slot=number-field-input]', ours: '[data-slot=number-input-control]' }, accept: ['width', 'padding', 'height'] },
      // Invalid. HeroUI draws it as an outline plus a ring, so its border is
      // still the resting colour and 0 wide; we move the existing 2px border to
      // danger, which cannot shift the text. Both are visibly red, and ours also
      // keeps the shell's measured box identical to the valid state.
      { key: 'invalid/shell', within: '#invalid', selector: { hero: '[data-slot=number-field-group]', ours: '[data-slot=number-input-group]' }, accept: ['padding', 'color.background', 'borderWidth', 'color.border', 'height', 'font.size'] },
      // The error line is the same words on the same slot name.
      // `padding`: we align the error with the label and the shell's outer edge,
      // the reference indents it 4.
      // `color.foreground`: our `--color-danger` is the text-safe tone (4.79:1 on
      // the canvas at 12px); the reference's red is 3.27:1, which fails AA for
      // small text. Ours is the more correct side here.
      { key: 'invalid/error', within: '#invalid', selector: '[data-slot=field-error]', accept: ['padding', 'color.foreground'] },
      { key: 'off/shell', within: '#off', selector: { hero: '[data-slot=number-field-group]', ours: '[data-slot=number-input-group]' }, accept: ['padding', 'color.background', 'height', 'font.size'] },
    ],
    // Focus is the one state the two implementations draw differently on purpose:
    // HeroUI surrounds the group with a 2px ring, we move the inner line to the
    // accent and swap the fill (no ring — docs/browser-baseline.md).
    change: [['focus', { hero: '#quantity [data-slot=number-field-input]', ours: '#quantity [data-slot=number-input-control]' }]],
  },
};

export default suite;
