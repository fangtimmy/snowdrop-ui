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
  popover: {
    components: ['popover'],
    title: '弹出面板',
    // The panel hangs under its trigger with room to grow downward, and the long
    // view needs room for a wrapped sentence as well.
    height: 560,
    // Three questions: a panel that names itself and carries two answers, a
    // narrow trigger whose panel is not the anchor's width, and the same panel
    // with copy long enough that a width cap decides whether it wraps or grows.
    views: ['panel', 'narrow', 'long'],
    fixtures: { hero: 'popover.jsx', ours: 'popover.jsx' },
    // Both sides press the real trigger. HeroUI puts the button inside its
    // trigger wrapper, ours is the wrapper, so each step names its own node.
    open: [['click', { hero: '#panel [data-slot=popover-trigger] button', ours: '#panel [data-slot=popover-trigger]' }, 0]],
    opened: '[role=dialog]',
    // The panel is portalled out of `main`; the pair image is the panel itself.
    pair: '[role=dialog]',
    probes: [
      // The painted box. HeroUI draws the surface and its 16 inset on two nodes
      // (`.popover` has no padding, `.popover__dialog` has it); we draw one, so
      // the surface probe accepts the padding the reference keeps one level in,
      // and the height that our 1px surface line adds to every edge.
      { key: 'panel/surface', views: ['panel'], selector: { hero: '.popover', ours: '[data-slot=popover-content]' }, accept: ['padding', 'height'] },
      // The same box seen as the text column: padding is the fact here, and the
      // radius belongs one level out on the reference's side. The fill is one
      // level out too, so the reference's dialog node is transparent — measured,
      // seen in the crop, and a fact about its split rather than about the paint.
      {
        key: 'panel/inset',
        views: ['panel'],
        selector: { hero: '[data-slot=popover-dialog]', ours: '[data-slot=popover-content]' },
        accept: ['radius', 'color.background', 'height'],
      },
      { key: 'panel/title', views: ['panel'], selector: { hero: '[slot=title]', ours: '[data-slot=popover-title]' } },
      // 18.6 against 16 is the line this library's 13px step keeps (1.43), not a
      // different paragraph: the font size and both weights match.
      { key: 'panel/description', views: ['panel'], selector: { hero: '.description', ours: '[data-slot=popover-description]' }, accept: ['height'] },
      // The narrow panel is content-driven on both sides and the anchor does not
      // pinch it — that is the claim. It lands 20 wider for us because the
      // sentence under the title is 13 in this system and 12 in the reference's
      // `.description`, and the panel is exactly as wide as that line. Width is
      // accepted here for that reason, not because the boxes agree.
      { key: 'panel/surface', views: ['narrow'], selector: { hero: '.popover', ours: '[data-slot=popover-content]' }, accept: ['padding', 'height', 'width'] },
      {
        key: 'panel/inset',
        views: ['narrow'],
        selector: { hero: '[data-slot=popover-dialog]', ours: '[data-slot=popover-content]' },
        accept: ['radius', 'color.background', 'height', 'width'],
      },
      { key: 'panel/title', views: ['narrow'], selector: { hero: '[slot=title]', ours: '[data-slot=popover-title]' }, accept: ['width'] },
      { key: 'panel/description', views: ['narrow'], selector: { hero: '.description', ours: '[data-slot=popover-description]' }, accept: ['width', 'height'] },
      // The long sentence is where the two answers differ on purpose: the
      // reference has no width cap, so it draws a 928 wide panel for this copy,
      // and ours wraps at 320. Accepted here and recorded in the parity notes,
      // because the height and width of that panel *are* the difference.
      {
        key: 'panel/description',
        views: ['long'],
        selector: { hero: '.description', ours: '[data-slot=popover-description]' },
        accept: ['width', 'height'],
      },
      { key: 'panel/surface', views: ['long'], selector: { hero: '.popover', ours: '[data-slot=popover-content]' }, accept: ['padding', 'width', 'height'] },
      // The answers are the button family, already compared on their own; here
      // they prove the row under the copy kept its rhythm and the panel did not
      // squeeze either of them.
      { key: 'action/dense', views: ['panel'], role: 'button', name: '紧凑行高' },
      // Below 48rem the reference's buttons take its 40 rung; ours keep the
      // 36 action rung every button in this library uses. The controls suite
      // carries the same row, so it is a system decision, not the popover's.
      { key: 'action/done', views: ['panel'], role: 'button', name: '完成', accept: ['height'] },
      { key: 'action/cancel', views: ['narrow', 'long'], role: 'button', name: '取消', accept: ['height'] },
      { key: 'action/export', views: ['narrow', 'long'], role: 'button', name: '开始导出', accept: ['height'] },
    ],
    // The state after the panel is open: the deciding answer under the pointer.
    // The last button in the panel is that answer in all three views, which a
    // name lookup would not be (the narrow and long panels say 开始导出).
    change: [['hover', '[role=dialog] button:last-of-type']],
  },
};

export default suite;
