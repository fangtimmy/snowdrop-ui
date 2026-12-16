import { Separator } from '@ui-sdk/react/separator';
import type { CSSProperties } from 'react';
import { Demo, Snippet } from './parts';

/** The `separator` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'separator',
  group: '结构',
  order: 36,
  title: '分隔线',
  note: '只有 1px，不带外边距；横向分隔两块内容，竖向分隔一行里的几组数据，间距由两侧的内容自己决定。',
};

const stack: CSSProperties = { display: 'grid', gap: 'var(--space-3)', maxInlineSize: '420px' };
const heading: CSSProperties = { margin: 0, color: 'var(--color-text)', fontSize: 'var(--text-sm)', fontWeight: 500 };
const copy: CSSProperties = { margin: '2px 0 0', color: 'var(--color-muted)', fontSize: 'var(--text-xs)' };
const stat: CSSProperties = { display: 'grid', gap: '2px' };
const figure: CSSProperties = { fontSize: 'var(--text-lg)', fontWeight: 600, fontVariantNumeric: 'tabular-nums' };
const caption: CSSProperties = { color: 'var(--color-muted)', fontSize: 'var(--text-xs)' };
const frame: CSSProperties = {
  maxInlineSize: '360px',
  border: '1px solid var(--color-line)',
  borderRadius: 'var(--radius-panel)',
  background: 'var(--color-surface)',
  overflow: 'hidden',
};
const row: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 'var(--space-3)',
  padding: 'var(--space-2) var(--space-3)',
  fontSize: 'var(--text-sm)',
};

export default function Demo_separator() {
  return (
    <>
          <Demo label="横向分隔">
            <div style={stack}>
              <div>
                <p style={heading}>存储方案</p>
                <p style={copy}>团队版 · 每位成员 10 GB，超出后按量计费。</p>
              </div>
              <Separator />
              <div>
                <p style={heading}>计费方式</p>
                <p style={copy}>按席位年付，账单每月 1 日生成。</p>
              </div>
            </div>
          </Demo>
          <Demo label="竖向分隔">
            <div className="row">
              <div style={stat}>
                <span style={figure}>128</span>
                <span style={caption}>本月构建</span>
              </div>
              <Separator orientation="vertical" />
              <div style={stat}>
                <span style={figure}>3</span>
                <span style={caption}>失败</span>
              </div>
              <Separator orientation="vertical" />
              <div style={stat}>
                <span style={figure}>4 分 12 秒</span>
                <span style={caption}>平均耗时</span>
              </div>
            </div>
          </Demo>
          <Demo label="列表中的分隔">
            <div style={frame}>
              <div style={row}>
                <span>设计系统</span>
                <span style={caption}>林知 · 所有者</span>
              </div>
              <Separator />
              <div style={row}>
                <span>计费后台</span>
                <span style={caption}>陈默 · 维护者</span>
              </div>
              <Separator />
              <div style={row}>
                <span>成员目录</span>
                <span style={caption}>周野 · 只读</span>
              </div>
            </div>
          </Demo>
          <Snippet code={`import { Separator } from "@ui-sdk/react/separator";

export const PlanSummary = () => (
  <section>
    <h3>存储方案</h3>
    <p>团队版 · 每位成员 10 GB。</p>
    <Separator />
    <p>按席位年付，账单每月 1 日生成。</p>
  </section>
);`} />
        
    </>
  );
}
