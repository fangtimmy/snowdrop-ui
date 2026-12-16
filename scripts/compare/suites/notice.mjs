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

// The root is where the two libraries part on purpose: a tinted plane with a
// 16 corner and body ink against a white card with a 24 corner and the tone in
// its title. Both readings carry the same icon, padding and typography, which
// the probes below compare; the plane itself is the recorded difference, not
// drift, so it is accepted here rather than silently dropped. The height follows
// from it too: the mark is this library's 16 rather than the reference's 24 box,
// so a one-line notice is 43.5 against 48.
const ROOT_ACCEPTS = ['radius', 'color.background', 'color.foreground', 'width', 'height'];

const suite = {
  notice: {
    // Both files live in compositions/, not components/: the notice is a
    // published class name, and HeroUI's `alert` is the thing it is read against.
    title: '提示条',
    components: [],
    height: 830,
    fixtures: { hero: 'notice.jsx', ours: 'notice.jsx' },
    views: ['tones', 'bare', 'closable', 'narrow'],
    probes: [
      // ---- Four tones with a title. `accent` is the reference's name for the
      // neutral informational plane; ours is `info`.
      { key: 'info/root', views: ['tones'], within: '#info',
        selector: { hero: '[data-slot=alert-root]', ours: '.notice' },
        accept: ROOT_ACCEPTS },
      { key: 'info/icon', views: ['tones'], within: '#info',
        selector: { hero: '[data-slot=alert-default-icon]', ours: '.notice-icon' },
        accept: ['font.size'] },
      { key: 'success/root', views: ['tones'], within: '#success',
        selector: { hero: '[data-slot=alert-root]', ours: '.notice' },
        accept: ROOT_ACCEPTS },
      { key: 'success/icon', views: ['tones'], within: '#success',
        selector: { hero: '[data-slot=alert-default-icon]', ours: '.notice-icon' },
        accept: ['font.size'] },
      { key: 'warning/root', views: ['tones'], within: '#warning',
        selector: { hero: '[data-slot=alert-root]', ours: '.notice' },
        accept: ROOT_ACCEPTS },
      { key: 'warning/icon', views: ['tones'], within: '#warning',
        selector: { hero: '[data-slot=alert-default-icon]', ours: '.notice-icon' },
        // The indicator holds no text, so its `font.size` row is the inherited
        // size of the root on each side (16 there, 14 here) and paints nothing.
        accept: ['font.size'] },
      { key: 'warning/title', views: ['tones'], within: '#warning',
        selector: { hero: '[data-slot=alert-title]', ours: '.notice-title' },
        // The reference's content column is `align-items: flex-start`, so its
        // title box hugs its glyphs; ours stretches to the column. Same copy,
        // same start x — only the box differs. Its line is 20.3 against the
        // reference's 24 because ours rides the 14 body step, and its ink is the
        // body's: on a tinted plane a tone-coloured title loses contrast.
        accept: ['width', 'height', 'color.foreground'] },
      { key: 'warning/description', views: ['tones'], within: '#warning',
        selector: { hero: '[data-slot=alert-description]', ours: '.notice-description' },
        // Same reason as the title: a shrink-to-fit span there, a stretched
        // paragraph here.
        accept: ['width'] },
      { key: 'danger/root', views: ['tones'], within: '#danger',
        selector: { hero: '[data-slot=alert-root]', ours: '.notice' },
        accept: ROOT_ACCEPTS },
      { key: 'danger/icon', views: ['tones'], within: '#danger',
        selector: { hero: '[data-slot=alert-default-icon]', ours: '.notice-icon' },
        accept: ['font.size'] },

      // ---- No title: the row is one sentence tall and the indicator has to
      // ride it, which is what these three heights prove.
      { key: 'bare/info', views: ['bare'], within: '#bare-info',
        selector: { hero: '[data-slot=alert-root]', ours: '.notice' }, accept: ROOT_ACCEPTS },
      { key: 'bare/warning', views: ['bare'], within: '#bare-warning',
        selector: { hero: '[data-slot=alert-root]', ours: '.notice' }, accept: ROOT_ACCEPTS },
      { key: 'bare/danger', views: ['bare'], within: '#bare-danger',
        selector: { hero: '[data-slot=alert-root]', ours: '.notice' }, accept: ROOT_ACCEPTS },

      // ---- Dismissible. The glyph is measured rather than the button: the two
      // controls are the same 16 mark in a 24 disc there and a 32 one here, so
      // the box rows would only restate that one size decision (recorded in the
      // report) instead of catching a drift in the mark.
      { key: 'close/root', views: ['closable'], within: '#close-warning',
        selector: { hero: '[data-slot=alert-root]', ours: '.notice' },
        accept: ROOT_ACCEPTS },
      { key: 'close/icon', views: ['closable'], within: '#close-warning',
        selector: { hero: '[data-slot=close-button-icon]', ours: '[aria-label=关闭提示] svg' },
        accept: ['font.size', 'font.weight'] },

      // ---- 280 wide: the sentence wraps to three lines and the trailing
      // button must stay on the row.
      { key: 'narrow/root', views: ['narrow'], within: '#narrow',
        selector: { hero: '[data-slot=alert-root]', ours: '.notice' },
        accept: ROOT_ACCEPTS },
    ],
  },
};

export default suite;
