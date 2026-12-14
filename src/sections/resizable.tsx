import { useDemoState, Demo, ResizableExample } from './parts';


/** The `resizable` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'resizable',
  group: '结构',
  order: 18,
  title: '可拖拽分栏',
  note: '拖分隔线调整导航宽度，拖过阈值收起。聚焦分隔线后可用方向键调整，Enter 收起或恢复，拖动时 Escape 取消。',
};

export default function Demo_resizable() {
  const demo = useDemoState();
  const { saved, setSaved, dense, setDense, toolbarFilter, setToolbarFilter, view, setView, due, setDue, showDone, setShowDone, density, setDensity, owner, setOwner, page, setPage, action, setAction, saveNote, setSaveNote, toaster, indeterminate, notify } = demo;
  void saved; void setSaved; void dense; void setDense; void toolbarFilter; void setToolbarFilter;
  void view; void setView; void due; void setDue; void showDone; void setShowDone;
  void density; void setDensity; void owner; void setOwner; void page; void setPage;
  void action; void setAction; void saveNote; void setSaveNote; void toaster;
  void indeterminate; void notify;
  return (
    <>
          <Demo label="可折叠侧栏"><ResizableExample /></Demo>
        
    </>
  );
}
