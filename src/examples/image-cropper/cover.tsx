import {
  ImageCropper,
  ImageCropperGrid,
  ImageCropperHandle,
  ImageCropperImage,
  ImageCropperSelection,
  ImageCropperViewport,
} from '@ui-sdk/react/image-cropper';

export const meta = {
  order: 1,
  label: '16:9 封面',
  note: '16:9 的取景框，四个角各有一个把手；结果只是图片像素里的一个框，图片本身不动。',
};

/** A drawn stand-in for a screenshot — a plate, one large glyph, one label. A
 *  cropper needs a picture to cut, and the handbook ships no photographs. */
const shot = (width: number, height: number, label: string) => {
  const middle = width / 2;
  const glyph = height / 2 - 40;
  return (
    'data:image/svg+xml,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">` +
        `<rect width="${width}" height="${height}" fill="#e9ecf1"/>` +
        `<rect width="${width}" height="44" fill="#dde2e9"/>` +
        `<circle cx="20" cy="22" r="5" fill="#c2c9d2"/>` +
        `<circle cx="38" cy="22" r="5" fill="#c2c9d2"/>` +
        `<circle cx="56" cy="22" r="5" fill="#c2c9d2"/>` +
        `<g transform="translate(${middle} ${glyph})" fill="none" stroke="#aeb6c0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">` +
        `<rect x="-66" y="-52" width="132" height="104" rx="10"/>` +
        `<path d="M-52 38l30-42 22 26 18-20 28 36"/>` +
        `<circle cx="34" cy="-26" r="10"/>` +
        `</g>` +
        `<text x="${middle}" y="${glyph + 116}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="20" fill="#868e98">${label}</text>` +
        `</svg>`,
    )
  );
};

const cover = shot(640, 360, '发布面板 · 概览');

const corners = ['nw', 'ne', 'se', 'sw'] as const;
const cornerNames = { nw: '左上角', ne: '右上角', se: '右下角', sw: '左下角' } as const;

export default function ImageCropperCover({
  shape = 'rectangle', grid = true, disabled = false,
}: {
  shape?: 'rectangle' | 'circle';
  grid?: boolean;
  disabled?: boolean;
}) {
  // The demo owns its width: a cropper fills the frame it is given, and a 440px
  // stage keeps the 16:9 plate the size of a cover picker rather than a page.
  return (
    <div className="stack" style={{ inlineSize: 'min(100%, 440px)' }}>
      <ImageCropper key={shape} shape={shape} disabled={disabled} aria-label="封面图裁剪" src={cover}
        aspectRatio={shape === 'circle' ? 1 : 16 / 9} minWidth={160} minHeight={90}>
        <ImageCropperViewport>
          <ImageCropperImage alt="发布面板概览的占位截图" />
          <ImageCropperSelection aria-label="裁剪区域">
            {grid && <ImageCropperGrid />}
          </ImageCropperSelection>
          {corners.map((position) => (
            <ImageCropperHandle key={position} position={position} aria-label={cornerNames[position]} />
          ))}
        </ImageCropperViewport>
      </ImageCropper>
      <span className="field-hint">拖动选区或四个角；方向键移动，Shift 一次走十倍。</span>
    </div>
  );
}
