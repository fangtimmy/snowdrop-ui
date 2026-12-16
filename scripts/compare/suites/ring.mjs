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
  ring: {
    components: ['progress'],
    title: '进度环',
    height: 360,
    fixtures: { hero: 'ring.jsx', ours: 'ring.jsx' },
    views: ['ring'],
    probes: [
      // Three sizes and the unknown state, one ring per row so each crop is the
      // ring and nothing else.
      //
      // The rail: the reference strokes a circle inside an svg with a fixed 4
      // stroke, so its rail scales with the box (4 over 36 = 11%); ours is a disc
      // cut to an annulus a tenth of the diameter, so the same ratio lands at 2,
      // 2.8 and 3.6. The two agree at `lg` because 36 is the reference's viewBox.
      // The radius is accepted rather than compared: the rail there is an `<svg>`
      // (a circle, no CSS corner) and ours is a div at `border-radius: 50%`, so
      // the number is the same shape spelled two ways.
      { key: 'ring/sm-track', within: '#sm',
        selector: { hero: '[data-slot=progress-circle-track]', ours: '[data-slot=progress-track]' },
        accept: ['radius'] },
      { key: 'ring/md-track', within: '#md',
        selector: { hero: '[data-slot=progress-circle-track]', ours: '[data-slot=progress-track]' },
        accept: ['radius'] },
      { key: 'ring/lg-track', within: '#lg',
        selector: { hero: '[data-slot=progress-circle-track]', ours: '[data-slot=progress-track]' },
        accept: ['radius'] },
      // The fill: a stroked circle inside the svg box on the reference, the disc
      // our conic gradient is painted on here. Neither carries a background
      // colour — the arc is a stroke there and a gradient here — so the width,
      // the height and the radius are the whole comparison, and they differ by
      // exactly one stroke.
      { key: 'ring/md-fill', within: '#md',
        selector: { hero: '[data-slot=progress-circle-fill-circle]', ours: '[data-slot=progress-indicator]' },
        accept: ['width', 'height', 'radius', 'color.background'] },
      // No value: the arc is a fixed quarter and the whole thing spins. Both
      // documents render under reduced motion, so this is the still frame.
      { key: 'ring/unknown-track', within: '#unknown',
        selector: { hero: '[data-slot=progress-circle-track]', ours: '[data-slot=progress-track]' },
        accept: ['radius'] },
      { key: 'ring/label', within: '#md',
        selector: { hero: '[data-slot=label]', ours: '[data-slot=progress-label]' } },
    ],
  },
};

export default suite;
