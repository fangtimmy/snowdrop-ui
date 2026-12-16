export const meta = {
  order: 1,
  label: '语义颜色',
  note: '界面只读这些名字，不直接用色阶；浅色和深色是同一个名字的两种取值。',
};

const swatches = [
  ['画布', '--color-canvas'],
  ['表面', '--color-surface'],
  ['弱表面', '--color-subtle'],
  ['悬停', '--color-hover'],
  ['下沉', '--color-sunken'],
  ['分隔线', '--color-line'],
  ['容器外框', '--color-frame'],
  ['控件边界', '--color-control-line'],
  ['按钮底色', '--color-button-fill'],
  ['字段底色', '--color-field-fill'],
  ['开关轨道', '--color-switch-track'],
  ['正文', '--color-text'],
  ['次要文字', '--color-muted'],
  ['强调', '--color-accent'],
  ['成功', '--color-success'],
  ['警告', '--color-warning'],
  ['错误', '--color-danger'],
  ['信息', '--color-info'],
] as const;

const plate = {
  blockSize: 40,
  border: '1px solid var(--color-frame)',
  borderRadius: 'var(--radius-control)',
} as const;

export default function Palette() {
  return (
    <div className="grid">
      {swatches.map(([label, token]) => (
        <div className="stack" style={{ gap: 4 }} key={token}>
          <span style={{ ...plate, background: `var(${token})` }} aria-hidden="true" />
          <span>{label}</span>
          <code style={{ color: 'var(--color-muted)', fontSize: 'var(--text-xs)' }}>{token}</code>
        </div>
      ))}
    </div>
  );
}
