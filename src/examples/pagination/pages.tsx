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
import { ChevronLeft, ChevronRight } from 'kubai-icons-react/line';

export const meta = {
  order: 1,
  label: '页码',
  note: '改变每页项目数和当前页两侧的页码数，查看省略号和总页数的变化。',
};

const total = 236;

export default function PaginationPages({
  pageSize = 20, siblings = 1, disabled = false,
}: {
  pageSize?: 20 | 30 | 50;
  siblings?: 1 | 0 | 2;
  disabled?: boolean;
}) {
  const [current, setPage] = useState(3);
  const pages = Math.ceil(total / pageSize);
  const page = Math.min(current, pages);

  return (
    <div className="stack">
      <Pagination
        aria-label="项目分页"
        total={total}
        pageSize={pageSize}
        siblings={siblings}
        disabled={disabled}
        page={page}
        onPageChange={setPage}
      >
        <PaginationList>
          {({ items }) => (
            <>
              <PaginationItem>
                <PaginationPrevious aria-label="上一页"><ChevronLeft trigger="auto" /></PaginationPrevious>
              </PaginationItem>
              {items.map((item, index) => (
                <PaginationItem key={typeof item === 'number' ? item : `gap-${index}`}>
                  {typeof item === 'number' ? <PaginationLink page={item} /> : <PaginationEllipsis />}
                </PaginationItem>
              ))}
              <PaginationItem>
                <PaginationNext aria-label="下一页"><ChevronRight trigger="auto" /></PaginationNext>
              </PaginationItem>
            </>
          )}
        </PaginationList>
      </Pagination>
      <span className="field-hint">
        第 {page} / {pages} 页 · 共 {total} 项
      </span>
    </div>
  );
}
