export const meta = {
  order: 2,
  label: '语义与形状',
  note: '色调、表面和形状各管一件事，可以叠在同一个徽标上；圆点跟着色调走。',
};

export default function BadgeSemantics() {
  return (
    <div className="row">
      <span className="badge" data-tone="accent" data-variant="outline"><i className="badge-dot" aria-hidden="true" />设计</span>
      <span className="badge" data-tone="success"><i className="badge-dot" aria-hidden="true" />已完成</span>
      <span className="badge" data-tone="warning">待确认</span>
      <span className="badge" data-tone="danger">失败</span>
      <span className="badge">同步中</span>
      <span className="badge" data-tone="info">只读副本</span>
      <span className="badge" data-tone="success" data-variant="outline" data-shape="pill">稳定</span>
      <span className="badge" data-tone="info" data-variant="solid" data-shape="pill">仅供参考</span>
    </div>
  );
}
