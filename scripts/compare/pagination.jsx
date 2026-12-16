// Snowdrop side of the pagination suite: the SDK derives the page window, so the
// fixture only names the total and the page it starts on — the same twelve pages
// scripts/compare/hero/pagination.jsx spells out by hand.
import { createRoot } from 'react-dom/client';
import {
  Pagination,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
} from '@ui-sdk/react/pagination';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const total = 236;
const pageSize = 20;

function PageItems({ items }) {
  return (
    <>
      {items.map((item, index) => (
        <PaginationItem key={typeof item === 'number' ? item : `gap-${index}`}>
          {typeof item === 'number' ? <PaginationLink page={item} /> : <PaginationEllipsis />}
        </PaginationItem>
      ))}
    </>
  );
}

function Bar({ page, label }) {
  return (
    <Pagination aria-label={label} total={total} pageSize={pageSize} defaultPage={page}>
      <PaginationList>
        {({ items }) => (
          <>
            <PaginationItem>
              <PaginationPrevious aria-label="上一页"><ChevronLeft aria-hidden="true" /></PaginationPrevious>
            </PaginationItem>
            <PageItems items={items} />
            <PaginationItem>
              <PaginationNext aria-label="下一页"><ChevronRight aria-hidden="true" /></PaginationNext>
            </PaginationItem>
          </>
        )}
      </PaginationList>
    </Pagination>
  );
}

function App() {
  return (
    <div style={{ maxWidth: 760, margin: '0 auto', display: 'grid', gap: 24 }}>
      <Bar page={3} label="项目分页" />
      <Bar page={1} label="审计日志分页，当前在第 1 页" />
    </div>
  );
}

createRoot(document.querySelector('main')).render(<App />);
