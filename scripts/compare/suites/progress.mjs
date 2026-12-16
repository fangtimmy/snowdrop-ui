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
  progress: {
    title: '进度与度量',
    // Rating is not here: @heroui/react and @heroui/styles 3.2.9 ship no rating
    // component (no module, no stylesheet, no docs page), so there is no
    // reference to place beside ours. It stays in the uncovered list rather than
    // being called aligned on the strength of a picture of one side.
    components: ['progress', 'meter'],
    height: 360,
    fixtures: { hero: 'progress.jsx', ours: 'progress.jsx' },
    views: ['bar', 'ring', 'meter'],
    probes: [
      // ---- Bar: the rail and the fill at one value, the finished colour and
      // the unknown state.
      { key: 'bar/root', views: ['bar'], within: '#upload',
        selector: { hero: '[data-slot=progress-bar]', ours: '[data-slot=progress]' } },
      // Same two captions on both sides; where they live differs (the reference
      // has grid areas, we put them in the published `.spread` row).
      { key: 'bar/label', views: ['bar'], within: '#upload',
        selector: { hero: '[data-slot=label]', ours: '[data-slot=progress-label]' } },
      { key: 'bar/value', views: ['bar'], within: '#upload',
        selector: { hero: '[data-slot=progress-bar-output]', ours: '[data-slot=progress-value]' } },
      { key: 'bar/track', views: ['bar'], within: '#upload',
        selector: { hero: '[data-slot=progress-bar-track]', ours: '[data-slot=progress-track]' } },
      { key: 'bar/fill', views: ['bar'], within: '#upload',
        selector: { hero: '[data-slot=progress-bar-fill]', ours: '[data-slot=progress-indicator]' } },
      // `data-complete` recolours the rail on our side; the reference asks for a
      // colour instead. This row is the one that proves the green.
      { key: 'done/fill', views: ['bar'], within: '#synced',
        selector: { hero: '[data-slot=progress-bar-fill]', ours: '[data-slot=progress-indicator]' } },
      // Unknown progress: the same 40% segment. Both documents render under
      // reduced motion, so this is the still frame of the sweep.
      { key: 'unknown/fill', views: ['bar'], within: '#unknown',
        selector: { hero: '[data-slot=progress-bar-fill]', ours: '[data-slot=progress-indicator]' } },

      // ---- Ring. The reference draws the rail as a stroke inside one svg and
      // fills with a dash array; we mask a disc. The arc is a gradient on the
      // fill's own background, the rail is that disc's background, and neither
      // node has a radius to compare — the roundness is geometry, not a corner.
      // The size is the control ladder: the ring reads `--control-lg` (40) and
      // the reference's default is 28 (`lg` is 36), so the diameters differ by
      // a step of the ladder, not by drift; the 4 stroke over 40 is 10% where
      // 4 over 36 is 11%, which is why the rail reads the same weight. The
      // reference's fill circle is a stroked bbox inside the 28 box; ours is the
      // disc the gradient is painted on.
      { key: 'ring/track', views: ['ring'], within: '#build',
        selector: { hero: '[data-slot=progress-circle-track]', ours: '[data-slot=progress-track]' },
        accept: ['width', 'height', 'radius', 'color.background'] },
      { key: 'ring/fill', views: ['ring'], within: '#build',
        selector: { hero: '[data-slot=progress-circle-fill-circle]', ours: '[data-slot=progress-indicator]' },
        accept: ['width', 'height', 'radius', 'color.background'] },
      { key: 'ring/label', views: ['ring'], within: '#build',
        selector: { hero: '[data-slot=label]', ours: '[data-slot=progress-label]' } },
      { key: 'ring-unknown/track', views: ['ring'], within: '#permissions',
        selector: { hero: '[data-slot=progress-circle-track]', ours: '[data-slot=progress-track]' },
        accept: ['width', 'height', 'radius', 'color.background'] },

      // ---- Meter: the same rail with a label, a reading and a threshold.
      { key: 'meter/root', views: ['meter'], within: '#storage',
        selector: { hero: '[data-slot=meter]', ours: '[data-slot=meter]' } },
      // The reference sets `w-fit` on its label so the box hugs the glyphs; ours
      // is a grid item in the `1fr` column and stretches to it. The copy starts
      // at the same x on both sides, so only the box differs.
      { key: 'meter/label', views: ['meter'], within: '#storage',
        selector: { hero: '[data-slot=label]', ours: '[data-slot=meter-label]' },
        accept: ['width'] },
      { key: 'meter/value', views: ['meter'], within: '#storage',
        selector: { hero: '[data-slot=meter-output]', ours: '[data-slot=meter-value]' } },
      { key: 'meter/track', views: ['meter'], within: '#storage',
        selector: { hero: '[data-slot=meter-track]', ours: '[data-slot=meter-track]' } },
      { key: 'meter/fill', views: ['meter'], within: '#storage',
        selector: { hero: '[data-slot=meter-fill]', ours: '[data-slot=meter-indicator]' } },
      // The threshold: `data-tone` on our side, `color` on the reference's.
      // Warning matches exactly; danger does not, because `--color-danger` is the
      // one semantic red that also has to carry white text at 4.5:1 in light and
      // stay a legible foreground in dark (the reason recorded for the buttons),
      // so the fill is a shade deeper in light and lighter in dark: ΔE 10.2 and
      // 12.8, the only colour difference in this family.
      { key: 'quota/fill', views: ['meter'], within: '#quota',
        selector: { hero: '[data-slot=meter-fill]', ours: '[data-slot=meter-indicator]' } },
      { key: 'shared/fill', views: ['meter'], within: '#shared',
        selector: { hero: '[data-slot=meter-fill]', ours: '[data-slot=meter-indicator]' },
        accept: ['color.background'] },
    ],
  },
};

export default suite;
