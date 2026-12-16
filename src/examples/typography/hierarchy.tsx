export const meta = {
  order: 2,
  label: '层级',
  note: '一屏里只有一处 24px、两处 16px；其余都是正文和辅助文字。',
};

export default function TypeHierarchy() {
  return (
    <div className="stack" style={{ gap: 16, maxInlineSize: 520 }}>
      <div className="stack" style={{ gap: 4 }}>
        <span style={{ color: 'var(--color-muted)', fontSize: 'var(--text-xs)' }}>计费后台</span>
        <h3 style={{ margin: 0, fontSize: 'var(--text-xl)', fontWeight: 600 }}>用量与额度</h3>
        <p style={{ margin: 0, color: 'var(--color-muted)', fontSize: 'var(--text-sm)' }}>
          本月 API 调用 33.1K 次，输入 tokens 98.2M，输出 tokens 59M。
        </p>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <h4 style={{ margin: 0, fontSize: 'var(--text-md)', fontWeight: 600 }}>下个月起按量计费</h4>
        <p style={{ margin: 0, fontSize: 'var(--text-md)' }}>
          预付费额度用尽后自动切换，账单在每个月初生成；已经预付的部分不重复计算。
        </p>
      </div>
      <p style={{ margin: 0, color: 'var(--color-muted)', fontSize: 'var(--text-xs)' }}>
        由林知在 11 月 12 日更新 · 下次复核 12 月 1 日
      </p>
    </div>
  );
}
