import { Separator } from '@ui-sdk/react/separator';

export const meta = {
  order: 3,
  label: '列表中的分隔',
  note: '列表行之间用分隔线代替行边框：行高归行，线归线，换皮肤时线也不会跟着行一起消失。',
};

const frame = {
  maxInlineSize: '360px',
  border: '1px solid var(--color-line)',
  borderRadius: 'var(--radius-panel)',
  background: 'var(--color-surface)',
  overflow: 'hidden',
};
const row = { padding: 'var(--space-2) var(--space-3)', fontSize: 'var(--text-sm)' };
const caption = { color: 'var(--color-muted)', fontSize: 'var(--text-xs)' };

export default function SeparatorList() {
  return (
    <div style={frame}>
      <div className="spread" style={row}>
        <span>设计系统</span>
        <span style={caption}>林知 · 所有者</span>
      </div>
      <Separator />
      <div className="spread" style={row}>
        <span>计费后台</span>
        <span style={caption}>陈默 · 维护者</span>
      </div>
      <Separator />
      <div className="spread" style={row}>
        <span>成员目录</span>
        <span style={caption}>周野 · 只读</span>
      </div>
    </div>
  );
}
