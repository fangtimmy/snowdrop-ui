import {
  Pagination,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
  type PaginationRangeItem,
} from '@ui-sdk/react/pagination';
import { ChevronLeft, ChevronRight } from 'kubai-icons-react/line';

export const meta = {
  order: 2,
  label: '页数很多',
  note: '24 页时中间折叠成省略号：当前页和左右邻居留在窗口里，两端的第 1 页和最后一页不动。',
};

const total = 480;
const pageSize = 20;
const pages = total / pageSize;

function PageItems({ items }: { items: PaginationRangeItem[] }) {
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

export default function PaginationNarrow() {
  return (
    <div className="stack">
      <Pagination aria-label="审计日志分页" total={total} pageSize={pageSize} defaultPage={12}>
        <PaginationList>
          {({ items }) => (
            <>
              <PaginationItem>
                <PaginationPrevious aria-label="上一页"><ChevronLeft trigger="auto" /></PaginationPrevious>
              </PaginationItem>
              <PageItems items={items} />
              <PaginationItem>
                <PaginationNext aria-label="下一页"><ChevronRight trigger="auto" /></PaginationNext>
              </PaginationItem>
            </>
          )}
        </PaginationList>
      </Pagination>
      <span className="field-hint">
        审计日志共 {total} 条，每页 {pageSize} 条，所以有 {pages} 页。
      </span>
    </div>
  );
}
