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
  fields: {
    components: ['field', 'fields'],
    title: '字段与文本域',
    height: 720,
    fixtures: { hero: 'fields.jsx', ours: 'fields.jsx' },
    // One fixture, four pages: the path picks the state, so a single file can
    // hold a field's four states, three textareas, two input groups and two
    // field sets without a 2000px sheet nobody can judge.
    views: ['text', 'area', 'group', 'set'],
    probes: [
      // The label is the same caption on both sides; only its slot name differs.
      { key: 'text/label', views: ['text'], within: '#normal',
        selector: { hero: '[data-slot=label]', ours: '[data-slot=field-label]' } },
      // Block padding: we hold the field at `--control-md` and centre the line in
      // it, the reference lets content + 8 decide the height. Both are 36 and the
      // text starts at the same place; only the decomposition differs. The inline
      // inset is the same 12 on both sides and is still compared.
      { key: 'text/input', views: ['text'], within: '#normal', selector: 'input', accept: ['padding'] },
      { key: 'text/description', views: ['text'], within: '#normal',
        selector: { hero: '[data-slot=description]', ours: '[data-slot=field-description]' } },
      // The error state: the reference paints a 1px outline outside the border
      // box, we paint the reserved 2px line in danger. One red boundary either
      // way, inside the box here and around it there, so `borderWidth` differs.
      { key: 'invalid/label', views: ['text'], within: '#invalid',
        selector: { hero: '[data-slot=label]', ours: '[data-slot=field-label]' } },
      // The reference draws its red as a ring outside the box, so the box's own
      // border colour stays unpainted there and is ours in danger red.
      { key: 'invalid/input', views: ['text'], within: '#invalid', selector: 'input',
        accept: ['borderWidth', 'padding', 'color.border'] },
      { key: 'invalid/message', views: ['text'], within: '#invalid',
        selector: { hero: '[data-slot=error-message]', ours: '[data-slot=field-error]' } },
      { key: 'disabled/input', views: ['text'], within: '#disabled', selector: 'input', accept: ['padding'] },
      // Read-only is where the two libraries disagree on purpose: the reference
      // leaves it looking editable, we give it the sunken plane.
      { key: 'readonly/input', views: ['text'], within: '#readonly', selector: 'input',
        accept: ['padding', 'color.background', 'color.fill'] },

      { key: 'area/label', views: ['area'], within: '#note',
        selector: { hero: '[data-slot=label]', ours: '[data-slot=field-label]' } },
      { key: 'area/rows', views: ['area'], within: '#note', selector: 'textarea' },
      // HeroUI has no growing textarea; the reference renders the box the text
      // occupies with `rows={2}` instead, so height is a fact about the insets
      // and the leading, which are compared.
      { key: 'area/grow', views: ['area'], within: '#grow', selector: 'textarea', accept: ['height'] },
      { key: 'area/overflow', views: ['area'], within: '#long', selector: 'textarea' },

      // One frame on both sides. The reference keeps its frame free of inset and
      // pushes the 12 into the icon's margin and the input's padding; we inset
      // the frame once. The icon lands at the same x, which the crop shows.
      // Below 40rem the frame takes the 40/16 touch rung so iOS does not zoom
      // the input; the reference keeps 36/14 and lets the page scale instead.
      { key: 'group/search', views: ['group'], within: '#search',
        selector: { hero: '[data-slot=search-field-group]', ours: '[data-slot=input-group]' },
        accept: ['padding', 'height', 'font.size'] },
      { key: 'group/icon', views: ['group'], within: '#search',
        selector: { hero: '[data-slot=search-field-search-icon]', ours: '[data-slot=input-group] > svg' },
        accept: ['font.size'] },
      // The text is one node further in on our side: the reference makes the
      // input the whole frame (36 tall, 8 padding), we keep the frame as the
      // only box and let the input be the bare line inside it.
      { key: 'group/input', views: ['group'], within: '#search',
        selector: { hero: '[data-slot=search-field-input]', ours: 'input' }, index: 0,
        accept: ['width', 'height', 'radius', 'padding'] },
      // The clear button: the reference's is 20 with a 12 icon and a resting grey
      // disc; ours is the 24 hit-area floor with a 14 icon and no fill until
      // hover, like every other in-field action.
      { key: 'group/clear', views: ['group'], within: '#search',
        selector: { hero: '[data-slot=search-field-clear-button]', ours: '[data-slot=input-clear]' },
        accept: ['width', 'height', 'radius', 'padding', 'color.background', 'font.size'] },
      { key: 'group/unit', views: ['group'], within: '#unit',
        selector: { hero: '[data-slot=input-group]', ours: '[data-slot=input-group]' },
        accept: ['padding', 'font.size', 'color.foreground'] },
      // A unit caption, not a divided block: the reference's suffix is a
      // full-height cell with a hairline and 14px type, ours is the caption level
      // (12px, faint, no box) shared with `.field-hint`. The crop is the evidence
      // that the unit reads as a unit either way.
      { key: 'group/addon', views: ['group'], within: '#unit',
        selector: { hero: '[data-slot=input-group-suffix]', ours: '.input-addon' },
        accept: ['width', 'height', 'padding', 'radius', 'font.size', 'color.foreground'] },

      { key: 'set/legend', views: ['set'], within: '#billing',
        selector: { hero: '[data-slot=fieldset-legend]', ours: '[data-slot=field-legend]' } },
      // A flex column on the reference, a grid on ours. HeroUI's `gap` only ever
      // falls between real flex children — its `<legend>` is the fieldset's
      // rendered caption and is out of that flow — so 24 there and 12 here do not
      // measure the same distance. The distance a person sees is the legend's box
      // to the first row, and the pair image is where it is judged.
      { key: 'set/root', views: ['set'], within: '#manage',
        selector: { hero: '[data-slot=fieldset]', ours: '[data-slot=field-set]' },
        accept: ['gap'] },
      { key: 'set/group', views: ['set'], within: '#manage',
        selector: { hero: '[data-slot=fieldset-field-group]', ours: '[data-slot=field-group]' } },
    ],
    // Focus is the fourth state of the first field, and this selector resolves in
    // all four views so one step covers the page that is rendered.
    change: [['focus', '#normal input, #note textarea, #search input, #billing input']],
  },
};

export default suite;
