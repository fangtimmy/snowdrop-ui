export const meta = {
  order: 2,
  label: '尺度',
  note: '默认控件 32/36/40，行 34/36/38/44；调密度不改变文字与图标。',
};

const bars = [
  ['小控件', '--control-sm'],
  ['控件', '--control-md'],
  ['大控件', '--control-lg'],
] as const;

const rows = [
  ['紧凑行', '--row-sm'],
  ['行', '--row-md'],
  ['宽松行', '--row-lg'],
] as const;

const icons = [
  ['小图标', '--icon-sm'],
  ['图标', '--icon-md'],
  ['大图标', '--icon-lg'],
] as const;

/** A sample is measured by the token it describes, never by a number. */
function Ladder({ items, label }: { items: readonly (readonly [string, string])[]; label: string }) {
  return (
    <div className="stack" style={{ gap: 8 }}>
      <span style={{ color: 'var(--color-muted)', fontSize: 'var(--text-xs)' }}>{label}</span>
      <div className="row" style={{ alignItems: 'flex-end' }}>
        {items.map(([name, token]) => (
          <div key={token} className="stack" style={{ gap: 4, justifyItems: 'center' }}>
            <span style={{ inlineSize: 56, blockSize: `var(${token})`, background: 'var(--color-subtle)', borderRadius: 'var(--radius-control)' }} aria-hidden="true" />
            <span style={{ fontSize: 'var(--text-xs)' }}>{name}</span>
            <code style={{ color: 'var(--color-muted)', fontSize: 'var(--text-xs)' }}>{token}</code>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Scale() {
  return (
    <div className="stack" style={{ gap: 20 }}>
      <Ladder items={bars} label="控件高度" />
      <Ladder items={rows} label="行高" />
      <Ladder items={icons} label="图标" />
    </div>
  );
}
