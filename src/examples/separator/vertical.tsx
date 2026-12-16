import { Separator } from '@ui-sdk/react/separator';

export const meta = {
  order: 2,
  label: '竖向分隔',
  note: '竖向分隔取这一行的高度，把并排的三个读数分开，线本身不撑开行。',
};

const figure = {
  fontSize: 'var(--text-lg)',
  fontWeight: 600,
  fontVariantNumeric: 'tabular-nums',
  lineHeight: 1.2,
};
const caption = {
  marginBlockStart: 'var(--space-1)',
  color: 'var(--color-muted)',
  fontSize: 'var(--text-xs)',
};

export default function SeparatorVertical() {
  return (
    <div className="row">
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
    </div>
  );
}
