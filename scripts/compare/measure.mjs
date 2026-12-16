/**
 * The measurement, run inside each document by Playwright.
 *
 * It is passed as a function so both sides execute the same code. Colours are
 * normalized through a canvas because one stylesheet says oklch and the other
 * says color-mix or rgb for the same pixel.
 *
 * Three corrections make the numbers mean "what a person sees" rather than
 * "what the cascade says":
 *   - a radius is clamped to half the box, so 24px on a 36px pill and 999px on
 *     the same pill are both "capsule";
 *   - padding is reported as the inset from the border box (padding + border),
 *     because one side insets with padding and the other with a transparent
 *     border;
 *   - the border width is multiplied by its own alpha, so an invisible 1px
 *     border is 0, and a foreground is read from the element that actually
 *     holds the text rather than from a wrapper that inherits the default.
 */
export function measureInPage({ probes, side }) {
  const round = (n) => Math.round(n * 100) / 100;
  const pixels = (value) => round(parseFloat(value) || 0);
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const toSrgb = (value) => {
    if (!value || value === 'none') return null;
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = '#000';
    ctx.fillStyle = value;
    ctx.fillRect(0, 0, 1, 1);
    const data = ctx.getImageData(0, 0, 1, 1).data;
    return [data[0], data[1], data[2], round(data[3] / 255)];
  };
  const label = (el) => (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim();
  const pick = (value) => (value && typeof value === 'object' ? value[side] : value);
  // Fonts and colours belong to the element that draws the text, not to the
  // wrapper around it: a panel is 16px while its body copy is 14, and a tablist
  // inherits its label colour rather than setting it.
  const textHost = (el) => {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node.textContent.trim()) return node.parentElement;
    }
    return null;
  };
  const find = (probe) => {
    // Menus, dialogs and popovers are portalled out of the fixture container, so
    // an unscoped probe looks at the whole document.
    const scope = probe.within ? document.querySelector(probe.within) : document.body;
    if (!scope) return null;
    const selector = pick(probe.selector);
    if (selector) {
      const visible = (el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      };
      const found = [...scope.querySelectorAll(selector)].filter((el) => probe.hidden || visible(el))[probe.index ?? 0] ?? null;
      return (probe.closest && found) ? found.closest(pick(probe.closest)) : found;
    }
    return [...scope.querySelectorAll('*')].filter((el) => {
      const role = el.getAttribute('role') || (el.tagName === 'BUTTON' ? 'button' : null);
      const r = el.getBoundingClientRect();
      return role === probe.role && r.width > 0 && r.height > 0 && label(el) === probe.name;
    })[probe.index ?? 0] ?? null;
  };
  const measure = (el, probe) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    const radiusLimit = round(Math.min(r.width, r.height) / 2);
    const border = toSrgb(cs.borderTopColor);
    const host = textHost(el);
    const text = host ? getComputedStyle(host) : cs;
    const borderWidth = round(pixels(cs.borderTopWidth) * (border ? border[3] : 0));
    return {
      box: { width: round(r.width), height: round(r.height) },
      radius: [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius]
        .map((value) => Math.min(pixels(value), radiusLimit)),
      padding: [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft]
        .map((value) => round(pixels(value) + pixels(cs.borderTopWidth))),
      font: { size: pixels(text.fontSize), weight: Number(text.fontWeight), lineHeight: pixels(text.lineHeight) },
      colors: {
        // Some parts paint their fill on a pseudo-element (HeroUI's selected
        // checkbox fills ::before and scales it in); read the layer that shows.
        background: toSrgb(pick(probe.pseudo) ? getComputedStyle(el, pick(probe.pseudo)).backgroundColor : cs.backgroundColor),
        // The element's own fill, whatever it paints on top: only used to tell
        // whether a border is visible against it.
        fill: toSrgb(cs.backgroundColor),
        foreground: host ? toSrgb(text.color) : null,
        border,
      },
      borderWidth,
      rect: { x: round(r.x), y: round(r.y), width: round(r.width), height: round(r.height) },
      gap: cs.gap === 'normal' ? null : cs.gap.split(' ').map(pixels),
      shadow: cs.boxShadow === 'none' ? null : cs.boxShadow.replace(/-?\d+\.\d+px/g, (v) => Math.round(parseFloat(v)) + 'px'),
      text: label(el).slice(0, 40),
    };
  };
  const out = {};
  for (const probe of probes) {
    const el = find(probe);
    out[probe.key] = el ? measure(el, probe) : null;
  }
  return out;
}
