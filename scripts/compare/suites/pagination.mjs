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
  pagination: {
    components: ['pagination'],
    title: '分页',
    height: 260,
    fixtures: { hero: 'pagination.jsx', ours: 'pagination.jsx' },
    probes: [
      // HeroUI nests a content list inside a flex column root with a summary
      // slot; ours is the list itself. The row of discs is the shared part. The
      // row is 7px narrower on our side: a step is the same disc as a page
      // number (32 on the desktop rung), while the reference gives its steps
      // 36px with a 16px chevron.
      { key: 'list', selector: { hero: '[data-slot=pagination-content]', ours: '[data-slot=pagination-list]' },
        accept: ['width'] },
      // A page that is not the current one: the fill, the ink and the box.
      // Our disc is a minimum width plus an inset (so three digits grow into a
       // pill); HeroUI fixes the width and keeps the inset at zero.
       { key: 'item', selector: { hero: '[data-slot=pagination-link]:not([data-active])', ours: '[data-slot=pagination-link]:not([data-current])' }, accept: ['padding'] },
      // The current page keeps the neutral position marker the sidebar uses
      // (--color-current, a 12% ink over the card) instead of the reference's
      // solid grey fill: same idea, one step lighter in the crop.
      { key: 'item/current', selector: { hero: '[data-slot=pagination-link][data-active]', ours: '[data-slot=pagination-link][data-current]' },
        accept: ['color.background', 'padding'] },
      // At page 1 the previous step does nothing. It has to stay where it is and
      // read as unavailable, without a press.
      { key: 'step/previous', within: 'nav[aria-label="审计日志分页，当前在第 1 页"]', selector: '[data-slot=pagination-previous]' },
      // Our muted is deliberately darker than HeroUI's for 12-13px copy.
      { key: 'ellipsis', selector: '[data-slot=pagination-ellipsis]', accept: ['color.foreground'] },
    ],
    change: [['hover', { hero: '[data-slot=pagination-link]:not([data-active])', ours: '[data-slot=pagination-link]:not([data-current])' }, 1]],
  },
};

export default suite;
