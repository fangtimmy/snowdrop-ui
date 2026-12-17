import { useState } from 'react';
import {
  Combobox, ComboboxChip, ComboboxChipRemove, ComboboxChips, ComboboxContent, ComboboxEmpty,
  ComboboxInput, ComboboxItem, ComboboxItemIndicator, ComboboxItemText, ComboboxLabel, ComboboxList,
  ComboboxValue,
} from '@ui-sdk/react/combobox';
import { Check, X } from 'kubai-icons-react/line';

export const meta = {
  order: 2,
  label: '多选',
  note: '选中的值变成 chip，列表留在原地可以接着选；Backspace 删掉最后一个。',
};

const tags = [
  { value: 'design', label: '设计系统' },
  { value: 'components', label: '组件库' },
  { value: 'docs', label: '文档' },
  { value: 'a11y', label: '无障碍' },
  { value: 'motion', label: '动效' },
];

const labelOf = (value: string) => tags.find((tag) => tag.value === value)?.label ?? value;

export default function ComboboxMultiple() {
  const [field, setField] = useState<HTMLDivElement | null>(null);

  return (
    <div className="row">
      <Combobox multiple name="tags" defaultValue={['design', 'docs']} itemToLabel={labelOf}>
        <div className="field">
          <ComboboxLabel className="field-label">标签</ComboboxLabel>
          <ComboboxChips ref={setField}>
            <ComboboxValue>
              {(state) => (state.value as string[]).map((value) => (
                <ComboboxChip key={value} value={value}>
                  {labelOf(value)}
                  <ComboboxChipRemove aria-label={`移除 ${labelOf(value)}`}>
                    <X trigger="auto" />
                  </ComboboxChipRemove>
                </ComboboxChip>
              ))}
            </ComboboxValue>
            <ComboboxInput placeholder="添加标签…" />
          </ComboboxChips>
          <span className="field-hint">选择后继续留在列表；Backspace 删除最后一个。</span>
        </div>
        <ComboboxContent anchor={field} sideOffset={8}>
          <ComboboxEmpty>没有匹配的标签。</ComboboxEmpty>
          <ComboboxList>
            {tags.map((tag) => (
              <ComboboxItem key={tag.value} value={tag.value} label={tag.label}>
                <ComboboxItemText />
                <ComboboxItemIndicator><Check trigger="auto" /></ComboboxItemIndicator>
              </ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}
