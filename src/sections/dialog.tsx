import { AlertDialog, AlertDialogBackdrop, AlertDialogClose, AlertDialogContent, AlertDialogDescription, AlertDialogTitle, AlertDialogTrigger } from '@ui-sdk/react/alert-dialog';
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@ui-sdk/react/dialog';
import { Trash2 } from 'lucide-react';
import { useSharedAction, setAction, Demo, Snippet } from './parts';

/** The `dialog` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'dialog',
  group: '结构',
  order: 15,
  title: '对话框',
  note: '只在需要确认或补充信息时打断；Dialog 可以点遮罩关闭，AlertDialog 必须明确回答，焦点都由 SDK 管理。',
};

export default function Demo_dialog() {
  const action = useSharedAction();

  return (
    <>
          <Demo label="危险操作确认">
            <div className="row">
              <Dialog>
                <DialogTrigger data-variant="danger" data-size="sm">
                  <Trash2 aria-hidden="true" />
                  删除项目
                </DialogTrigger>
                <DialogBackdrop />
                <DialogContent>
                  <div>
                    <DialogTitle>删除「设计系统」？</DialogTitle>
                    <DialogDescription>项目会移入回收站，30 天后永久删除。此操作无法撤销。</DialogDescription>
                  </div>
                  <div className="dialog-actions">
                    <DialogClose data-variant="ghost">取消</DialogClose>
                    <DialogClose data-variant="danger">确认删除</DialogClose>
                  </div>
                </DialogContent>
              </Dialog>
              <span className="hint">Esc 或点击遮罩关闭，焦点回到触发按钮。</span>
            </div>
          </Demo>
          <Demo label="不可撤销的确认">
            <div className="row">
              <AlertDialog>
                <AlertDialogTrigger data-variant="danger" data-size="sm">
                  <Trash2 aria-hidden="true" />
                  删除工作区
                </AlertDialogTrigger>
                <AlertDialogBackdrop />
                <AlertDialogContent>
                  <div>
                    <AlertDialogTitle>删除「设计系统」工作区？</AlertDialogTitle>
                    <AlertDialogDescription>所有项目、成员和集成会永久删除。此操作无法撤销。</AlertDialogDescription>
                  </div>
                  <div className="dialog-actions">
                    <AlertDialogClose data-variant="ghost">取消</AlertDialogClose>
                    <AlertDialogClose
                      data-variant="danger"
                      value="confirm"
                      action={() => setAction('确认删除工作区')}
                    >
                      确认删除
                    </AlertDialogClose>
                  </div>
                </AlertDialogContent>
              </AlertDialog>
              <span className="hint">点击遮罩不会关闭；Esc 关闭并把焦点还给触发按钮。</span>
              <span className="hint">上一次：{action}</span>
            </div>
          </Demo>
          <Snippet code={`import {
  Dialog, DialogBackdrop, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger,
} from "@ui-sdk/react/dialog";

export const ProjectDialog = () => (
  <Dialog>
    <DialogTrigger>项目详情</DialogTrigger>
    <DialogBackdrop />
    <DialogContent>
      <DialogTitle>设计系统</DialogTitle>
      <DialogDescription>包含 12 个项目，4 位成员。</DialogDescription>
      <DialogClose>关闭</DialogClose>
    </DialogContent>
  </Dialog>
);`} />
          <Snippet code={`import {
  AlertDialog, AlertDialogBackdrop, AlertDialogClose, AlertDialogContent,
  AlertDialogDescription, AlertDialogTitle, AlertDialogTrigger,
} from "@ui-sdk/react/alert-dialog";

export const DeleteWorkspace = ({ onDelete }: { onDelete: () => void }) => (
  <AlertDialog>
    <AlertDialogTrigger data-variant="danger">删除工作区</AlertDialogTrigger>
    <AlertDialogBackdrop />
    <AlertDialogContent>
      <AlertDialogTitle>删除工作区？</AlertDialogTitle>
      <AlertDialogDescription>此操作无法撤销。</AlertDialogDescription>
      <div className="dialog-actions">
        <AlertDialogClose data-variant="ghost">取消</AlertDialogClose>
        <AlertDialogClose data-variant="danger" value="confirm" action={onDelete}>
          确认删除
        </AlertDialogClose>
      </div>
    </AlertDialogContent>
  </AlertDialog>
);`} />
        
    </>
  );
}
