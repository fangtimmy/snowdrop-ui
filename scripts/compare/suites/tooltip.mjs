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
  tooltip: {
    components: ['tooltip'],
    title: '工具提示',
    // Room for four bubbles around their triggers, and for a three-line one.
    height: 620,
    // Two sides of the same question: where the bubble lands, and what it does
    // when the copy is longer than one line. The third view is a trigger that
    // cannot be pressed — its hint is the only thing that tells a pointer user
    // why, so it must still appear.
    views: ['sides', 'long', 'hold'],
    fixtures: { hero: 'tooltip.jsx', ours: 'tooltip.jsx' },
    // Both fixtures open every bubble with `defaultOpen`. There is no click to
    // make: a tooltip opens on hover or focus, and a screenshot of a closed one
    // shows an empty page. This is the state, not a convenience.
    ready: '[role=tooltip]',
    // The bubbles are portalled out of `main`, so the pair image is the stage the
    // fixture draws for them to be painted over: every trigger, its bubble, and
    // the gap between them, at 2×, without the 1200-wide page around it.
    pair: '#stage',
    probes: [
      // Named by their own words: an index would depend on the portalled order,
      // which neither side promises.
      { key: 'tooltip/top', views: ['sides'], role: 'tooltip', name: '⌘N · 新建项目' },
      { key: 'tooltip/left', views: ['sides'], role: 'tooltip', name: '导出为 CSV' },
      { key: 'tooltip/right', views: ['sides'], role: 'tooltip', name: '⌘K · 命令面板' },
      { key: 'tooltip/bottom', views: ['sides'], role: 'tooltip', name: '⌘B · 折叠导航' },
      // Copy that has to wrap: a sentence, and a path with no break opportunity.
      { key: 'tooltip/wrap', views: ['long'], role: 'tooltip', name: '这条规则作用于「设计系统」下的全部 12 个项目：成员目录、计费后台和发布面板会在下次发布后一起更新，已经归档的项目不受影响。' },
      { key: 'tooltip/token', views: ['long'], role: 'tooltip', name: 'audit-log-2026-11-12-members-csv-全部成员导出-含已离场成员.csv' },
      // The disabled-looking trigger is `aria-disabled` on both sides, so the
      // hint can still be reached. HeroUI's trigger wrapper is itself a
      // `role=button`, so the button is named by its slot rather than by role.
      { key: 'trigger/hold', views: ['hold'], selector: { hero: '[data-slot=tooltip-trigger] [data-slot=button]', ours: '[data-slot=tooltip-trigger]' } },
      { key: 'tooltip/hold', views: ['hold'], role: 'tooltip', name: '归档后 30 天内可以从回收站恢复。' },
    ],
  },
};

export default suite;
