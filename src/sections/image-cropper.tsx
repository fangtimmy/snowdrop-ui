import type { CSSProperties } from 'react';
import {
  ImageCropper,
  ImageCropperFlip,
  ImageCropperGrid,
  ImageCropperHandle,
  ImageCropperImage,
  ImageCropperRotate,
  ImageCropperSelection,
  ImageCropperViewport,
  ImageCropperZoom,
} from '@ui-sdk/react/image-cropper';
import { FlipHorizontal, FlipVertical, RotateCw } from 'lucide-react';
import { Demo, Snippet } from './parts';

/** The `image-cropper` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'image-cropper',
  group: '输入',
  order: 48,
  title: '图片裁剪',
  note: '在图片上取一块：拖选区或拖把手，或固定选区、推拉图片。结果是图片自身像素里的一个框，带一个四分之一转和一次镜像。',
};

// The demo owns its width: a cropper fills the frame it is given, and a 440px
// stage keeps the 16:9 plate the size of a cover picker rather than a page.
const stage: CSSProperties = {
  display: 'grid',
  gap: 'var(--space-3)',
  inlineSize: 'min(100%, 440px)',
};
const avatarStage: CSSProperties = { ...stage, inlineSize: 'min(100%, 300px)' };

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
const portrait = shot(480, 270, '林知 · 头像');

const corners = ['nw', 'ne', 'se', 'sw'] as const;
const cornerNames = { nw: '左上角', ne: '右上角', se: '右下角', sw: '左下角' } as const;

function AvatarCropper() {
  return (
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
  );
}

export default function Demo_image_cropper() {
  return (
    <>
      <Demo label="16:9 封面">
        <div style={stage}>
          <ImageCropper aria-label="封面图裁剪" src={cover} aspectRatio={16 / 9} minWidth={160} minHeight={90}>
            <ImageCropperViewport>
              <ImageCropperImage alt="发布面板概览的占位截图" />
              <ImageCropperSelection aria-label="裁剪区域">
                <ImageCropperGrid />
              </ImageCropperSelection>
              {corners.map((position) => (
                <ImageCropperHandle key={position} position={position} aria-label={cornerNames[position]} />
              ))}
            </ImageCropperViewport>
          </ImageCropper>
          <span className="field-hint">拖动选区或四个角；方向键移动，Shift 一次走十倍。</span>
        </div>
      </Demo>

      <Demo label="头像：固定选区，推动图片">
        <div style={avatarStage}>
          <AvatarCropper />
        </div>
      </Demo>

      <Demo label="旋转与翻转">
        <div style={stage}>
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
      </Demo>

      <Demo label="只读：已定稿">
        <div style={stage}>
          <ImageCropper aria-label="封面图（只读）" src={cover} aspectRatio={16 / 9} disabled>
            <ImageCropperViewport>
              <ImageCropperImage alt="发布面板概览的占位截图" />
              <ImageCropperSelection aria-label="裁剪区域">
                <ImageCropperGrid />
              </ImageCropperSelection>
              {corners.map((position) => (
                <ImageCropperHandle key={position} position={position} aria-label={cornerNames[position]} />
              ))}
            </ImageCropperViewport>
            <div className="toolbar" role="group" aria-label="裁剪工具">
              <div className="toolbar-group">
                <ImageCropperZoom aria-label="缩放" />
                <span className="toolbar-separator" role="separator" aria-orientation="vertical" />
                <ImageCropperRotate>旋转</ImageCropperRotate>
              </div>
            </div>
            <span className="field-hint">封面已定稿，裁剪锁定；要改就复制到新草稿里。</span>
          </ImageCropper>
        </div>
      </Demo>

      <Snippet
        code={`import {
  ImageCropper, ImageCropperGrid, ImageCropperHandle, ImageCropperImage,
  ImageCropperSelection, ImageCropperViewport,
} from "@ui-sdk/react/image-cropper";

export const Cover = ({ src }: { src: string }) => (
  <ImageCropper aria-label="封面图裁剪" src={src} aspectRatio={16 / 9}>
    <ImageCropperViewport>
      <ImageCropperImage alt="封面预览" />
      <ImageCropperSelection aria-label="裁剪区域">
        <ImageCropperGrid />
      </ImageCropperSelection>
      <ImageCropperHandle position="nw" aria-label="左上角" />
      <ImageCropperHandle position="se" aria-label="右下角" />
    </ImageCropperViewport>
  </ImageCropper>
);`}
      />
    </>
  );
}
