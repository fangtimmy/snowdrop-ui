import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@ui-sdk/react/select';
import { Check, ChevronDown } from 'lucide-react';
import { useDemoState, Demo, Snippet } from './parts';


/** The `select` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'select',
  group: '输入',
  order: 10,
  title: '选择器',
  note: '灰底是当前高亮，勾号是已选值；输入首字母可跳到相应选项。',
};

export default function Demo_select() {
  const demo = useDemoState();
  const { saved, setSaved, dense, setDense, toolbarFilter, setToolbarFilter, view, setView, due, setDue, showDone, setShowDone, density, setDensity, owner, setOwner, page, setPage, action, setAction, saveNote, setSaveNote, toaster, indeterminate, notify } = demo;
  void saved; void setSaved; void dense; void setDense; void toolbarFilter; void setToolbarFilter;
  void view; void setView; void due; void setDue; void showDone; void setShowDone;
  void density; void setDensity; void owner; void setOwner; void page; void setPage;
  void action; void setAction; void saveNote; void setSaveNote; void toaster;
  void indeterminate; void notify;
  return (
    <>
          <Demo label="选择负责人">
            <div className="field select-field">
              <Select name="owner" value={owner} onValueChange={(next) => setOwner(next ?? '')}>
                <SelectLabel>负责人</SelectLabel>
                <span className="popover-anchor" id="owner-anchor">
                  <SelectTrigger>
                    <SelectValue placeholder="选择成员" />
                    <ChevronDown aria-hidden="true" />
                  </SelectTrigger>
                </span>
                <SelectContent anchor="#owner-anchor" side="bottom" align="start">
                  <SelectItem value="lin">林知<SelectItemIndicator><Check aria-hidden="true" /></SelectItemIndicator></SelectItem>
                  <SelectItem value="chen">陈默<SelectItemIndicator><Check aria-hidden="true" /></SelectItemIndicator></SelectItem>
                  <SelectItem value="zhou">周野<SelectItemIndicator><Check aria-hidden="true" /></SelectItemIndicator></SelectItem>
                  <SelectSeparator />
                  <SelectItem value="none" disabled>未分配</SelectItem>
                </SelectContent>
              </Select>
              <span className="field-hint">当前：{owner === 'lin' ? '林知' : owner === 'chen' ? '陈默' : owner === 'zhou' ? '周野' : '未分配'}</span>
            </div>
          </Demo>
          <Snippet code={'<Select name="owner" value={owner} onValueChange={setOwner}>\n  <SelectLabel>负责人</SelectLabel>\n  <SelectTrigger>\n    <SelectValue placeholder="选择成员" />\n    <ChevronDown aria-hidden="true" />\n  </SelectTrigger>\n  <SelectContent>\n    <SelectItem value="lin">林知<SelectItemIndicator><Check aria-hidden="true" /></SelectItemIndicator></SelectItem>\n    <SelectItem value="chen">陈默<SelectItemIndicator><Check aria-hidden="true" /></SelectItemIndicator></SelectItem>\n  </SelectContent>\n</Select>'} />
        
    </>
  );
}
