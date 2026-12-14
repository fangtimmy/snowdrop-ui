import { Button } from '@ui-sdk/react/button';
import { Toast } from '@ui-sdk/react/toast';
import { CircleCheck, CircleX, Info, TriangleAlert } from 'lucide-react';
import { useDemoState, Demo, Snippet } from './parts';


/** The `notices` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'notices',
  group: '反馈与数据',
  order: 21,
  title: '提示条',
  note: '页面内的持久说明；比 Toast 更适合需要停留、带操作或和表单并排的反馈。',
};

export default function Demo_notices() {
  const demo = useDemoState();
  const { saved, setSaved, dense, setDense, toolbarFilter, setToolbarFilter, view, setView, due, setDue, showDone, setShowDone, density, setDensity, owner, setOwner, page, setPage, action, setAction, saveNote, setSaveNote, toaster, indeterminate, notify } = demo;
  void saved; void setSaved; void dense; void setDense; void toolbarFilter; void setToolbarFilter;
  void view; void setView; void due; void setDue; void showDone; void setShowDone;
  void density; void setDensity; void owner; void setOwner; void page; void setPage;
  void action; void setAction; void saveNote; void setSaveNote; void toaster;
  void indeterminate; void notify;
  return (
    <>
          <Demo label="状态">
            <div className="notice-stack">
              <div className="notice" data-tone="info" role="status">
                <Info className="notice-icon" aria-hidden="true" />
                <div className="notice-body">
                  <p className="notice-title">有新版本可用</p>
                  <p className="notice-description">刷新页面即可使用 0.8.0。</p>
                </div>
              </div>
              <div className="notice" data-tone="success">
                <CircleCheck className="notice-icon" aria-hidden="true" />
                <div className="notice-body">
                  <p className="notice-title">成员邀请已发送</p>
                  <p className="notice-description">对方接受后会出现在成员列表。</p>
                </div>
              </div>
              <div className="notice" data-tone="warning">
                <TriangleAlert className="notice-icon" aria-hidden="true" />
                <div className="notice-body">
                  <p className="notice-title">存储空间接近上限</p>
                  <p className="notice-description">已使用 92%，建议清理历史版本。</p>
                </div>
              </div>
              <div className="notice" data-tone="danger">
                <CircleX className="notice-icon" aria-hidden="true" />
                <div className="notice-body">
                  <p className="notice-title">同步失败</p>
                  <p className="notice-description">网络连接中断，稍后会自动重试。</p>
                </div>
              </div>
            </div>
          </Demo>
          <Demo label="带操作">
            <div className="notice" data-tone="warning">
              <TriangleAlert className="notice-icon" aria-hidden="true" />
              <div className="notice-body">
                <p className="notice-title">上传被暂停</p>
                <p className="notice-description">一次最多上传 20 个文件。</p>
              </div>
              <Button data-size="sm" data-variant="ghost">查看限制</Button>
            </div>
          </Demo>
          <Snippet code={'<div className="notice" data-tone="warning" role="status">\n  <TriangleAlert className="notice-icon" aria-hidden="true" />\n  <div className="notice-body">\n    <p className="notice-title">存储空间接近上限</p>\n    <p className="notice-description">已使用 92%，建议清理历史版本。</p>\n  </div>\n  <Button data-size="sm" data-variant="ghost">清理</Button>\n</div>'} />
        
    </>
  );
}
