import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@ui-sdk/react/dialog';
import { X } from 'lucide-react';

export const meta = {
  order: 1,
  label: '打开状态',
  note: '对话框本身：标题点明对象，说明写清后果，回答在右下，关闭在右上。',
};

/**
 * The open state, drawn in the flow. `inline` is the SDK's own escape from the
 * top layer: it renders the same dialog node where it is written, so the page
 * that documents it can show it without covering itself. It is left
 * non-modal, because a preview that made the rest of the page inert would be a
 * dialog that behaves nothing like a picture. It also refuses the initial
 * focus: a picture must not take the keyboard away from the page on load.
 */
export default function DialogOpen() {
  return (
    <div className="dialog-stage">
      <Dialog defaultOpen modal={false}>
        <DialogBackdrop />
        <DialogContent inline initialFocus="none">
          <DialogTitle>删除「设计系统」？</DialogTitle>
          <DialogDescription>项目会移入回收站，30 天后永久删除。此操作无法撤销。</DialogDescription>
          <div className="dialog-actions">
            <DialogClose data-size="sm">取消</DialogClose>
            <DialogClose data-size="sm" data-variant="danger">确认删除</DialogClose>
          </div>
          <DialogClose data-size="icon-sm" data-variant="ghost" aria-label="关闭对话框">
            <X aria-hidden="true" />
          </DialogClose>
        </DialogContent>
      </Dialog>
    </div>
  );
}
