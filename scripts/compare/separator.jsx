// The Snowdrop side of the separator comparison. Same copy, same three
// arrangements as hero/separator.jsx. See suites/separator.mjs.
import { createRoot } from 'react-dom/client';
import { Separator } from '@ui-sdk/react/separator';

const heading = { margin: 0, color: 'var(--color-text)', fontSize: 14, fontWeight: 500 };
const copy = { margin: '4px 0 0', color: 'var(--color-muted)', fontSize: 12 };
const figure = { color: 'var(--color-text)', fontSize: 20, fontWeight: 600, fontVariantNumeric: 'tabular-nums', lineHeight: 1.2 };
const caption = { marginBlockStart: 4, color: 'var(--color-muted)', fontSize: 12 };

createRoot(document.querySelector('main')).render(
  <div style={{ display: 'grid', gap: 24 }}>
    <section id="plan" style={{ display: 'grid', gap: 12 }}>
      <div>
        <p style={heading}>存储方案</p>
        <p style={copy}>团队版 · 每位成员 10 GB，超出后按量计费。</p>
      </div>
      <Separator />
      <div>
        <p style={heading}>计费方式</p>
        <p style={copy}>按席位年付，账单每月 1 日生成。</p>
      </div>
    </section>

    <section id="stats" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <div>
        <div style={figure}>128</div>
        <div style={caption}>本月构建</div>
      </div>
      <Separator orientation="vertical" />
      <div>
        <div style={figure}>3</div>
        <div style={caption}>失败</div>
      </div>
      <Separator orientation="vertical" />
      <div>
        <div style={figure}>4 分 12 秒</div>
        <div style={caption}>平均耗时</div>
      </div>
    </section>

    <section id="or" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ flex: 1 }}><Separator /></div>
      <span style={{ color: 'var(--color-muted)', fontSize: 12 }}>或</span>
      <div style={{ flex: 1 }}><Separator /></div>
    </section>
  </div>,
);
