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

// The reference nests a track inside a labelled slider row and gives the row no
// channel attribute, so its fixture marks the two rows (`data-probe`). Ours is
// the track itself and already says which channel it edits.
const hueTrack = { hero: '[data-probe=hue] [data-slot=color-slider-track]', ours: '[data-slot=color-picker-slider][data-channel=hue]' };
const hueThumb = { hero: '[data-probe=hue] [data-slot=color-slider-thumb]', ours: '[data-channel=hue] [data-slot=color-picker-slider-thumb]' };
const alphaThumb = { hero: '[data-probe=alpha] [data-slot=color-slider-thumb]', ours: '[data-channel=alpha] [data-slot=color-picker-slider-thumb]' };

// Where a part paints its own inset with a border (the reference's handle is a
// 3px white border around a coloured core) and ours paints the same inset with
// an inset shadow, the border is a fact about the node, not about the picture:
// the 2× crop is what shows the rim, the probe can only read the declaration.
const insetDifference = ['padding', 'borderWidth', 'color.background', 'color.border'];
// The handle and the preset are one element here and two on the reference side:
// the reference fills an inner swatch and rings it with the item's border, we
// fill the element itself. Same picture, one node.
const oneNodeFill = ['color.background', 'color.border', 'borderWidth'];

const suite = {
  color: {
    components: ['color-picker'],
    title: '取色器',
    // Tall enough for the open panel plus the rhythm above and below it.
    height: 820,
    // The four segments a picker is judged by: the collapsed row, the open
    // panel, the preset grid alone, and the picker disabled.
    views: ['trigger', 'panel', 'swatches', 'disabled'],
    fixtures: { hero: 'color.jsx', ours: 'color.jsx' },
    probes: [
      // (a) The collapsed row. Snowdrop has no trigger part, so the row it does
      // have — the chip and the hex digits in one field — is compared with
      // HeroUI's `ColorField`, which is the same row in a form. HeroUI's trigger
      // button has no counterpart and is only in the image.
      // The reference pads the input and gives its prefix a start margin; we pad
      // the group and let the two parts sit inside it. Same 36 box, different
      // node carrying the inset.
      // At 390 the field takes this library's 40/16 touch rung so iOS does not
      // zoom the input; the reference keeps 36/14 and lets the page scale.
      { key: 'row/field', views: ['trigger'], selector: { hero: '[data-slot=color-input-group]', ours: '.input-group' }, accept: ['padding', 'height', 'font.size'] },
      // The field's own chip, not the trigger's 16 unit one, which has nothing
      // to be compared with. 20 against 32 and a rounded square against a
      // circle: the chip inside a 36 field is a mark beside the digits, not a
      // display swatch, so it is icon-sized and takes the control radius.
      { key: 'row/chip', views: ['trigger'], selector: { hero: '[data-slot=color-input-group] [data-slot=color-swatch]', ours: '[data-slot=color-picker-swatch]' }, accept: ['width', 'height', 'radius', 'font.size', ...oneNodeFill] },
      // The input is a box inside the field on both sides; the field is the
      // probe above. What this one is for is the digits: family, size, weight.
      { key: 'row/input', views: ['trigger'], selector: { hero: '[data-slot=color-input-group-input]', ours: '[data-slot=color-picker-input]' }, accept: ['width', 'height', 'padding', 'radius'] },

      // (b) The open panel. The reference's panel is its popover element
      // (surface, 8/8/12 padding, 20 radius, 12 gap, and 256 for the 240 of
      // content every probe below measures); ours is that content, and the
      // popover around it draws the surface. Height lands within 4.
      { key: 'panel/surface', views: ['panel', 'disabled'], selector: { hero: '.color-picker__popover', ours: '[data-slot=color-picker]' }, accept: ['width', 'height', 'padding', 'radius', 'color.background'] },
      // The reference caps the plate at 224 even when its column is wider; we
      // let it fill the 240 column. The plate's colour arrives as a background
      // colour plus two gradient images on the reference side and as one
      // gradient image here: the crop shows the same plate, the probe can only
      // read `background-color`.
      { key: 'panel/area', views: ['panel', 'disabled'], selector: { hero: '[data-slot=color-area]', ours: '[data-slot=color-picker-area]' }, accept: ['width', 'height', 'color.background'] },
      // 16 across on both sides; the 3 rim is a border there and an inset shadow
      // here.
      { key: 'panel/area-thumb', views: ['panel', 'disabled'], selector: { hero: '[data-slot=color-area-thumb]', ours: '[data-slot=color-picker-area-thumb]' }, accept: insetDifference },
      // Both bars paint the same 240: the reference splits it into a 220 travel
      // box (hence `width` and its 0 radius) with a 10 cap at each end, we keep
      // one 240 rail with a pill radius and move the handle inside it.
      { key: 'panel/hue-track', views: ['panel', 'disabled'], selector: hueTrack, accept: ['width', 'radius'] },
      // The reference's handle is a 16 disc; ours is the 28 × 20 capsule the
      // slider uses, so a channel bar and a value slider are dragged by the same
      // object. Its core is a hole onto the bar here and a painted channel value
      // there — the picture is the same colour, without a second copy of it.
      { key: 'panel/hue-thumb', views: ['panel', 'disabled'], selector: hueThumb, accept: ['width', 'height', ...insetDifference] },
      { key: 'panel/alpha-thumb', views: ['panel', 'disabled'], selector: alphaThumb, accept: ['width', 'height', ...insetDifference] },
      // Same 36 field, same padding difference as the collapsed row.
      // Same touch rung as the trigger's field: 40/16 at 390 against 36/14.
      { key: 'panel/field', views: ['panel', 'disabled'], selector: { hero: '[data-slot=color-input-group]', ours: '.input-group' }, accept: ['padding', 'height', 'font.size'] },
      { key: 'panel/grid', views: ['panel', 'swatches', 'disabled'], selector: { hero: '[data-slot=color-swatch-picker]', ours: '[data-slot=color-picker-swatches]' } },
      // 32 on both sides, two rows of six and two: the same ladder and the same
      // wrap. The reference's chip is a circle; ours is a 12 rounded square, the
      // plate's radius at chip size.
      { key: 'panel/chip', views: ['panel', 'swatches', 'disabled'], selector: { hero: '[data-slot=color-swatch-picker-item]', ours: '[data-slot=color-picker-swatch-item]' }, accept: ['radius', ...oneNodeFill] },
      // The selected chip carries the whole question: a mark that has to read on
      // any fill in both themes. The reference answers it with a ring, a gap, a
      // shrunken swatch and a tick whose tone it computes from the colour's
      // luminance; we keep the tick and give it a halo in the text tone, which
      // is the same guarantee without the script. The ring, gap and shrink are
      // why its radius and fill differ from ours here.
      { key: 'panel/chip-selected', views: ['panel', 'swatches', 'disabled'], selector: { hero: '[data-slot=color-swatch-picker-item][data-selected=true]', ours: '[data-slot=color-picker-swatch-item][data-selected]' }, accept: ['radius', ...oneNodeFill] },
    ],
    // Keyboard focus on the hue thumb, in the two views that have one: the one
    // state where the two differ on purpose (a ring outside vs a line inside the
    // handle). The reference's thumb is not a focusable node, so the step says so
    // instead of failing quietly and photographing an unfocused thumb twice.
    change: [['focus', hueThumb, undefined, { views: ['panel', 'disabled'], only: 'ours' }]],
  },
};

export default suite;
