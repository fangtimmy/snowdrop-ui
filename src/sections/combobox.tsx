import {
  Combobox,
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxChips,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxItemText,
  ComboboxLabel,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from '@ui-sdk/react/combobox';
import { Check, ChevronDown, Search, X } from 'lucide-react';
import { Demo, Snippet, labelOf, members, tags } from './parts';

/** The `combobox` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'combobox',
  group: '输入',
  order: 13,
  title: '组合框',
  note: '输入即筛选；值是列表中的选项，关闭时回到已选标签，而不是保留临时查询。',
};

export default function Demo_combobox() {
  return (
    <>
          <Demo label="单选">
            <div className="combobox-demo">
              <Combobox name="assignee" defaultValue="lin" itemToLabel={(value) => labelOf(members, value)}>
                <div className="field">
                  <ComboboxLabel className="field-label">负责人</ComboboxLabel>
                  <div className="input-group">
                    <Search aria-hidden="true" />
                    <ComboboxInput className="input" placeholder="搜索成员…" />
                    <ComboboxTrigger className="input-action" aria-label="显示成员">
                      <ChevronDown aria-hidden="true" />
                    </ComboboxTrigger>
                  </div>
                  <span className="field-hint">↑ ↓ 移动，Enter 选择；Esc 回到已选值。</span>
                </div>
                <ComboboxContent>
                  <ComboboxEmpty>没有匹配的成员。</ComboboxEmpty>
                  <ComboboxList>
                    {members.map((member) => (
                      <ComboboxItem key={member.value} value={member.value} label={member.label}>
                        <ComboboxItemText />
                        <ComboboxItemIndicator><Check aria-hidden="true" /></ComboboxItemIndicator>
                      </ComboboxItem>
                    ))}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </div>
          </Demo>
          <Demo label="多选">
            <div className="combobox-demo">
              <Combobox
                multiple
                name="tags"
                defaultValue={['design', 'docs']}
                itemToLabel={(value) => labelOf(tags, value)}
              >
                <div className="field">
                  <ComboboxLabel className="field-label">标签</ComboboxLabel>
                  <ComboboxChips>
                    <ComboboxValue>
                      {(state) => (state.value as string[]).map((value) => (
                        <ComboboxChip key={value} value={value}>
                          {labelOf(tags, value)}
                          <ComboboxChipRemove aria-label={`移除 ${labelOf(tags, value)}`}>
                            <X aria-hidden="true" />
                          </ComboboxChipRemove>
                        </ComboboxChip>
                      ))}
                    </ComboboxValue>
                    <ComboboxInput placeholder="添加标签…" />
                  </ComboboxChips>
                  <span className="field-hint">选择后继续留在列表；Backspace 删除最后一个。</span>
                </div>
                <ComboboxContent>
                  <ComboboxEmpty>没有匹配的标签。</ComboboxEmpty>
                  <ComboboxList>
                    {tags.map((tag) => (
                      <ComboboxItem key={tag.value} value={tag.value} label={tag.label}>
                        <ComboboxItemText />
                        <ComboboxItemIndicator><Check aria-hidden="true" /></ComboboxItemIndicator>
                      </ComboboxItem>
                    ))}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </div>
          </Demo>
          <Snippet code={`import {
  Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxLabel, ComboboxList,
} from "@ui-sdk/react/combobox";

const members = [{ value: "lin", label: "林知" }, { value: "chen", label: "陈默" }];

export const MemberSearch = () => (
  <Combobox name="assignee" items={members}>
    <ComboboxLabel className="field-label">负责人</ComboboxLabel>
    <ComboboxInput className="input" placeholder="搜索成员" />
    <ComboboxContent>
      <ComboboxEmpty>没有匹配的成员。</ComboboxEmpty>
      <ComboboxList />
    </ComboboxContent>
  </Combobox>
);`} />
        
    </>
  );
}
