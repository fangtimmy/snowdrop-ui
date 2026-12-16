/**
 * What the comparison renders, and what it measures.
 *
 * A suite pairs one HeroUI fixture with one Snowdrop fixture: same copy, fonts,
 * viewport and theme. The probes are the contract between the two documents —
 * they name a part by role and accessible name, or by a selector when the
 * reference has no role, so the same list measures both sides.
 *
 * A family with no suite is reported as missing, never as passing.
 *
 * menubar: HeroUI 3.2.9 has no menubar and no navigation menu. Both fixtures are
 * compositions of the reference primitives — a Toolbar of three Dropdowns, and
 * three Popovers holding a link list — so this suite compares the trigger, panel
 * and row geometry a menubar would be built from, not a HeroUI component. The
 * composed parts are named in the comments below; do not read the sheet as
 * "HeroUI ships this".
 *
 * Two views, one file: the same pair of fixtures draws both, so the copy and the
 * open item are shared by construction rather than by two documents agreeing.
 */

const suite = {
  menubar: {
    title: '菜单栏与导航菜单',
    components: ['menubar', 'navigation-menu'],
    height: 400,
    views: ['menubar', 'navigation'],
    fixtures: { hero: 'menubar.jsx', ours: 'menubar.jsx' },
    ready: 'main > *',
    // Both sides mount with their second item's menu open (`defaultOpen`), so
    // there is no open step; a panel that failed to open shows up as a probe
    // that cannot resolve, which fails the run.
    probes: [
      // The bar itself is composition on the HeroUI side (Toolbar isAttached:
      // one surface, its own inset), which is why the row is measured rather
      // than accepted as a HeroUI component's own geometry.
      //
      // What is accepted here is not drift but a different reading of the same
      // chrome: the reference floats a white 20-radius pill with 8 between its
      // triggers; ours is a compact band (a system control's 12, triggers 8,
      // 2 between them, a subtle fill) because it sits inside a window header
      // in this library's pages, already padded by its own triggers. The row
      // crop shows both readings side by side; what the suite guards below is
      // the row, the open state and the panel, not the pill.
      { key: 'bar', views: ['menubar'], selector: { hero: '[role=toolbar]', ours: '[data-slot=menubar]' },
        accept: ['width', 'radius', 'gap', 'color.background'] },
      // Triggers are matched by selector: a menubar trigger is a `menuitem` on
      // our side (it is an item of the bar) and a plain button in HeroUI's
      // composed row, so the role a name match would need is not shared.
      { key: 'bar-trigger', views: ['menubar'], selector: { hero: '[role=toolbar] button', ours: '[data-slot=menubar] [data-slot=menu-trigger]' }, index: 0,
        accept: ['width', 'radius'] },
      // The open one carries the pressed-in fill, so it is measured apart from
      // the closed triggers: a state that differs is not a geometry difference.
      // The fill itself is our `--color-current` wash against the reference's
      // `--color-default`; both are the system's "under the pointer or open"
      // tone, one step apart in chroma.
      { key: 'bar-trigger/open', views: ['menubar'], selector: { hero: '[role=toolbar] button', ours: '[data-slot=menubar] [data-slot=menu-trigger]' }, index: 1,
        accept: ['width', 'radius', 'color.background'] },
      // The painted surface on both sides. The inset sits on a different node:
      // HeroUI pads the menu inside the popover ([role=menu], 4), we pad the
      // menu content itself (5 + its own 1px border). The row crop and the row
      // probes are where the inset is read.
      { key: 'panel', views: ['menubar'], selector: { hero: '[data-slot=dropdown-popover]', ours: '[data-slot=menu-content]' }, accept: ['padding'] },
      // Rows by position: a name match would depend on how each side composes
      // the label and the shortcut into the row.
      { key: 'item/disabled', views: ['menubar'], within: '[role=menu]', selector: '[data-slot=menu-item]', index: 0 },
      { key: 'item/shortcut', views: ['menubar'], within: '[role=menu]', selector: '[data-slot=menu-item]', index: 1 },

      // Navigation: the landmark row, a closed trigger, the panel, and one row
      // in it. HeroUI's panel row has no primitive of its own — the reference
      // puts a Link in a menu-sized row — so the row's inset is the
      // composition's, and only its box and type are read here.
      // The hero side composes the row, so the row's own `gap` is a fact only on
      // the list: our landmark has no gap, its list does.
      { key: 'nav', views: ['navigation'], selector: { hero: '[data-compare=nav]', ours: '[data-slot=navigation-menu-list]' }, accept: ['width'] },
      // 12 of inline padding against 16, and a control radius against the
      // reference's 18: the nav row is the same control as the bar above it.
      { key: 'nav-trigger', views: ['navigation'], role: 'button', name: '资源', accept: ['width', 'radius', 'padding'] },
      // The panel is as wide as its widest link, and the links are shorter
      // words here; width is therefore a content fact, probed on the row below.
      // Height is 10 more over three rows: each row's description sits on this
      // library's 13px line (18) where the reference keeps its 16, and the panel
      // adds a 1px rim the reference paints on the popover instead.
      { key: 'nav-panel', views: ['navigation'], selector: { hero: '.popover', ours: '[data-slot=navigation-menu-viewport]' }, accept: ['width', 'height'] },
      // `within` is one selector for both sides, so it lists both surfaces.
      // A row is as wide as its panel, and the panel's width is probed above,
      // so the row's width carries no second fact.
      { key: 'nav-link', views: ['navigation'], within: '[data-slot=navigation-menu-viewport], .popover',
        selector: { hero: '[data-slot=link]', ours: '[data-slot=navigation-menu-link]' }, index: 0, accept: ['width'] },
    ],
    // No `change` step: run.mjs parks the pointer at 0,0 before the screenshot,
    // so no :hover survives into a `-changed` image. The hovered row and trigger
    // are measured by the probe instead (see the report's numbers), and a
    // `-changed` sheet that shows the resting state would be false evidence.
  },
};

export default suite;
