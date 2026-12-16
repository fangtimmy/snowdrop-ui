import {
  ImageCropper,
  ImageCropperFlip,
  ImageCropperGrid,
  ImageCropperImage,
  ImageCropperRotate,
  ImageCropperSelection,
  ImageCropperViewport,
  ImageCropperZoom,
} from '@ui-sdk/react/image-cropper';
import { FlipHorizontal, FlipVertical, RotateCw } from 'lucide-react';

export const meta = {
  order: 3,
  label: '旋转与翻转',
  note: '工具条上同时给出旋转和两个方向的翻转；它们改的是同一个状态，选区跟着走。',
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

export default function ImageCropperTurn() {
  return (
    <div className="stack" style={{ inlineSize: 'min(100%, 440px)' }}>
      <ImageCropper aria-label="旋转与翻转预览" src={cover} aspectRatio={16 / 9} maxZoom={2}>
        <ImageCropperViewport>
          <ImageCropperImage alt="发布面板概览的占位截图" />
          <ImageCropperSelection aria-label="裁剪区域">
            <ImageCropperGrid />
          </ImageCropperSelection>
        </ImageCropperViewport>
        <div className="toolbar" role="group" aria-label="裁剪工具">
          <div className="toolbar-group">
            <ImageCropperZoom aria-label="缩放" />
            <span className="toolbar-separator" role="separator" aria-orientation="vertical" />
          </div>
          <div className="toolbar-group">
            <ImageCropperRotate>
              <RotateCw aria-hidden="true" />
              旋转
            </ImageCropperRotate>
            <ImageCropperFlip>
              <FlipHorizontal aria-hidden="true" />
              水平翻转
            </ImageCropperFlip>
            <ImageCropperFlip direction="vertical">
              <FlipVertical aria-hidden="true" />
              垂直翻转
            </ImageCropperFlip>
          </div>
        </div>
        <span className="field-hint">R 顺时针转四分之一，Shift+R 转回去；翻转只镜像图片，选区跟着走。</span>
      </ImageCropper>
    </div>
  );
}
