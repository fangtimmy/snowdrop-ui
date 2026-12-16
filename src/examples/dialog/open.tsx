import { Button } from '@ui-sdk/react/button';
import { X } from 'lucide-react';

export const meta = {
  order: 1,
  label: '打开状态',
  note: '面板打开时：标题点明对象，说明写清后果，两个回答在右下，危险的那个用红色。',
};

/**
 * The open state, laid out in the flow. A real dialog is placed over the whole
 * page, so an example that opened one would cover the page it documents; the
 * panel carries the dialog's own parts instead: a title, the consequence, a
 * corner close and the two answers.
 */
export default function DialogOpen() {
  return (
    <div className="row">
      <div className="panel">
        <div className="panel-body">
          <div className="spread">
            <h3 className="panel-title">删除「设计系统」？</h3>
            <Button data-size="icon-sm" data-variant="ghost" aria-label="关闭对话框">
              <X aria-hidden="true" />
            </Button>
          </div>
          <p className="panel-description">项目会移入回收站，30 天后永久删除。此操作无法撤销。</p>
          <div className="dialog-actions">
            <Button data-size="sm" data-variant="ghost">取消</Button>
            <Button data-size="sm" data-variant="danger">确认删除</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
