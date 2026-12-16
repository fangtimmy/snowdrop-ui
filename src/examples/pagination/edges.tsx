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
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const meta = {
  order: 3,
  label: '首尾页',
  note: '第 1 页的上一页和第 24 页的下一页留在原位并可聚焦，只标记为不可用，所以行不会在翻页时抖动。',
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

export default function PaginationEdges() {
  return (
    <div className="stack">
      <Pagination aria-label="审计日志分页，当前在第 1 页" total={total} pageSize={pageSize} defaultPage={1}>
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
      <span className="field-hint">第 1 页：上一页留在原位，只是标记为不可用。</span>

      <Pagination aria-label={`审计日志分页，当前在第 ${pages} 页`} total={total} pageSize={pageSize} defaultPage={pages}>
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
      <span className="field-hint">第 {pages} 页：下一页留在原位，只是标记为不可用。</span>
    </div>
  );
}
