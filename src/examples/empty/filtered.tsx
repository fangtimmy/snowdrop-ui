import { Button } from '@ui-sdk/react/button';
import { Search, X } from 'kubai-icons-react/line';

export const meta = {
  order: 2,
  label: '没有匹配',
  note: '筛掉了和根本没有是两件事：说清筛选条件，主按钮给清除，搜索词留在框里不用重打。',
};

export default function EmptyFiltered() {
  return (
    <div className="empty-state">
      <span className="empty-state-icon"><Search trigger="auto" /></span>
      <p className="empty-state-title">没有匹配「报表」的项目</p>
      <p className="empty-state-description">当前筛选：已归档 · 负责人周野。搜索词「报表」还留在框里，清除之后三个项目都回来。</p>
      <div className="empty-state-actions">
        <Button data-size="sm" data-variant="primary"><X trigger="auto" />清除筛选</Button>
        <Button data-size="sm" data-variant="ghost">新建「报表」项目</Button>
      </div>
    </div>
  );
}
