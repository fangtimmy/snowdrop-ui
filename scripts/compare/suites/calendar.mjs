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
  calendar: {
    components: ['calendar'],
    title: '日历',
    height: 420,
    fixtures: { hero: 'calendar.jsx', ours: 'calendar.jsx' },
    probes: [
      // The grid box. Both grids are the same table painted as a 7-column grid
      // with the same 42 cells in the same order — November 2026, Monday first,
      // 2026-10-26 through 2026-12-06 — so its width is where the day size shows.
      // 34 + a 2 gap on our side and 36 + no gap on the reference give the same
      // 36 a row; the grid is 2 narrower because six days sit 2 inside their track.
      { key: 'calendar/grid', selector: '[data-slot=calendar-grid]', accept: ['height'] },
      // The reference's heading is `flex-1` between two 24 steps; ours is the
      // middle track between two 32 steps. The text inside is the same 14/500.
      { key: 'calendar/heading', selector: '[data-slot=calendar-heading]', accept: ['width'] },
      // One step button. HeroUI's 24 is the hit-area floor; ours is the action
      // ladder's sm (32), and a 32 box clamps to a 16 capsule where a 24 box
      // clamps to 12. Both are half their box. An icon-only button's own font
      // size is not a design fact, so it is not compared.
      {
        key: 'calendar/step',
        selector: { hero: '[data-slot=calendar-nav-button]', ours: '[data-slot=calendar-previous]' },
        index: 0,
        accept: ['width', 'height', 'radius', 'padding', 'font.size', 'font.weight'],
      },
      // A weekday header: `th[scope=col]` on both sides. Our line box is 18
      // against the reference's 16 — this library's 12px captions keep a 1.5
      // line — and the 8 below it is the same band on both sides.
      { key: 'calendar/weekday', selector: { hero: '[data-slot=calendar-header-cell]', ours: '[data-slot=calendar-weekday]' }, index: 0, accept: ['height'] },
      // 2026-11-11, a Wednesday with no state on it. The fourth cell of the
      // third week is the same date on both sides because both grids hold the
      // same 42 cells; naming it by index keeps the probe off the states below.
      // The painted day box is the cell itself on our side and a div inside the
      // td on HeroUI's side (`.calendar__cell`); the `td` there only positions it.
      // Height follows the width: 34 and 36 with 2 and 0 between them.
      { key: 'calendar/day', selector: { hero: '[data-slot=calendar-cell]', ours: '[data-slot=calendar-day]' }, index: 16, accept: ['height'] },
      { key: 'calendar/day/selected', selector: { hero: '[data-slot=calendar-cell][data-selected]', ours: '[data-slot=calendar-day][data-selected]' }, accept: ['height'] },
      { key: 'calendar/day/today', selector: { hero: '[data-slot=calendar-cell][data-today]', ours: '[data-slot=calendar-day][data-today]' }, accept: ['height'] },
      // The first cell of the grid, 2026-10-26: a day of the month before.
      { key: 'calendar/day/outside', selector: { hero: '[data-slot=calendar-cell][data-outside-month]', ours: '[data-slot=calendar-day][data-outside]' }, index: 0, accept: ['height'] },
      // 2026-11-07, a closed Saturday inside the month. The reference spells the
      // same state `data-unavailable`, and its own outside days also carry
      // `data-disabled`, so the probe asks for an in-month closed day on both.
      {
        key: 'calendar/day/unavailable',
        selector: { hero: '[data-slot=calendar-cell][data-unavailable]:not([data-outside-month])', ours: '[data-slot=calendar-day][data-unavailable]:not([data-outside])' },
        accept: ['height'],
      },
    ],
    // Keyboard focus on the selected day, then the pointer on a plain one: the
    // two states where a ring outside and a line inside are a known difference.
    change: [
      ['focus', { hero: '[data-slot=calendar-cell][data-selected]', ours: '[data-slot=calendar-day][data-selected]' }],
      ['hover', { hero: '[data-slot=calendar-cell]', ours: '[data-slot=calendar-day]' }, 16],
    ],
  },
};

export default suite;
