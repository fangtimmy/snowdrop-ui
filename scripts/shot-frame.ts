/**
 * Frames the example on `/shot/<id>` for the card wall.
 *
 * Runs inside the page, so it takes nothing but the DOM. The plate is 720×480;
 * this function lays the example out at a page-like width, measures what it
 * paints (including a popover the example opens, which is out of flow), then
 * scales and centres that box on the plate. It returns what it chose, so the
 * screenshot script can print it when a thumbnail looks wrong.
 *
 * Why measuring: a 32px control left at 1× is a speck once the card shows the
 * plate at a third of its width, and a fixed zoom magnifies a whole panel as
 * eagerly as a button. The card should look like the component, the way a
 * catalogue shows the object and not the page around it.
 */
export interface ShotFrame {
  scale: number;
  width: number;
  height: number;
  layout: number;
}

export function framePlate(): ShotFrame | null {
  const plate = document.querySelector<HTMLElement>('.shot-plate');
  const root = plate?.firstElementChild as HTMLElement | null;
  if (!plate || !root) return null;
  const block = plate.dataset.block === 'true';

  // Out of the page's flow, at a definite width: `max-content` would collapse an
  // auto-fill grid to a single column, and a grid that reflows is exactly what
  // the width search below is looking for.
  root.style.position = 'absolute';
  root.style.inset = '0 auto auto 0';
  root.style.maxBlockSize = block ? '400px' : '';
  root.style.overflow = block ? 'clip' : '';
  root.style.transformOrigin = '0 0';

  const bounds = () => {
    const rect = root.getBoundingClientRect();
    const frame = plate.getBoundingClientRect();
    const style = getComputedStyle(root);
    // A root that paints (a card, a bordered panel) is part of the picture; a
    // bare layout wrapper is not, or a four-button row would be framed as the
    // empty 640px column it sits in.
    const paints = style.backgroundColor !== 'rgba(0, 0, 0, 0)'
      || style.borderBlockStartWidth !== '0px'
      || style.borderInlineStartWidth !== '0px'
      || style.boxShadow !== 'none';
    let left = paints ? rect.left : Infinity;
    let top = paints ? rect.top : Infinity;
    let right = paints ? rect.right : -Infinity;
    let bottom = paints ? rect.bottom : -Infinity;
    for (const element of root.querySelectorAll('*')) {
      const box = element.getBoundingClientRect();
      if (!box.width && !box.height) continue;
      // Only what lands on the plate is in the picture: a carousel's track is
      // 1584px wide, but the card shows the slides that fit the frame, and
      // framing the hidden rest would shrink the visible slide to a stamp.
      left = Math.min(left, Math.max(box.left, frame.left));
      top = Math.min(top, Math.max(box.top, frame.top));
      right = Math.max(right, Math.min(box.right, frame.right));
      bottom = Math.max(bottom, Math.min(box.bottom, frame.bottom));
    }
    const measured = Number.isFinite(left) && right > left && bottom > top;
    return {
      box: rect,
      width: measured ? right - left : rect.width,
      height: measured ? bottom - top : rect.height,
      x: measured ? left - rect.left : 0,
      y: measured ? top - rect.top : 0,
    };
  };

  let frame = bounds();
  let layout = 640;
  if (!block) {
    // A grid of swatches is two columns at 640 and four at 1120, so the width
    // whose painted box is closest to the plate's 3:2 is the one that lets the
    // component fill the card without being cropped.
    let best = Number.POSITIVE_INFINITY;
    for (const width of [520, 640, 800, 960, 1120]) {
      root.style.inlineSize = `${width}px`;
      const candidate = bounds();
      if (!candidate.width || !candidate.height) continue;
      const error = Math.abs(Math.log((candidate.height / candidate.width) / (384 / 592)));
      if (error < best) {
        best = error;
        frame = candidate;
        layout = width;
      }
    }
  } else {
    root.style.inlineSize = '640px';
    frame = bounds();
  }
  root.style.inlineSize = `${block ? 640 : layout}px`;

  // Fitted whole, never cropped: a thumbnail that shows a control's edges is a
  // broken control, while letterboxing is just air around the object. A block is
  // a window and keeps its own scale.
  const fitted = Math.min(592 / frame.width, 384 / frame.height);
  const scale = block
    ? Math.min(1, 640 / frame.box.width, 400 / frame.box.height)
    : Math.max(0.34, Math.min(2.4, fitted));
  const frameWidth = block ? frame.box.width : frame.width;
  const frameHeight = block ? frame.box.height : frame.height;
  const frameX = block ? 0 : frame.x;
  const frameY = block ? 0 : frame.y;
  const x = (720 - frameWidth * scale) / 2 - frameX * scale;
  const y = (480 - frameHeight * scale) / 2 - frameY * scale;
  if (root.querySelector(':popover-open')) {
    // Top-layer descendants escape transforms. For this Chromium-only photo,
    // scale the layout instead so the trigger and popup share the same lens.
    root.style.zoom = String(scale);
    root.style.left = `${x / scale}px`;
    root.style.top = `${y / scale}px`;
  } else {
    root.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
  }
  return { scale, width: frameWidth, height: frameHeight, layout: block ? 640 : layout };
}
