import { createRoot } from 'react-dom/client';
import { Button } from '@ui-sdk/react/button';
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from '@ui-sdk/react/popover';
import { FileText, SlidersHorizontal } from 'lucide-react';

// The same two panels as `scripts/compare/hero/popover.jsx`: one that names itself
// and carries two answers, and one whose trigger is narrow and whose copy has to
// wrap at the panel's max width.
const view = location.pathname.slice(1);

const stage = { display: 'grid', gap: 16, justifyItems: 'center', paddingBlock: 48, inlineSize: '100%' };
const actions = { display: 'flex', justifyContent: 'space-between', gap: 8 };
const meta = { display: 'grid', gap: 4 };
const file = { margin: 0, fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', lineHeight: 1.55, overflowWrap: 'anywhere' };

function ViewOptions() {
  return (
    <Popover>
      <PopoverTrigger>
        <SlidersHorizontal aria-hidden="true" />
        视图选项
      </PopoverTrigger>
      <PopoverContent side="bottom" align="start">
        <PopoverTitle>视图选项</PopoverTitle>
        <PopoverDescription>调整列表密度，立即生效。</PopoverDescription>
        <div style={actions}>
          <Button>紧凑行高</Button>
          <PopoverClose data-variant="primary">完成</PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  );
}

function ExportLog({ long }) {
  return (
    <Popover>
      <PopoverTrigger data-variant="outline">
        <FileText aria-hidden="true" />
        导出
      </PopoverTrigger>
      <PopoverContent side="bottom" align="start">
        <PopoverTitle>导出审计日志</PopoverTitle>
        <PopoverDescription>
          {long
            ? '导出「审计日志 · 2026-11-12」的全部操作记录，包含成员目录的加入与离场、计费后台的审批，以及发布面板的回滚。文件较大，生成约需两分钟，完成后会通知林知。'
            : '导出 1,284 条操作记录，含已离场成员。'}
        </PopoverDescription>
        <div style={meta}>
          <p style={file}>{long ? '审计日志-2026-11-12-全部成员导出-含已离场成员.csv' : '审计日志-2026-11-12.csv'}</p>
          <span className="field-hint">4.2 MB · 1,284 条记录 · 陈默 发起</span>
        </div>
        <div style={actions}>
          <PopoverClose data-variant="ghost">取消</PopoverClose>
          <PopoverClose data-variant="primary">开始导出</PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  );
}

createRoot(document.querySelector('main')).render(
  <div id="panel" style={stage}>
    {view === 'long' ? <ExportLog long /> : view === 'narrow' ? <ExportLog /> : <ViewOptions />}
  </div>,
);
