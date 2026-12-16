import {
  HoverCard,
  HoverCardArrow,
  HoverCardContent,
  HoverCardTrigger,
} from '@ui-sdk/react/hover-card';
import type { CSSProperties } from 'react';

export const meta = {
  order: 2,
  label: '键盘打开',
  note: 'Tab 停在链接上同样会打开，Esc 关掉——浮层对键盘和指针是同一份行为，不是悬停专有。',
};

const line: CSSProperties = { margin: 0, fontSize: 'var(--text-md)', lineHeight: 1.8 };
const column: CSSProperties = { gap: 'var(--space-1)', minInlineSize: 0 };
const name: CSSProperties = { color: 'var(--color-text)', fontSize: 'var(--text-sm)', fontWeight: 500 };
const role: CSSProperties = { color: 'var(--color-muted)', fontSize: 'var(--text-xs)' };

export default function HoverCardKeyboard() {
  return (
    <div className="stack">
      <p style={line}>
        <HoverCard>
          <HoverCardTrigger href="#hover-card-handbook">手册改版</HoverCardTrigger>
          <HoverCardContent side="bottom" align="start">
            <HoverCardArrow />
            <div className="stack" style={column}>
              <span style={name}>手册改版</span>
              <span style={role}>12 个项目 · 4 位成员 · 今天 10:24 更新</span>
              <span style={role}>刚合并了选择器与浮层两条规则。</span>
            </div>
          </HoverCardContent>
        </HoverCard>{' '}
        等待发布说明。
      </p>
      <p style={{ ...role, margin: 0 }}>
        Tab 到这个链接上停一会儿，卡片同样会打开；指针移开或按 Esc 关闭。
      </p>
    </div>
  );
}
