export const meta = {
  order: 1,
  label: '字号',
  note: '界面正文 14px、控件标签 13px、辅助 12px；更大的字号只留给页面标题。',
};

const sizes = [
  ['xs', '--text-xs', '审计日志 · 11 月 12 日'],
  ['sm', '--text-sm', '工作区成员可以看到全部项目'],
  ['md', '--text-md', '发布面板将在今晚 22:00 冻结'],
  ['lg', '--text-lg', '发布面板'],
  ['xl', '--text-xl', '项目设置'],
  ['2xl', '--text-2xl', '设计系统'],
] as const;

export default function TypeSizes({
  weight = 400, showTokens = true,
}: {
  weight?: 400 | 500 | 600;
  showTokens?: boolean;
}) {
  return (
    <div className="stack" style={{ gap: 'var(--space-3)' }}>
      {sizes.map(([name, token, sample]) => (
        <div key={token} className="row" style={{ gap: 'var(--space-4)', alignItems: 'baseline' }}>
          {showTokens && <code style={{ inlineSize: 'var(--control-lg)', flex: 'none', color: 'var(--color-muted)', fontSize: 'var(--text-xs)' }}>{name}</code>}
          <span style={{ fontWeight: weight, fontSize: `var(${token})` }}>{sample}</span>
        </div>
      ))}
    </div>
  );
}
