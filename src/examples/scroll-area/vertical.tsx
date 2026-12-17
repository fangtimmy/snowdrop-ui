import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from '@ui-sdk/react/scroll-area';
import type { CSSProperties } from 'react';

export const meta = {
  order: 1,
  label: '纵向滚动',
  note: '滚动还是原生滚动，我们只画那条 6px 的轨：静止时 4px 浅色，指针进入区域后变粗变深。',
};

const releases = [
  { version: 'v1.12.0', date: '10 月 28 日', size: '4.3 MB' },
  { version: 'v1.11.2', date: '10 月 14 日', size: '4.2 MB' },
  { version: 'v1.11.1', date: '10 月 2 日', size: '4.2 MB' },
  { version: 'v1.11.0', date: '9 月 23 日', size: '4.2 MB' },
  { version: 'v1.10.3', date: '9 月 9 日', size: '4.1 MB' },
  { version: 'v1.10.2', date: '8 月 27 日', size: '4.1 MB' },
  { version: 'v1.10.1', date: '8 月 18 日', size: '4.1 MB' },
  { version: 'v1.10.0', date: '8 月 5 日', size: '4.0 MB' },
  { version: 'v1.9.4', date: '7 月 21 日', size: '3.9 MB' },
  { version: 'v1.9.3', date: '7 月 8 日', size: '3.9 MB' },
  { version: 'v1.9.2', date: '6 月 24 日', size: '3.9 MB' },
  { version: 'v1.9.1', date: '6 月 10 日', size: '3.8 MB' },
];

const item: CSSProperties = {
  paddingBlock: 'var(--space-2)',
  paddingInline: 'var(--space-3)',
  fontSize: 'var(--text-sm)',
};
const caption: CSSProperties = { color: 'var(--color-muted)', fontSize: 'var(--text-xs)', fontVariantNumeric: 'tabular-nums' };

export default function ScrollAreaVertical({
  type = 'auto', height = 240,
}: {
  type?: 'auto' | 'always' | 'hover' | 'scroll';
  height?: 240 | 160 | 320;
}) {
  return (
    <ScrollArea type={type} style={{ blockSize: height }}>
      <ScrollAreaViewport role="region" aria-label="发布记录">
        <ScrollAreaContent>
          {releases.map((release) => (
            <div key={release.version} className="spread" style={item}>
              <span>{release.version}</span>
              <span style={caption}>{release.date} · {release.size}</span>
            </div>
          ))}
        </ScrollAreaContent>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar><ScrollAreaThumb /></ScrollAreaScrollbar>
    </ScrollArea>
  );
}
