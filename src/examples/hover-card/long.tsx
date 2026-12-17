import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar';
import { Button } from '@ui-sdk/react/button';
import {
  HoverCard,
  HoverCardArrow,
  HoverCardContent,
  HoverCardTrigger,
} from '@ui-sdk/react/hover-card';
import type { CSSProperties } from 'react';

export const meta = {
  order: 3,
  label: '长资料',
  note: '长简介在上限宽内换行，底部两个动作仍并排，不被文字挤下去；指针停在 林知 上就能看到。',
};

const line: CSSProperties = { margin: 0, fontSize: 'var(--text-md)', lineHeight: 1.8 };
const body: CSSProperties = { alignItems: 'flex-start' };
const column: CSSProperties = { gap: 'var(--space-1)', minInlineSize: 0 };
const name: CSSProperties = { color: 'var(--color-text)', fontSize: 'var(--text-sm)', fontWeight: 500 };
const role: CSSProperties = { color: 'var(--color-muted)', fontSize: 'var(--text-xs)' };
const bio: CSSProperties = { margin: 0, color: 'var(--color-muted)', fontSize: 'var(--text-sm)', lineHeight: 1.7 };

export default function HoverCardLong() {
  return (
    <div className="stack">
      <p style={line}>
        浮层规则这一版由{' '}
        <HoverCard>
          <HoverCardTrigger href="#hover-card-long">@林知</HoverCardTrigger>
          <HoverCardContent side="bottom" align="start">
            <HoverCardArrow />
            <div className="stack" style={column}>
              <div className="row" style={body}>
                <Avatar data-size="md">
                  <AvatarFallback>林</AvatarFallback>
                </Avatar>
                <div className="stack" style={column}>
                  <span style={name}>林知</span>
                  <span style={role}>设计系统负责人</span>
                </div>
              </div>
              <p style={bio}>
                设计系统负责人。手上是 token 与浮层两条规则，同时在维护发布面板和手册改版两个项目；周三在杭州，紧急问题先找周野。
              </p>
              <div className="row">
                <Button data-size="sm" data-variant="primary">
                  发消息
                </Button>
                <Button data-size="sm" data-variant="ghost">
                  查看项目
                </Button>
              </div>
            </div>
          </HoverCardContent>
        </HoverCard>{' '}
        改完，2026-11-12 更新到 0.2.0。
      </p>
    </div>
  );
}
