import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@ui-sdk/react/dialog';
import { Trash2, X } from 'lucide-react';

export const meta = {
  order: 2,
  label: '危险操作确认',
  note: '取消、Esc、遮罩或右上角关闭按钮均可退出，随后焦点回到触发按钮。',
};

export default function DialogConfirm() {
  return (
    <div className="stack">
      <div className="row">
        <Dialog>
          <DialogTrigger data-variant="danger" data-size="sm">
            <Trash2 aria-hidden="true" />
            删除项目
          </DialogTrigger>
          <DialogBackdrop />
          <DialogContent>
            <div className="stack">
              <DialogTitle>删除「设计系统」？</DialogTitle>
              <DialogDescription>项目会移入回收站，30 天后永久删除。此操作无法撤销。</DialogDescription>
            </div>
            <div className="dialog-actions">
              <DialogClose>取消</DialogClose>
              <DialogClose data-variant="danger">确认删除</DialogClose>
            </div>
            <DialogClose data-size="icon-sm" data-variant="ghost" aria-label="关闭对话框">
              <X aria-hidden="true" />
            </DialogClose>
          </DialogContent>
        </Dialog>
      </div>
      <p className="field-hint">Esc 或点击遮罩关闭；关闭后焦点回到触发按钮。</p>
    </div>
  );
}
