import { useState } from 'react';
import { LayoutGrid, Folder, Star, Calendar, Inbox } from 'kubai-icons-react/line';

const pages = [
  ['概览', LayoutGrid], ['项目', Folder], ['收藏', Star], ['日程', Calendar], ['收件箱', Inbox],
] as const;

export default function Sidebar() {
  const [page, setPage] = useState('项目');
  return (
    <div className="stack">
      <strong>工作区</strong>
      {pages.map(([title, Icon]) => (
        <button key={title} type="button" className="row" aria-pressed={page === title} onClick={() => setPage(title)}
          style={{ background: page === title ? 'var(--color-current)' : 'transparent', color: 'inherit', font: 'inherit',
            paddingInline: 'var(--space-3)', blockSize: 'var(--row-md)', cursor: 'pointer', border: 0, borderRadius: 'var(--radius-control)' }}>
          <Icon trigger="auto" size={16} />{title}
        </button>
      ))}
      <div className="field-hint">当前 · {page}</div>
    </div>
  );
}
