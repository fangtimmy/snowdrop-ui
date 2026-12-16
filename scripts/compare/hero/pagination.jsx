// HeroUI 3.2.9 reference for the pagination suite. HeroUI's pagination is
// presentational — the app renders the page numbers — so the fixture spells out
// the same twelve pages our SDK derives: 1 2 3 4 … 12 with page 3 current.
import { createRoot } from 'react-dom/client';
import { Pagination } from '@heroui/react';

// The same window our SDK derives for pages 1 and 3: five pages, then a gap.
const pages = [1, 2, 3, 4, 5, null, 12];

function Bar({ current, atStart, label }) {
  return (
    <Pagination aria-label={label}>
      <Pagination.Content>
        <Pagination.Item>
          <Pagination.Previous aria-label="上一页" isDisabled={atStart}>
            <Pagination.PreviousIcon />
          </Pagination.Previous>
        </Pagination.Item>
        {pages.map((page, index) => (
          <Pagination.Item key={page ?? 'gap-' + index}>
            {page === null
              ? <Pagination.Ellipsis />
              : <Pagination.Link isActive={page === current} aria-label={String(page)}>{page}</Pagination.Link>}
          </Pagination.Item>
        ))}
        <Pagination.Item>
          <Pagination.Next aria-label="下一页"><Pagination.NextIcon /></Pagination.Next>
        </Pagination.Item>
      </Pagination.Content>
    </Pagination>
  );
}

function App() {
  return (
    <div style={{ maxWidth: 760, margin: '0 auto', display: 'grid', gap: 24 }}>
      <Bar label="项目分页" current={3} />
      <Bar label="审计日志分页，当前在第 1 页" current={1} atStart />
    </div>
  );
}

createRoot(document.querySelector('main')).render(<App />);
