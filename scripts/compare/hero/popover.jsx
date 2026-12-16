import { createRoot } from 'react-dom/client';
import { Button, Description, Popover } from '@heroui/react';
import { FileText, SlidersHorizontal } from 'lucide-react';

// The same two panels as `scripts/compare/popover.jsx`: one that names itself and
// carries two answers, and one whose trigger is narrow and whose copy has to wrap
// at the panel's max width. Screenshots are taken after the real trigger is
// pressed, so what is measured is the open panel.
const view = location.pathname.slice(1);

const stage = { display: 'grid', gap: 16, justifyItems: 'center', paddingBlock: 48, inlineSize: '100%' };
// The reference's panel has no opinion on the space between its blocks — an app
// writes it. Both fixtures therefore lay the same three bands out with the same
// 12, so the panel's padding, radius and height are what is being compared.
const column = { display: 'grid', gap: 12 };
const actions = { display: 'flex', justifyContent: 'space-between', gap: 8 };
const meta = { display: 'grid', gap: 4 };
const file = { margin: 0, fontFamily: 'ui-monospace', fontSize: 12, lineHeight: 1.55, overflowWrap: 'anywhere' };
const note = { margin: 0, color: 'var(--muted)', fontSize: 12 };

function ViewOptions() {
  return (
    <Popover>
      <Popover.Trigger>
        <Button variant="tertiary">
          <SlidersHorizontal size={16} aria-hidden />
          视图选项
        </Button>
      </Popover.Trigger>
      <Popover.Content placement="bottom start">
        <Popover.Dialog>
          <div style={column}>
            <Popover.Heading>视图选项</Popover.Heading>
            <Description>调整列表密度，立即生效。</Description>
            <div style={actions}>
              <Button variant="tertiary">紧凑行高</Button>
              <Button variant="primary">完成</Button>
            </div>
          </div>
        </Popover.Dialog>
      </Popover.Content>
    </Popover>
  );
}

function ExportLog({ long }) {
  return (
    <Popover>
      <Popover.Trigger>
        <Button variant="outline">
          <FileText size={16} aria-hidden />
          导出
        </Button>
      </Popover.Trigger>
      <Popover.Content placement="bottom start">
        <Popover.Dialog>
          <div style={column}>
            <Popover.Heading>导出审计日志</Popover.Heading>
            <Description>
              {long
                ? '导出「审计日志 · 2026-11-12」的全部操作记录，包含成员目录的加入与离场、计费后台的审批，以及发布面板的回滚。文件较大，生成约需两分钟，完成后会通知林知。'
                : '导出 1,284 条操作记录，含已离场成员。'}
            </Description>
            <div style={meta}>
              <p style={file}>{long ? '审计日志-2026-11-12-全部成员导出-含已离场成员.csv' : '审计日志-2026-11-12.csv'}</p>
              <p style={note}>4.2 MB · 1,284 条记录 · 陈默 发起</p>
            </div>
            <div style={actions}>
              <Button variant="ghost">取消</Button>
              <Button variant="primary">开始导出</Button>
            </div>
          </div>
        </Popover.Dialog>
      </Popover.Content>
    </Popover>
  );
}

createRoot(document.querySelector('main')).render(
  <div id="panel" style={stage}>
    {view === 'long' ? <ExportLog long /> : view === 'narrow' ? <ExportLog /> : <ViewOptions />}
  </div>,
);
