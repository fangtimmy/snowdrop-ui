import { Avatar, AvatarFallback, AvatarImage } from '@ui-sdk/react/avatar';
import { HoverCard, HoverCardArrow, HoverCardContent, HoverCardTrigger } from '@ui-sdk/react/hover-card';
import { Demo, Snippet, portrait } from './parts';

/** The `hover-card` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'hover-card',
  group: '结构',
  order: 26,
  title: '悬停卡片',
  note: '链接的预览：指针停一下或键盘停在上面才出现；需要点开才走的用弹出面板。',
};

const line = { margin: 0, fontSize: 'var(--text-md)', lineHeight: 1.8 } as const;
const stack = { display: 'grid', gap: '2px', minInlineSize: 0 } as const;
const name = { color: 'var(--color-text)', fontSize: 'var(--text-sm)', fontWeight: 500 } as const;
const role = { color: 'var(--color-muted)', fontSize: 'var(--text-xs)' } as const;

export default function Demo_hover_card() {
  return (
    <>
          <Demo label="成员提及">
            <p style={line}>
              支付链路的表单改动由{' '}
              <HoverCard>
                <HoverCardTrigger href="#hover-card-lin">@林知</HoverCardTrigger>
                <HoverCardContent>
                  <HoverCardArrow />
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
                    <Avatar data-size="lg">
                      <AvatarImage src={portrait} alt="林知" />
                      <AvatarFallback>林</AvatarFallback>
                    </Avatar>
                    <div style={stack}>
                      <span style={name}>林知</span>
                      <span style={role}>设计工程师 · 支付团队</span>
                      <span className="hint">负责表单、校验和错误恢复，周三在杭州。</span>
                    </div>
                  </div>
                </HoverCardContent>
              </HoverCard>{' '}
              在评审，明早之前给出结论。
            </p>
          </Demo>
          <Demo label="键盘打开">
            <p style={line}>
              <HoverCard>
                <HoverCardTrigger href="#hover-card-handbook">手册改版</HoverCardTrigger>
                <HoverCardContent side="bottom" align="start">
                  <HoverCardArrow />
                  <div style={stack}>
                    <span style={name}>手册改版</span>
                    <span style={role}>12 个项目 · 4 位成员 · 今天 10:24 更新</span>
                    <span className="hint">刚合并了选择器与浮层两条规则。</span>
                  </div>
                </HoverCardContent>
              </HoverCard>{' '}
              等待发布说明。
            </p>
            <p className="hint" style={{ marginBlock: 'var(--space-2) 0' }}>
              Tab 到这个链接上停一会儿，卡片同样会打开；指针移开或按 Esc 关闭。
            </p>
          </Demo>
          <Snippet code={`import {
  HoverCard, HoverCardContent, HoverCardTrigger,
} from "@ui-sdk/react/hover-card";

export const MemberMention = ({ name }: { name: string }) => (
  <p>
    评审由{" "}
    <HoverCard>
      <HoverCardTrigger href="/people/lin">@{name}</HoverCardTrigger>
      <HoverCardContent>
        {name} · 设计工程师 · 支付团队
      </HoverCardContent>
    </HoverCard>{" "}
    负责。
  </p>
);`} />
        
    </>
  );
}
