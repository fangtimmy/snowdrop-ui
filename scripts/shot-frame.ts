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
  layout: number | 'auto';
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
    let left = Infinity;
    let top = Infinity;
    let right = -Infinity;
    let bottom = -Infinity;
    const include = (box: DOMRect) => {
      if (!box.width || !box.height) return;
      left = Math.min(left, box.left);
      top = Math.min(top, box.top);
      right = Math.max(right, box.right);
      bottom = Math.max(bottom, box.bottom);
    };

    // The same transparent row or caption can be nested several levels deep.
    // Measure its text and children, not the empty space at the end of a line.
    const range = document.createRange();
    const clippedParents = new Set<Element>();
    for (const element of [root, ...root.querySelectorAll('*')]) {
      if (clippedParents.has(element.parentElement!) && !element.matches(':popover-open')) {
        clippedParents.add(element);
        continue;
      }
      const style = getComputedStyle(element);
      const clipped = style.overflowX !== 'visible' && style.overflowY !== 'visible';
      if (clipped) clippedParents.add(element);
      if (style.visibility === 'hidden' || style.opacity === '0') continue;
      const box = element.getBoundingClientRect();
      if (box.width <= 1 && box.height <= 1) continue;
      const paints = clipped || style.backgroundColor !== 'rgba(0, 0, 0, 0)'
        || style.backgroundImage !== 'none' || style.boxShadow !== 'none'
        || style.borderWidth !== '0px' || element.matches('svg, img, canvas, video, input, textarea');
      if (paints) {
        include(box);
        continue;
      }
      for (const child of element.childNodes) {
        if (child.nodeType !== Node.TEXT_NODE || !child.textContent?.trim()) continue;
        range.selectNodeContents(child);
        include(range.getBoundingClientRect());
      }
    }
    // Keep the full bounds even for oversized candidates. If none fits at 1×,
    // we still need the last row of a grid when scaling the example down.
    const measured = Number.isFinite(left) && right > left && bottom > top;
    const clipped = right - left > frame.width + 0.5 || bottom - top > frame.height + 0.5;
    return {
      box: rect,
      width: measured ? right - left : rect.width,
      height: measured ? bottom - top : rect.height,
      x: measured ? left - rect.left : 0,
      y: measured ? top - rect.top : 0,
      clipped,
    };
  };

  let frame = bounds();
  let layout: number | 'auto' = 640;
  if (!block) {
    // A grid of swatches is two columns at 640 and four at 1120, so the width
    // whose painted box is closest to the plate's 3:2 is the one that lets the
    // component fill the card without being cropped. The component's own width
    // (`auto`) is the first candidate: a picker or a slider has a natural size,
    // and forcing 800 on it turned a 240px panel into a field of gradient that
    // the plate then had to crop. Candidates that overflow the plate are skipped
    // unless every one of them does.
    const candidates: { width: number | 'auto'; fit: ReturnType<typeof bounds> }[] = [];
    root.style.inlineSize = 'auto';
    candidates.push({ width: 'auto', fit: bounds() });
    for (const width of [520, 640, 800, 960, 1120]) {
      root.style.inlineSize = `${width}px`;
      candidates.push({ width, fit: bounds() });
    }
    // Widths first: a layout wrapper (a row, a grid) is meant to be given a
    // width, and 640–1120 is what makes its 3:2. The intrinsic width is the
    // fallback for a component that has one of its own (a picker, a slider): the
    // forced widths grow it past the plate, so every one of them is clipped.
    const usable = ({ width, fit }: (typeof candidates)[number]) =>
      Boolean(fit.width && fit.height && !fit.clipped) && width !== 'auto';
    const forced = candidates.filter(usable);
    const intrinsic = candidates.filter(({ width, fit }) => width === 'auto' && fit.width && fit.height && !fit.clipped);
    const pool = forced.length
      ? forced
      : intrinsic.length
        ? intrinsic
        : candidates.filter(({ fit }) => fit.width && fit.height);
    let best = Number.POSITIVE_INFINITY;
    for (const candidate of pool) {
      const error = Math.abs(Math.log((candidate.fit.height / candidate.fit.width) / (384 / 592)));
      if (error < best) {
        best = error;
        frame = candidate.fit;
        layout = candidate.width;
      }
    }
  } else {
    root.style.inlineSize = '640px';
    frame = bounds();
  }
  root.style.inlineSize = block ? '640px' : layout === 'auto' ? 'auto' : `${layout}px`;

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
