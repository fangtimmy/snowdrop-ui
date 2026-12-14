import { Button } from '@ui-sdk/react/button';
import { Plus, SlidersHorizontal } from 'lucide-react';
import { useDemoState, Demo, Snippet } from './parts';


/** The `buttons` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'buttons',
  group: '动作',
  order: 2,
  title: '按钮',
  note: '一组操作里只保留一个主按钮。默认按钮承担多数动作，幽灵按钮降低权重。',
};

export default function Demo_buttons() {
  const demo = useDemoState();
  const { saved, setSaved, dense, setDense, toolbarFilter, setToolbarFilter, view, setView, due, setDue, showDone, setShowDone, density, setDensity, owner, setOwner, page, setPage, action, setAction, saveNote, setSaveNote, toaster, indeterminate, notify } = demo;
  void saved; void setSaved; void dense; void setDense; void toolbarFilter; void setToolbarFilter;
  void view; void setView; void due; void setDue; void showDone; void setShowDone;
  void density; void setDensity; void owner; void setOwner; void page; void setPage;
  void action; void setAction; void saveNote; void setSaveNote; void toaster;
  void indeterminate; void notify;
  return (
    <>
          <Demo label="变体">
            <div className="row">
              <Button>取消</Button>
              <Button data-variant="primary">保存更改</Button>
              <Button data-variant="ghost">更多</Button>
              <Button data-variant="danger">删除</Button>
            </div>
          </Demo>
          <Demo label="尺寸与图标">
            <div className="row">
              <Button data-size="sm">小号</Button>
              <Button>默认</Button>
              <Button data-size="lg">大号</Button>
              <Button data-size="icon" data-variant="ghost" aria-label="新建项目"><Plus size={16} aria-hidden="true" /></Button>
              <Button data-size="icon-sm" data-variant="ghost" aria-label="筛选"><SlidersHorizontal size={14} aria-hidden="true" /></Button>
            </div>
          </Demo>
          <Demo label="状态">
            <div className="row">
              <Button disabled>不可用</Button>
              <Button data-variant="primary" onClick={() => new Promise((resolve) => setTimeout(resolve, 1400))}>模拟保存</Button>
              <Button data-variant="danger" onClick={() => new Promise((resolve) => setTimeout(resolve, 1400))}>删除中</Button>
            </div>
          </Demo>
          <Snippet code={'import { Button } from "@ui-sdk/react/button";\n\n<Button>取消</Button>\n<Button data-variant="primary">保存更改</Button>\n<Button data-size="icon" data-variant="ghost" aria-label="新建项目">\n  <PlusIcon aria-hidden="true" />\n</Button>'} />
        
    </>
  );
}
