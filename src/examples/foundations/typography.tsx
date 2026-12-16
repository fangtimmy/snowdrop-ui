import type { CSSProperties } from 'react';

export const meta = {
  order: 3,
  label: '排版对照',
  note: '同一段文案同一组状态，放在浅色和深色下：正文 14、说明 13、数字等宽，颜色只换取值不换名字。',
};

const figures = [
  ['构建', '1,284'],
  ['覆盖率', '36.4%'],
  ['冻结', '2026-11-12'],
] as const;

const statuses = [
  ['已完成', 'success'],
  ['待评审', 'warning'],
  ['已逾期', 'danger'],
  ['进行中', 'info'],
] as const;

const column: CSSProperties = {
  color: 'var(--color-text)',
};
const kicker: CSSProperties = {
  color: 'var(--color-muted)',
  fontSize: 'var(--text-xs)',
  lineHeight: 1.5,
};
const heading: CSSProperties = {
  fontSize: 'var(--text-lg)',
  fontWeight: 600,
  lineHeight: 1.35,
};
const body: CSSProperties = {
  margin: 0,
  fontSize: 'var(--text-md)',
  lineHeight: 1.55,
};
const note: CSSProperties = {
  margin: 0,
  color: 'var(--color-muted)',
  fontSize: 'var(--text-sm)',
  lineHeight: 1.55,
};
const figure: CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontSize: 'var(--text-md)',
  fontVariantNumeric: 'tabular-nums',
};

/** Both columns read the same tokens; `data-ui-theme` is the only difference. */
function Column({ theme, name }: { theme: 'light' | 'dark'; name: string }) {
  return (
    <div className="panel" data-ui-theme={theme} style={column}>
      <div className="panel-body">
        <div className="stack" style={{ gap: 'var(--space-1)' }}>
          <span style={kicker}>{name}</span>
          <span style={heading}>发布面板</span>
          <p style={body}>
            设计系统团队在 2026-11-12 冻结了发布面板的接口；手册改版排在移动端工作台之后，计费后台只跟进成员目录。
          </p>
          <p style={note}>最近更新 · 林知 · 3 条待评审</p>
        </div>
        <div className="stack" style={{ gap: 'var(--space-1)' }}>
          {figures.map(([label, value]) => (
            <div className="spread" key={label}>
              <span style={note}>{label}</span>
              <span style={figure}>{value}</span>
            </div>
          ))}
        </div>
        <div className="row">
          {statuses.map(([label, tone]) => (
            <span className="badge" data-tone={tone} key={label}>{label}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Two columns, not three: the pair is the comparison, an empty track is not. */
export default function FoundationsTypeColor() {
  return (
    <div className="grid" style={{ maxInlineSize: '40rem' }}>
      <Column theme="light" name="浅色" />
      <Column theme="dark" name="深色" />
    </div>
  );
}
