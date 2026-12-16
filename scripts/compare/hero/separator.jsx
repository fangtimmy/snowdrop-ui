import { createRoot } from 'react-dom/client';
import { Separator } from '@heroui/react';

// Mirror of `scripts/compare/separator.jsx`: the same three rules — one between
// two blocks of copy, one between two figures in a row, and one broken by a
// word. Nothing here is styled beyond the copy itself, so what the sheet shows
// is the separator's own 1px plus the air each block gives it.
const heading = { margin: 0, color: 'var(--foreground)', fontSize: 14, fontWeight: 500 };
const copy = { margin: '4px 0 0', color: 'var(--muted)', fontSize: 12 };
const figure = { color: 'var(--foreground)', fontSize: 20, fontWeight: 600, fontVariantNumeric: 'tabular-nums', lineHeight: 1.2 };
const caption = { marginBlockStart: 4, color: 'var(--muted)', fontSize: 12 };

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
      <span style={{ color: 'var(--muted)', fontSize: 12 }}>或</span>
      <div style={{ flex: 1 }}><Separator /></div>
    </section>
  </div>,
);
