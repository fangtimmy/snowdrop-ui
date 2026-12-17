import { Clock } from 'kubai-icons-react/line';

export const meta = {
  order: 3,
  label: '长标签',
  note: '状态是一整句也不换行，日期同样不换行，钉在行尾；窄到放不下时项目名换行，徽标的字不会被切开。',
};

export default function BadgeOverflow() {
  return (
    <div className="stack">
      <div className="spread">
        <span className="row">
          <span>设计系统</span>
          <span className="badge" data-tone="warning">等待设计系统评审通过</span>
        </span>
        <span className="badge" data-variant="ghost">2026-11-12</span>
      </div>
      <div className="row">
        <span className="badge" data-tone="warning" data-variant="outline">
          <Clock trigger="auto" />
          等待设计系统评审通过
        </span>
        <span className="badge" data-tone="success">已通过评审</span>
      </div>
    </div>
  );
}
