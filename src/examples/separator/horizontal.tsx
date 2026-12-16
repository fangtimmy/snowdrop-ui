import { Separator } from '@ui-sdk/react/separator';

export const meta = {
  order: 1,
  label: '横向分隔',
  note: '横向分隔只画 1px、不带外边距，两段之间留多少空由各自的内容决定。',
};

// A column of prose is as wide as a reading measure, not as wide as the page.
const column = { inlineSize: '100%', maxInlineSize: '420px' };
const heading = { margin: 0, color: 'var(--color-text)', fontSize: 'var(--text-sm)', fontWeight: 500 };
const copy = {
  margin: 0,
  marginBlockStart: 'var(--space-1)',
  color: 'var(--color-muted)',
  fontSize: 'var(--text-xs)',
};

export default function SeparatorHorizontal() {
  return (
    <div className="stack" style={column}>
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
  );
}
