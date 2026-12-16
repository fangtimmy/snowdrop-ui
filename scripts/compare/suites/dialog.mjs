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
  dialog: {
    components: ['dialog'],
    title: '对话框',
    // Short enough that the long body has to scroll on both sides, tall enough
    // that the short dialog is not boxed in.
    height: 480,
    // Two dialogs with the same words: a question with one sentence under it,
    // and one whose body runs long enough to scroll.
    views: ['short', 'long'],
    fixtures: { hero: 'dialog.jsx', ours: 'dialog.jsx' },
    // Both sides open the dialog from a real trigger. HeroUI's trigger is a
    // `div role=button`, ours is a `button`, so the step names both.
    open: [['click', 'main [role=button], main button', 0]],
    opened: '[role=dialog]',
    // The dialog leaves `main` for the top layer on both sides; the pair image
    // shows the box itself, which both expose as `role=dialog`.
    pair: '[role=dialog]',
    probes: [
      // The box: the same copy sizes it on both sides, because HeroUI's dialog is
      // `w-full` inside a `w-fit` container. Width is therefore a fact, not an
      // artefact of a chosen constant.
      // 6 of height is the reference's 3px body bleed top and bottom, which we do
       // not need: our focus is an inset line, not a ring that could be clipped.
       { key: 'dialog', selector: { hero: '[data-slot=modal-dialog]', ours: '[data-slot=dialog-content]' }, accept: ['height'] },
      // The title reserves 32 at its inline end for the corner close, so a long
      // heading cannot run under the button; the reference reserves nothing and
      // lets the two overlap. Same text position, different padding fact.
      { key: 'title', selector: { hero: '[data-slot=modal-heading]', ours: '[data-slot=dialog-title]' }, accept: ['padding'] },
      // The sentence *is* the dialog's body on both sides. The long view grows
      // that body into our scrollable `.dialog-body` against HeroUI's
      // `modal__body--scroll-inside`, so the same probe measures the same thing.
      // HeroUI pads its body 3px a side so a child's focus ring is not clipped;
      // we draw focus as an inset line, so the padding has no job. The text box
      // is what is compared — the dialog's height carries the difference.
      {
        key: 'body', views: ['short'],
        selector: { hero: '[data-slot=modal-body]', ours: '[data-slot=dialog-description]' },
        // HeroUI pulls its body 3px wider on each side (the same focus-ring
        // bleed); the text box itself is what both sides share.
        accept: ['height', 'width', 'padding'],
      },
      {
        key: 'body', views: ['long'],
        selector: { hero: '[data-slot=modal-body]', ours: '.dialog-body' },
        accept: ['height', 'width', 'padding'],
      },
      { key: 'footer', selector: { hero: '[data-slot=modal-footer]', ours: '.dialog-actions' } },
      { key: 'action/cancel', role: 'button', name: '取消' },
      { key: 'action/confirm', views: ['short'], role: 'button', name: '确认删除' },
      { key: 'action/confirm', views: ['long'], role: 'button', name: '开始归档' },
      // An icon-only control has no text of its own, so the font it inherits is
      // not a fact about the design; the disc and the glyph are what the crop is
      // for. HeroUI's 24 unit close at 16/16 is matched on geometry only.
      {
        key: 'close',
        selector: { hero: '[data-slot=modal-close-trigger]', ours: '[data-slot=dialog-close][data-size=icon-sm]' },
        accept: ['font.size', 'font.lineHeight', 'font.weight', 'padding'],
      },
    ],
    // The second button inside the dialog is the deciding action on both sides.
    change: [['hover', '[role=dialog] button', 1]],
  },
};

export default suite;
