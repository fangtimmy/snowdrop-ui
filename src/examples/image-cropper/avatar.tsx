import {
  ImageCropper,
  ImageCropperImage,
  ImageCropperRotate,
  ImageCropperSelection,
  ImageCropperViewport,
  ImageCropperZoom,
} from '@ui-sdk/react/image-cropper';

export const meta = {
  order: 2,
  label: '头像：固定选区，推动图片',
  note: '选区固定成 1:1 的圆框，拖和缩放都作用在图片上；出图就是这个圆里的一块。',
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

const portrait = shot(480, 270, '林知 · 头像');

export default function ImageCropperAvatar() {
  return (
    <div className="stack" style={{ inlineSize: 'min(100%, 300px)' }}>
      <ImageCropper
        aria-label="成员头像裁剪"
        src={portrait}
        mode="frame"
        aspectRatio={1}
        shape="circle"
        maxZoom={3}
      >
        {/* A frame's viewport is the crop's own shape, not the picture's: an avatar
            editor reserves the square it will hand back. */}
        <ImageCropperViewport style={{ aspectRatio: '1' }}>
          <ImageCropperImage alt="林知头像的占位图" />
          <ImageCropperSelection aria-label="头像区域" />
        </ImageCropperViewport>
        <div className="toolbar" role="group" aria-label="头像工具">
          <div className="toolbar-group">
            <ImageCropperZoom aria-label="缩放" />
            <span className="toolbar-separator" role="separator" aria-orientation="vertical" />
            <ImageCropperRotate>旋转</ImageCropperRotate>
          </div>
        </div>
        <span className="field-hint">拖动图片选位置，或拉大缩放；取景框按 1:1 出图。</span>
      </ImageCropper>
    </div>
  );
}
