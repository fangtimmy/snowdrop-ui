import {
  Autocomplete,
  AutocompleteClear,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteItemText,
  AutocompleteLabel,
  AutocompleteList,
  AutocompleteSeparator,
  AutocompleteStatus,
  AutocompleteTrigger,
} from '@ui-sdk/react/autocomplete';
import { ChevronDown, X } from 'lucide-react';
import { Demo, Snippet, members } from './parts';

/** The `autocomplete` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'autocomplete',
  group: '输入',
  order: 14,
  title: '自动补全',
  note: '字段里留下的是文字，不是选中的选项：列表给建议，列表里没有的名字也照样提交。',
};

// The five members are one pool split in two, so a group is a real section of
// the list and typing narrows both instead of repeating a name twice.
const recentValues = ['lin', 'chen', 'zhou'];
const recent = members.filter((member) => recentValues.includes(member.value));
const others = members.filter((member) => !recentValues.includes(member.value));

export default function Demo_autocomplete() {
  return (
    <>
          <Demo label="指派给 · 分组建议">
            <Autocomplete name="assignee">
              <div className="field" style={{ maxInlineSize: '20rem' }}>
                <AutocompleteLabel>指派给</AutocompleteLabel>
                <div className="input-group">
                  <AutocompleteInput className="input" placeholder="搜索成员…" />
                  <AutocompleteClear className="input-action" aria-label="清除负责人">
                    <X aria-hidden="true" />
                  </AutocompleteClear>
                  <AutocompleteTrigger className="input-action" aria-label="显示成员">
                    <ChevronDown aria-hidden="true" />
                  </AutocompleteTrigger>
                </div>
                <span className="field-hint">近期合作过的排在前面；输完直接回车即可指派。</span>
                <AutocompleteContent>
                  <AutocompleteEmpty>没有匹配的成员。</AutocompleteEmpty>
                  <AutocompleteList>
                    <AutocompleteGroup>
                      <AutocompleteGroupLabel>近期的</AutocompleteGroupLabel>
                      {recent.map((member) => (
                        <AutocompleteItem key={member.value} value={member.label}>
                          <AutocompleteItemText />
                        </AutocompleteItem>
                      ))}
                    </AutocompleteGroup>
                    <AutocompleteSeparator />
                    <AutocompleteGroup>
                      <AutocompleteGroupLabel>其他成员</AutocompleteGroupLabel>
                      {others.map((member) => (
                        <AutocompleteItem key={member.value} value={member.label}>
                          <AutocompleteItemText />
                        </AutocompleteItem>
                      ))}
                    </AutocompleteGroup>
                  </AutocompleteList>
                </AutocompleteContent>
              </div>
            </Autocomplete>
          </Demo>
          <Demo label="筛选到一个成员">
            <Autocomplete defaultOpen defaultValue="林知">
              <div className="field" style={{ maxInlineSize: '20rem' }}>
                <AutocompleteLabel>指派给</AutocompleteLabel>
                <div className="input-group">
                  <AutocompleteInput className="input" />
                  <AutocompleteClear className="input-action" aria-label="清除负责人">
                    <X aria-hidden="true" />
                  </AutocompleteClear>
                  <AutocompleteTrigger className="input-action" aria-label="显示成员">
                    <ChevronDown aria-hidden="true" />
                  </AutocompleteTrigger>
                </div>
                <AutocompleteContent>
                  <AutocompleteEmpty>没有匹配的成员。</AutocompleteEmpty>
                  <AutocompleteList>
                    {members.map((member) => (
                      <AutocompleteItem key={member.value} value={member.label}>
                        <AutocompleteItemText />
                      </AutocompleteItem>
                    ))}
                  </AutocompleteList>
                </AutocompleteContent>
              </div>
            </Autocomplete>
          </Demo>
          <Demo label="没有匹配">
            <Autocomplete defaultOpen defaultValue="钱">
              <div className="field" style={{ maxInlineSize: '20rem' }}>
                <AutocompleteLabel>指派给</AutocompleteLabel>
                <div className="input-group">
                  <AutocompleteInput className="input" />
                  <AutocompleteClear className="input-action" aria-label="清除负责人">
                    <X aria-hidden="true" />
                  </AutocompleteClear>
                  <AutocompleteTrigger className="input-action" aria-label="显示成员">
                    <ChevronDown aria-hidden="true" />
                  </AutocompleteTrigger>
                </div>
                <AutocompleteContent>
                  <AutocompleteEmpty>没有匹配的成员。</AutocompleteEmpty>
                  <AutocompleteList>
                    {members.map((member) => (
                      <AutocompleteItem key={member.value} value={member.label}>
                        <AutocompleteItemText />
                      </AutocompleteItem>
                    ))}
                  </AutocompleteList>
                </AutocompleteContent>
              </div>
            </Autocomplete>
          </Demo>
          <Demo label="正在搜索">
            <Autocomplete defaultOpen defaultValue="周" status="loading">
              <div className="field" style={{ maxInlineSize: '20rem' }}>
                <AutocompleteLabel>指派给</AutocompleteLabel>
                <div className="input-group">
                  <AutocompleteInput className="input" />
                  <AutocompleteClear className="input-action" aria-label="清除负责人">
                    <X aria-hidden="true" />
                  </AutocompleteClear>
                  <AutocompleteTrigger className="input-action" aria-label="显示成员">
                    <ChevronDown aria-hidden="true" />
                  </AutocompleteTrigger>
                </div>
                <AutocompleteContent>
                  <AutocompleteStatus>
                    {(state) => (state.loading ? '正在搜索成员…' : state.count ? `${state.count} 位成员` : null)}
                  </AutocompleteStatus>
                  <AutocompleteEmpty>
                    {(state) => (state.empty && !state.loading ? '没有匹配的成员。' : null)}
                  </AutocompleteEmpty>
                  <AutocompleteList>
                    {members.map((member) => (
                      <AutocompleteItem key={member.value} value={member.label}>
                        <AutocompleteItemText />
                      </AutocompleteItem>
                    ))}
                  </AutocompleteList>
                </AutocompleteContent>
              </div>
            </Autocomplete>
          </Demo>
          <Snippet code={`import {
  Autocomplete, AutocompleteContent, AutocompleteEmpty, AutocompleteInput,
  AutocompleteItem, AutocompleteItemText, AutocompleteLabel, AutocompleteList,
} from "@ui-sdk/react/autocomplete";

const members = ["林知", "陈默", "周野"];

export const Assignee = () => (
  <Autocomplete name="assignee">
    <AutocompleteLabel>指派给</AutocompleteLabel>
    <AutocompleteInput className="input" placeholder="搜索成员…" />
    <AutocompleteContent>
      <AutocompleteEmpty>没有匹配的成员。</AutocompleteEmpty>
      <AutocompleteList>
        {members.map((member) => (
          <AutocompleteItem key={member} value={member}>
            <AutocompleteItemText />
          </AutocompleteItem>
        ))}
      </AutocompleteList>
    </AutocompleteContent>
  </Autocomplete>
);`} />
        
    </>
  );
}
