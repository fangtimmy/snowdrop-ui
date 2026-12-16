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
  tabs: {
    title: '标签页与分段控制',
    components: ['tabs'],
    height: 260,
    // Three shapes, because the two libraries do not divide them the same way:
    // an underline bar, a filled pill track, and the segmented control. HeroUI
    // has no segmented control — its filled tab track is that shape — so the
    // `segmented` view compares one reference with our other component.
    views: ['underline', 'pill', 'segmented'],
    fixtures: { hero: 'tabs.jsx', ours: 'tabs.jsx' },
    ready: '[role=tablist], [role=radiogroup]',
    probes: [
      // The box the labels sit in. HeroUI paints the surface on
      // `tabs-list-container` and keeps the 4px inset on the inner `tabs-list`;
      // ours is one node carrying both, so the inset is the same fact one node
      // in — the item sits 4px from the track edge on both sides. Only the pill
      // shapes carry the inset, so only they accept the padding.
      { key: 'track', views: ['underline'],
        selector: { hero: '[data-slot=tabs-list-container]', ours: '[data-slot=tabs-list]' }, accept: ['width'] },
      { key: 'track', views: ['pill'],
        selector: { hero: '[data-slot=tabs-list-container]', ours: '[data-slot=tabs-list]' }, accept: ['padding', 'width'] },
      { key: 'track', views: ['segmented'],
        selector: { hero: '[data-slot=tabs-list-container]', ours: '[data-slot=segmented-control]' }, accept: ['padding', 'width'] },
      // The selected label's own box. The reference paints the selected pill on
      // the indicator behind the tab, so its tab fills nothing and casts no
      // shadow; ours paints the pill on the tab itself, which is the same
      // rectangle with the same shadow one node in. HeroUI marks selection with
      // aria-selected, the SDK with data-selected.
      { key: 'tab/selected', views: ['underline'],
        selector: { hero: '[role=tab][aria-selected=true]', ours: '[role=tab][data-selected]' }, accept: ['width'] },
      { key: 'tab/selected', views: ['pill'],
        selector: { hero: '[role=tab][aria-selected=true]', ours: '[role=tab][data-selected]' },
        accept: ['color.background', 'shadow', 'width'] },
      { key: 'tab/unselected', views: ['underline', 'pill'],
        selector: { hero: '[role=tab][aria-selected=false]', ours: '[role=tab]:not([data-selected])' }, index: 1, accept: ['width'] },
      // The line under the selected tab: 2px, the accent, the tab's width, and
      // the same y on both sides (54 in the 1200 run, tab bottom less 2). It
      // draws no text, so the font it inherits from the node it happens to sit
      // in — inside the tab in the reference, beside it here — is not a fact.
      // Its box-shadow in the reference is five 0-alpha layers that draw
      // nothing, so the shadow comparison has nothing to compare.
      { key: 'indicator', views: ['underline'], selector: '[data-slot=tabs-indicator]',
        accept: ['shadow', 'font.size', 'font.weight', 'font.lineHeight', 'width'] },
      // HeroUI paints the whole pill on the indicator; ours hides it in the pill
      // view and fills the tab instead, so the pill is measured as `tab/selected`
      // there. Same rectangle, one node in.
      //
      // The panel's padding is accepted because the copy's first line starts at
      // the same y on both sides: the reference reaches 16 with 8 of padding in
      // the panel plus 8 of flex gap on the tabs, we reach it with 16 of panel
      // padding. The inline 8 it adds has no counterpart here — our panel is the
      // content column, so its copy lines up with the list's own edge.
      { key: 'panel', views: ['underline', 'pill'],
        selector: { hero: '[role=tabpanel]:not([hidden])', ours: '[data-slot=tabs-panel][data-selected]' },
        accept: ['padding', 'height', 'font.size'] },
      // Width and type-scale differences all follow one decision: HeroUI's
      // base text is 16 and its tabs are `w-full` (three labels share the row
      // equally, 100 each); ours is a 14 body with tabs as wide as their label
      // (60), because a tab row in a page column must not become three equal
      // thirds and a long set has to scroll rather than squash. The panel is
      // therefore 14 too and 4 lower — the same rectangle one type step down.
      // Radius, gap and the bar's own fill are the system's control ladder
      // against the reference's floating pill; the pair crop is where that is
      // read, and the states below are what the suite actually guards.

      // The segmented control: a track, a checked item, an unchecked item and the
      // thumb the reference calls an indicator. HeroUI's tabs are its stand-in,
      // so its items are tabs and its thumb is the tab indicator.
      { key: 'item/checked', views: ['segmented'],
        selector: { hero: '[role=tab][aria-selected=true]', ours: '[role=radio][data-checked]' }, accept: ['width'] },
      { key: 'item/unchecked', views: ['segmented'],
        selector: { hero: '[role=tab][aria-selected=false]', ours: '[role=radio][data-unchecked]' }, index: 0, accept: ['width'] },
      { key: 'indicator', views: ['segmented'],
        selector: { hero: '[data-slot=tabs-indicator]', ours: '[data-slot=segmented-control-indicator]' },
        accept: ['font.size', 'font.weight', 'font.lineHeight', 'width'] },
    ],
    // The second label, so the -changed sheet shows the indicator moved and the
    // second panel's copy.
    change: [['click', '[role=tab], [role=radio]', 1]],
  },
};

export default suite;
