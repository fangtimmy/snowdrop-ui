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
  toast: {
    components: ['toast'],
    title: '通知',
    height: 830,
    // The message is the same on both sides; the view picks which one is on
    // screen. `stack` shows two, because the distance between them is a fact
    // about the region and not about a single card.
    views: ['success', 'error', 'stack'],
    fixtures: { hero: 'toast.jsx', ours: 'toast.jsx' },
    // A toast only exists once the real trigger is pressed, on both sides.
    open: [['click', 'main button', 0]],
    opened: '[data-slot=toast]',
    // Our region is a popover, so the toasts leave `main` for the top layer;
    // the reference portals nothing but its region is `position: fixed` too.
    // The card is what both sides expose the same way.
    pair: '[data-slot=toast]',
    probes: [
      // The box both sides paint. Accepted, with the reason named:
      // · width — one width on both sides now (460). The reference sizes one
      //   region for every placement, ours is the same number for the same
      //   reason: the same sentence has to break on the same words for the two
      //   cards to be compared at all. Both clamp to 358 at 390.
      // · height — ours is 5–6 taller: 2 of rim (below), 4 of the copy rhythm
      //   between title and description the reference has none of, minus the
      //   line-height it gives its 14 body copy and we do not give our 13.
      // · radius — 20 is this library's overlay rung, the reference reuses its
      //   dialog rung (24).
      // · color.border — the reference draws no rim and leans on its shadow;
      //   every floating surface here has the 1px `--color-overlay-line`.
      // · padding — that rim is counted into the reported padding, so both
      //   sides read one pixel wider than the 16/12 they now agree on.
      // · gap — one gap for the whole row here (8, the small rung); the
      //   reference's grid says 6 across and 0 down.
      // · color.foreground — the reference paints its title with the type's
      //   colour; we keep the message in the text colour and let the marker
      //   carry the type, as the notice family does. The loom here is the title,
      //   so this row is the same fact as the one below.
      { key: 'toast', selector: '[data-slot=toast]', accept: ['height', 'radius', 'color.border', 'color.foreground', 'padding', 'gap'] },
      // The type marker is the one part with no node on our side: the reference
      // spends a 24 slot on `[data-slot=toast-indicator]` (a 16 glyph in 4 of
      // padding), we draw the type as a dot on `[data-slot=toast]::before` in
      // the same 24 slot, because this library ships no icon set. The crops
      // above are the evidence: dot centre 28 against glyph centre 28.
      { key: 'toast/title', within: '[data-slot=toast]', selector: '[data-slot=toast-title]', accept: ['width', 'color.foreground'] },
      // 13 is this library's secondary text size (design-rules: 正文 14、次要 13),
      // the reference uses its 14 body size for a description. Muted is the
      // documented deeper tone, which the run recognises as a kept tone.
      { key: 'toast/description', within: '[data-slot=toast]', selector: '[data-slot=toast-description]', accept: ['width', 'font.size'] },
      // Both sides render the same label at the same emphasis: the reference
      // defaults a toast action to a filled primary button, and the handbook
      // uses a ghost one, so the fixtures pass ghost on both sides and this row
      // compares two buttons of the same kind.
      { key: 'toast/action', views: ['error', 'stack'], selector: { hero: '[data-slot=toast-action-button]', ours: '[data-slot=toast-action]' } },
      // The reference hides its close until the pointer is over the card
      // (`opacity: 0`, `pointer-events: none`, still in the tab order), floats
      // it 4 outside the top-right corner at 20, and gives it a surface and a
      // 1px border — which its own narrow layout drops. Ours is in the row at
      // 32: visible, reachable, and never sitting on the card's edge. The
      // surface and the line are part of that same decision.
      {
        key: 'toast/close',
        selector: '[data-slot=toast-close]',
        accept: ['width', 'height', 'radius', 'padding', 'font.size', 'font.lineHeight', 'font.weight', 'color.background', 'color.border'],
      },
      // Two of them at once: the boxes are the same comparison, one rung back,
      // and the back card is 5% smaller on both sides. What still differs is the
      // origin — we scale about the card's centre, the reference about its bottom
      // edge — so its step is a couple of pixels deeper. The crops are the judge.
      { key: 'stack/front', views: ['stack'], selector: '[data-slot=toast]', index: 0, accept: ['height', 'radius', 'color.border', 'color.foreground', 'padding', 'gap'] },
      { key: 'stack/back', views: ['stack'], selector: '[data-slot=toast]', index: 1, accept: ['height', 'radius', 'color.border', 'color.foreground', 'padding', 'gap'] },
    ],
    // The pointer over the card is the state where the reference reveals its
    // close. It does not survive into the `-changed` images — the run parks the
    // pointer before the shot — so the hovered state is kept by the lane probe
    // and the difference is recorded as the close's own row above.
    change: [['hover', '[data-slot=toast]', 0]],
  },
};

export default suite;
