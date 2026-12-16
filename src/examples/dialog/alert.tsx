import { useState } from 'react';
import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@ui-sdk/react/alert-dialog';
import { CircleAlert, Trash2, X } from 'lucide-react';

export const meta = {
  order: 3,
  label: '不可撤销的确认',
  note: '点遮罩不会关，只能明确回答；Esc 仍是取消，焦点还给触发按钮。',
};

export default function DialogAlert() {
  const [confirmed, setConfirmed] = useState('还没有回答过');

  return (
    <div className="stack">
      <div className="row">
        <AlertDialog>
          <AlertDialogTrigger data-variant="danger" data-size="sm">
            <Trash2 aria-hidden="true" />
            删除工作区
          </AlertDialogTrigger>
          <AlertDialogBackdrop />
          <AlertDialogContent>
            <span className="dialog-icon">
              <CircleAlert aria-hidden="true" />
            </span>
            <div className="stack">
              <AlertDialogTitle>删除「设计系统」工作区？</AlertDialogTitle>
              <AlertDialogDescription>所有项目、成员和集成会永久删除。此操作无法撤销。</AlertDialogDescription>
            </div>
            <div className="dialog-actions">
              <AlertDialogClose>取消</AlertDialogClose>
              <AlertDialogClose
                data-variant="danger"
                value="confirm"
                action={() => setConfirmed('确认删除工作区')}
              >
                确认删除
              </AlertDialogClose>
            </div>
            <AlertDialogClose data-size="icon-sm" data-variant="ghost" aria-label="关闭对话框">
              <X aria-hidden="true" />
            </AlertDialogClose>
          </AlertDialogContent>
        </AlertDialog>
      </div>
      <p className="field-hint">点击遮罩不会关闭；Esc 关闭并把焦点还给触发按钮。</p>
      <output className="field-hint">上一次：{confirmed}</output>
    </div>
  );
}
