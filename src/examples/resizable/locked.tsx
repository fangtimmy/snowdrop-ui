import { Resizable, ResizableHandle, ResizablePanel } from '@ui-sdk/react/resizable';

export const meta = {
  order: 3,
  label: '布局锁定',
  note: '锁定后分隔线不接指针也不进 Tab，两个面板保持原来的宽度；长文件名换行，不把面板撑宽。',
};

const files = [
  '设计系统-组件清单-2026-11-12.xlsx',
  '手册改版-章节评审记录-2026-11-12.md',
  '移动端工作台-交互走查-2026-11-05.pdf',
  '审计日志-2026-11-12-全部成员导出-含已离场成员.csv',
];

const figure = { fontVariantNumeric: 'tabular-nums' } as const;

export default function ResizableLocked() {
  return (
    <Resizable className="panel" disabled>
      <ResizablePanel defaultSize="180px" minSize="180px" maxSize="260px">
        <div className="panel-body">
          <div className="stack">
            <span className="field-label">文件</span>
            {files.map((file) => <span key={file}>{file}</span>)}
          </div>
        </div>
      </ResizablePanel>
      <ResizableHandle aria-label="调整文件列表宽度" />
      <ResizablePanel minSize={40}>
        <div className="panel-body">
          <div className="stack">
            <span className="field-label">审计日志-2026-11-12-全部成员导出-含已离场成员.csv</span>
            <span className="field-hint">布局由管理员锁定：分隔线不接指针，也不在 Tab 里。</span>
          </div>
          <div className="stack" style={{ gap: 'var(--space-1)', maxInlineSize: '20rem' }}>
            <div className="spread">
              <span className="field-hint">记录 · 2026-11-12</span>
              <span style={figure}>1,284</span>
            </div>
            <div className="spread">
              <span className="field-hint">导出人</span>
              <span>陈默</span>
            </div>
          </div>
        </div>
      </ResizablePanel>
    </Resizable>
  );
}
