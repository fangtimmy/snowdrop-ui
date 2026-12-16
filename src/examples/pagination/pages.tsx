import { useState } from 'react';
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

export const meta = {
  order: 1,
  label: '页码',
  note: '12 页来自 236 项除以每页 20 项：页数、省略号和两端的步骤都由 SDK 算。',
};

const total = 236;
const pageSize = 20;

export default function PaginationPages() {
  const [page, setPage] = useState(3);

  return (
    <div className="stack">
      <Pagination
        aria-label="项目分页"
        total={total}
        pageSize={pageSize}
        page={page}
        onPageChange={setPage}
      >
        <PaginationList>
          {({ items }) => (
            <>
              <PaginationItem>
                <PaginationPrevious aria-label="上一页"><ChevronLeft aria-hidden="true" /></PaginationPrevious>
              </PaginationItem>
              {items.map((item, index) => (
                <PaginationItem key={typeof item === 'number' ? item : `gap-${index}`}>
                  {typeof item === 'number' ? <PaginationLink page={item} /> : <PaginationEllipsis />}
                </PaginationItem>
              ))}
              <PaginationItem>
                <PaginationNext aria-label="下一页"><ChevronRight aria-hidden="true" /></PaginationNext>
              </PaginationItem>
            </>
          )}
        </PaginationList>
      </Pagination>
      <span className="field-hint">
        第 {page} / {Math.ceil(total / pageSize)} 页 · 共 {total} 项
      </span>
    </div>
  );
}
