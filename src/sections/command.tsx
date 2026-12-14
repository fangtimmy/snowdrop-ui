import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@ui-sdk/react/command';
import { Link2, Plus, Search, SlidersHorizontal, Trash2 } from 'lucide-react';
import { useSharedAction, setAction, Demo, Snippet, commandLabels } from './parts';

/** The `command` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'command',
  group: '输入',
  order: 12,
  title: '命令',
  note: '常驻的搜索框加动作列表；输入筛选，↑ ↓ 移动，Enter 执行。放进对话框就是命令面板。',
};

export default function Demo_command() {
  const action = useSharedAction();

  return (
    <>
          <Demo label="项目命令">
            <div className="command-demo">
              <Command onAction={(value) => setAction(commandLabels[value] ?? value)}>
                <div className="command-search">
                  <Search aria-hidden="true" />
                  <CommandInput aria-label="搜索命令" placeholder="搜索命令…" />
                </div>
                <CommandEmpty>没有匹配的命令。</CommandEmpty>
                <CommandList>
                  <CommandGroup>
                    <CommandGroupLabel>项目</CommandGroupLabel>
                    <CommandItem value="new-project" shortcut="mod+n">
                      <CommandItemIcon><Plus aria-hidden="true" /></CommandItemIcon>
                      <span>新建项目</span>
                      <CommandShortcut />
                    </CommandItem>
                    <CommandItem value="settings" shortcut="mod+,">
                      <CommandItemIcon><SlidersHorizontal aria-hidden="true" /></CommandItemIcon>
                      <span>打开设置</span>
                      <CommandShortcut />
                    </CommandItem>
                  </CommandGroup>
                  <CommandSeparator />
                  <CommandGroup>
                    <CommandGroupLabel>操作</CommandGroupLabel>
                    <CommandItem value="copy-link" shortcut="mod+shift+c">
                      <CommandItemIcon><Link2 aria-hidden="true" /></CommandItemIcon>
                      <span>复制链接</span>
                      <CommandShortcut />
                    </CommandItem>
                    <CommandItem value="delete">
                      <CommandItemIcon><Trash2 aria-hidden="true" /></CommandItemIcon>
                      <span>删除项目</span>
                    </CommandItem>
                  </CommandGroup>
                </CommandList>
              </Command>
              <span className="hint">上一次：{action}</span>
            </div>
          </Demo>
          <Snippet code={`import { useState } from "react";
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@ui-sdk/react/command";

export function ProjectCommands() {
  const [action, setAction] = useState("尚未操作");
  return (
    <Command onAction={setAction}>
      <div className="command-search">
        <CommandInput aria-label="搜索命令" placeholder="搜索命令" />
      </div>
      <CommandEmpty>没有匹配的命令。</CommandEmpty>
      <CommandList>
        <CommandItem value="新建项目">新建项目</CommandItem>
        <CommandItem value="打开设置">打开设置</CommandItem>
      </CommandList>
      <output>上一次：{action}</output>
    </Command>
  );
}`} />
        
    </>
  );
}
