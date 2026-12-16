import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from '@ui-sdk/react/scroll-area';
import type { CSSProperties } from 'react';

export const meta = {
  order: 2,
  label: '横向滚动',
  note: '一栏放不下的卡片横着走：轨落在容器下沿，条目本身不换行。',
};

const channels = [
  { name: 'stable', builds: '1,284 次构建' },
  { name: 'beta', builds: '486 次构建' },
  { name: 'canary', builds: '2,931 次构建' },
  { name: 'nightly', builds: '7,402 次构建' },
  { name: 'release-1.11', builds: '318 次构建' },
  { name: 'release-1.10', builds: '904 次构建' },
  { name: 'release-1.9', builds: '1,207 次构建' },
  { name: 'docs-preview', builds: '86 次构建' },
  { name: 'mobile', builds: '412 次构建' },
  { name: 'infra', builds: '2,140 次构建' },
  { name: 'edge', builds: '1,894 次构建' },
  { name: 'sandbox', builds: '63 次构建' },
];

// The strip must not wrap, or there would be nothing to scroll sideways.
const strip: CSSProperties = { flexWrap: 'nowrap', padding: '0 var(--space-3) var(--space-3)' };
const chip: CSSProperties = {
  flex: '0 0 auto',
  gap: 'var(--space-1)',
  padding: 'var(--space-2) var(--space-3)',
  border: '1px solid var(--color-line)',
  borderRadius: 'var(--radius-control)',
  background: 'var(--color-subtle)',
  fontSize: 'var(--text-sm)',
  whiteSpace: 'nowrap',
};
const caption: CSSProperties = { color: 'var(--color-muted)', fontSize: 'var(--text-xs)', fontVariantNumeric: 'tabular-nums' };

export default function ScrollAreaHorizontal() {
  return (
    <ScrollArea type="auto">
      <ScrollAreaViewport role="region" aria-label="构建通道">
        <ScrollAreaContent>
          <div className="row" style={strip}>
            {channels.map((channel) => (
              <div key={channel.name} className="stack" style={chip}>
                <span>{channel.name}</span>
                <span style={caption}>{channel.builds}</span>
              </div>
            ))}
          </div>
        </ScrollAreaContent>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar orientation="horizontal"><ScrollAreaThumb /></ScrollAreaScrollbar>
    </ScrollArea>
  );
}
