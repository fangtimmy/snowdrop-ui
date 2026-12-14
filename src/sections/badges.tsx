import { Demo, Snippet } from './parts';

/** The `badges` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'badges',
  group: '动作',
  order: 3,
  title: '标签',
  note: '状态、分类和胶囊标签共用一个类；颜色与形状分开选择。',
};

export default function Demo_badges() {
  return (
    <>
          <Demo label="变体">
            <div className="row">
              <span className="badge">草稿</span>
              <span className="badge" data-variant="outline">描边</span>
              <span className="badge" data-variant="ghost">纯文字</span>
              <span className="badge" data-variant="solid">实底</span>
            </div>
          </Demo>
          <Demo label="语义与形状">
            <div className="row">
              <span className="badge" data-variant="outline"><i className="badge-dot" style={{ color: 'var(--color-accent)' }} aria-hidden="true" />设计</span>
              <span className="badge" data-tone="success"><i className="badge-dot" aria-hidden="true" />已完成</span>
              <span className="badge" data-tone="warning">待确认</span>
              <span className="badge" data-tone="danger">失败</span>
              <span className="badge">同步中</span>
              <span className="badge" data-tone="info">只读副本</span>
              <span className="badge" data-tone="success" data-variant="outline" data-shape="pill">稳定</span>
              <span className="badge" data-tone="info" data-variant="solid" data-shape="pill">仅供参考</span>
            </div>
          </Demo>
          <Snippet code={`export const StatusBadges = () => (
  <>
    <span className="badge">草稿</span>
    <span className="badge" data-tone="success">已完成</span>
    <span className="badge" data-variant="outline" data-shape="pill">稳定</span>
  </>
);`} />
        
    </>
  );
}
