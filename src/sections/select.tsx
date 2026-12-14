import { useState } from 'react';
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
import { Demo, Snippet } from './parts';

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
  const [owner, setOwner] = useState('lin');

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
          <Snippet code={`import {
  Select, SelectContent, SelectItem, SelectItemIndicator, SelectLabel, SelectTrigger, SelectValue,
} from "@ui-sdk/react/select";

export const OwnerSelect = () => (
  <Select name="owner" defaultValue="lin">
    <SelectLabel>负责人</SelectLabel>
    <SelectTrigger><SelectValue placeholder="选择成员" /></SelectTrigger>
    <SelectContent>
      <SelectItem value="lin">林知<SelectItemIndicator aria-hidden="true">✓</SelectItemIndicator></SelectItem>
      <SelectItem value="chen">陈默<SelectItemIndicator aria-hidden="true">✓</SelectItemIndicator></SelectItem>
    </SelectContent>
  </Select>
);`} />
        
    </>
  );
}
