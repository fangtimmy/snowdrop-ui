import { Button } from '@ui-sdk/react/button';
import { LayoutGrid, Plus } from 'lucide-react';
import { useDemoState, Demo, Snippet } from './parts';


/** The `empty` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'empty',
  group: '反馈与数据',
  order: 22,
  title: '空状态',
  note: '没有内容时给出原因和下一步，不只留一片空白。',
};

export default function Demo_empty() {
  const demo = useDemoState();
  const { saved, setSaved, dense, setDense, toolbarFilter, setToolbarFilter, view, setView, due, setDue, showDone, setShowDone, density, setDensity, owner, setOwner, page, setPage, action, setAction, saveNote, setSaveNote, toaster, indeterminate, notify } = demo;
  void saved; void setSaved; void dense; void setDense; void toolbarFilter; void setToolbarFilter;
  void view; void setView; void due; void setDue; void showDone; void setShowDone;
  void density; void setDensity; void owner; void setOwner; void page; void setPage;
  void action; void setAction; void saveNote; void setSaveNote; void toaster;
  void indeterminate; void notify;
  return (
    <>
          <Demo label="没有项目">
            <div className="empty-state">
              <span className="empty-state-icon"><LayoutGrid aria-hidden="true" /></span>
              <p className="empty-state-title">还没有项目</p>
              <p className="empty-state-description">新建项目后，成员、文件和部署会出现在这里。</p>
              <div className="empty-state-actions">
                <Button data-size="sm" data-variant="primary"><Plus aria-hidden="true" />新建项目</Button>
                <Button data-size="sm" data-variant="ghost">查看示例</Button>
              </div>
            </div>
          </Demo>
          <Snippet code={'<div className="empty-state">\n  <span className="empty-state-icon"><LayoutGrid aria-hidden="true" /></span>\n  <p className="empty-state-title">还没有项目</p>\n  <p className="empty-state-description">新建项目后，成员、文件和部署会出现在这里。</p>\n  <div className="empty-state-actions">\n    <Button data-size="sm" data-variant="primary">新建项目</Button>\n  </div>\n</div>'} />
        
    </>
  );
}
