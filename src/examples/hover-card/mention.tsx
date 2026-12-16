import { Avatar, AvatarFallback, AvatarImage } from '@ui-sdk/react/avatar';
import {
  HoverCard,
  HoverCardArrow,
  HoverCardContent,
  HoverCardTrigger,
} from '@ui-sdk/react/hover-card';
import type { CSSProperties } from 'react';

export const meta = {
  order: 1,
  label: '成员提及',
  note: '指针停一下或键盘停在链接上，卡片才出现；它是预览，点开还是走那个链接。这里用 defaultOpen 把打开的样子摊开。',
};

const portrait = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#4b5bd6"/><circle cx="20" cy="15" r="7" fill="#dfe3ff"/><path d="M6 40c1-9 7-13 14-13s13 4 14 13" fill="#dfe3ff"/></svg>');

const line: CSSProperties = { margin: 0, fontSize: 'var(--text-md)', lineHeight: 1.8 };
// The card is painted over the page below the mention, so the example keeps room
// for it; without the space the open card would cover the next example's title.
const frame: CSSProperties = { minBlockSize: '176px' };
const body: CSSProperties = { alignItems: 'flex-start' };
const column: CSSProperties = { gap: 'var(--space-1)', minInlineSize: 0 };
const name: CSSProperties = { color: 'var(--color-text)', fontSize: 'var(--text-sm)', fontWeight: 500 };
const role: CSSProperties = { color: 'var(--color-muted)', fontSize: 'var(--text-xs)' };
const caption: CSSProperties = { color: 'var(--color-muted)', fontSize: 'var(--text-xs)' };

export default function HoverCardMention() {
  return (
    <div className="stack" style={frame}>
      <p style={line}>
        支付链路的表单改动由{' '}
        <HoverCard defaultOpen>
          <HoverCardTrigger href="#hover-card-lin">@林知</HoverCardTrigger>
          <HoverCardContent>
            <HoverCardArrow />
            <div className="row" style={body}>
              <Avatar data-size="lg">
                <AvatarImage src={portrait} alt="林知" />
                <AvatarFallback>林</AvatarFallback>
              </Avatar>
              <div className="stack" style={column}>
                <span style={name}>林知</span>
                <span style={role}>设计工程师 · 支付团队</span>
                <span style={caption}>负责表单、校验和错误恢复，周三在杭州。</span>
              </div>
            </div>
          </HoverCardContent>
        </HoverCard>{' '}
        在评审，明早之前给出结论。
      </p>
    </div>
  );
}
