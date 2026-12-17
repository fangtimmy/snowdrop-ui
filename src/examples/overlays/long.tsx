import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from '@ui-sdk/react/popover';
import { FileText } from 'kubai-icons-react/line';
import type { CSSProperties } from 'react';

export const meta = {
  order: 3,
  label: '长文案',
  note: '面板最宽 320：说明在面板里折行，长文件名断成两行，浮层不横向撑开，按钮也不被挤走。',
};

const fileName: CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontSize: 'var(--text-xs)',
  lineHeight: 1.55,
  overflowWrap: 'anywhere',
};

export default function OverlayLongCopy() {
  return (
    <div className="stack">
      <span className="field-hint">点开面板看折行：说明、文件名、读数各占一行。</span>
      <span className="popover-anchor" id="export-log-anchor">
        <Popover>
          <PopoverTrigger data-variant="outline">
            <FileText trigger="auto" />
            导出审计日志
          </PopoverTrigger>
          <PopoverContent anchor="#export-log-anchor" side="bottom" align="start">
            <div>
              <PopoverTitle>导出审计日志</PopoverTitle>
              <PopoverDescription>
                导出「审计日志 · 2026-11-12」的全部操作记录，包含成员目录的加入与离场、计费后台的审批，以及发布面板的回滚。
                文件较大，生成约需两分钟，完成后会通知林知。
              </PopoverDescription>
            </div>
            <div className="stack" style={{ gap: 'var(--space-1)' }}>
              <span style={fileName}>审计日志-2026-11-12-全部成员导出-含已离场成员.csv</span>
              <span className="field-hint">4.2 MB · 1,284 条记录 · 陈默 发起</span>
            </div>
            <div className="spread">
              <PopoverClose data-variant="ghost">取消</PopoverClose>
              <PopoverClose data-variant="primary">开始导出</PopoverClose>
            </div>
          </PopoverContent>
        </Popover>
      </span>
    </div>
  );
}
