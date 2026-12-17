import { useState } from 'react';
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
  label: '封面比例',
  note: '按固定比例或自由裁剪封面，也可以输入宽高比。拖动四条边或四个角调整选区。',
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

const handles = [
  ['nw', '左上角'], ['n', '上边'], ['ne', '右上角'], ['e', '右边'],
  ['se', '右下角'], ['s', '下边'], ['sw', '左下角'], ['w', '左边'],
] as const;

export default function ImageCropperCover({
  shape = 'rectangle', grid = true, disabled = false,
}: {
  shape?: 'rectangle' | 'circle';
  grid?: boolean;
  disabled?: boolean;
}) {
  const [mode, setMode] = useState('16:9');
  const [width, setWidth] = useState('4');
  const [height, setHeight] = useState('3');
  const custom = mode === 'custom';
  const valid = Number(width) > 0 && Number(height) > 0 && Number.isFinite(Number(width) / Number(height));
  const ratio = custom ? (valid ? Number(width) / Number(height) : undefined) :
    mode === 'free' ? undefined : mode === '16:9' ? 16 / 9 : 1;

  return (
    <div className="stack" style={{ inlineSize: 'min(100%, 440px)' }}>
      {shape !== 'circle' && (
        <div className="row">
          <select className="input" style={{ inlineSize: 'auto' }} aria-label="裁剪比例" disabled={disabled}
            value={mode} onChange={(event) => setMode(event.target.value)}>
            <option value="16:9">16:9</option>
            <option value="1:1">1:1</option>
            <option value="free">自由比例</option>
            <option value="custom">自定义</option>
          </select>
          {custom && (
            <>
              <input type="number" className="input" style={{ inlineSize: '5rem' }} aria-label="比例宽度" min="1"
                disabled={disabled} value={width} onChange={(event) => setWidth(event.target.value)} />
              <span aria-hidden="true">:</span>
              <input type="number" className="input" style={{ inlineSize: '5rem' }} aria-label="比例高度" min="1"
                disabled={disabled} value={height} onChange={(event) => setHeight(event.target.value)} />
              {!valid && <span className="field-error">宽高都需要大于零。</span>}
            </>
          )}
        </div>
      )}
      <ImageCropper key={shape} shape={shape} disabled={disabled} aria-label="封面图裁剪" src={cover}
        aspectRatio={shape === 'circle' ? 1 : ratio} minWidth={48} minHeight={48}>
        <ImageCropperViewport>
          <ImageCropperImage alt="发布面板概览的占位截图" />
          <ImageCropperSelection aria-label="裁剪区域">
            {grid && <ImageCropperGrid />}
          </ImageCropperSelection>
          {handles.map(([position, label]) => (
            <ImageCropperHandle key={position} position={position} aria-label={label} />
          ))}
        </ImageCropperViewport>
      </ImageCropper>
      <span className="field-hint">拖动选区、四边或四角；方向键移动，Shift 一次走十倍。</span>
    </div>
  );
}
