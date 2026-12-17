import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@ui-sdk/react/dialog';
import { X } from 'kubai-icons-react/line';

export const meta = {
  order: 1,
  label: '打开状态',
  note: '对话框本身：标题 16/500，说明 14 一档灰，回答在右下，关闭在右上。',
};

/**
 * The open state, drawn where it is written. `inline` is the SDK's own way out of
 * the top layer: it renders the same dialog node in place, so the page that
 * documents it can show it without covering itself. It stays non-modal, because
 * a preview that made the rest of the page inert would behave nothing like a
 * picture, and it refuses the initial focus, so a picture does not take the
 * keyboard away from the page on load.
 */
export default function DialogOpen({
  showClose = true, backdrop = true, danger = true,
}: {
  showClose?: boolean;
  backdrop?: boolean;
  danger?: boolean;
}) {
  return (
    <div className="dialog-stage">
      <Dialog defaultOpen modal={false}>
        {backdrop && <DialogBackdrop />}
        <DialogContent inline initialFocus="none">
          <DialogTitle>删除「设计系统」？</DialogTitle>
          <DialogDescription>项目会移入回收站，30 天后永久删除。此操作无法撤销。</DialogDescription>
          <div className="dialog-actions">
            <DialogClose>取消</DialogClose>
            <DialogClose data-variant={danger ? 'danger' : 'primary'}>确认删除</DialogClose>
          </div>
          {showClose && (
            <DialogClose data-size="icon-sm" aria-label="关闭对话框">
              <X trigger="auto" />
            </DialogClose>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
