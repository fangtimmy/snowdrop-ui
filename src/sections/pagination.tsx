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
import { Demo, Snippet } from './parts';

/** The `pagination` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'pagination',
  group: '反馈与数据',
  order: 26,
  title: '分页',
  note: '页面链接保持 28px 方形节奏；两端的步骤仍可获得焦点，只是标记为禁用。',
};

export default function Demo_pagination() {
  const [page, setPage] = useState(3);

  return (
    <>
          <Demo label="页码">
            <div className="pagination-demo">
              <Pagination aria-label="项目分页" pageCount={12} page={page} onPageChange={setPage}>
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
              <span className="hint">第 {page} / 12 页 · 共 236 项</span>
            </div>
          </Demo>
          <Snippet code={'<Pagination aria-label="项目分页" pageCount={12} page={page} onPageChange={setPage}>\n  <PaginationList>\n    {({ items }) => (\n      <>\n        <PaginationItem>\n          <PaginationPrevious aria-label="上一页"><ChevronLeft /></PaginationPrevious>\n        </PaginationItem>\n        {items.map((item) =>\n          typeof item === "number" ? (\n            <PaginationItem key={item}><PaginationLink page={item} /></PaginationItem>\n          ) : (\n            <PaginationItem key={item}><PaginationEllipsis /></PaginationItem>\n          ),\n        )}\n        <PaginationItem>\n          <PaginationNext aria-label="下一页"><ChevronRight /></PaginationNext>\n        </PaginationItem>\n      </>\n    )}\n  </PaginationList>\n</Pagination>'} />
        
    </>
  );
}
