import { useState } from 'react';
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
import { Link, Plus, Search, Sliders, Trash } from 'kubai-icons-react/line';

export const meta = {
  order: 1,
  label: '项目命令',
  note: '输入即筛选，↑ ↓ 换行，Enter 执行；执行结果写在面板下面，没有匹配时给一句话。',
};

const labels: Record<string, string> = {
  'new-project': '新建项目',
  settings: '打开设置',
  'copy-link': '复制链接',
  delete: '删除项目',
};

export default function CommandProject({
  autoHighlight = true, loop = true, shortcuts = true,
}: {
  autoHighlight?: boolean;
  loop?: boolean;
  shortcuts?: boolean;
}) {
  const [action, setAction] = useState('还没有执行过');

  return (
    <div className="stack">
      <div className="row">
        <Command autoHighlight={autoHighlight} loop={loop} onAction={(value) => setAction(labels[value] ?? value)}>
          <div className="command-search">
            <Search trigger="auto" />
            <CommandInput aria-label="搜索命令" placeholder="搜索命令…" />
          </div>
          <CommandEmpty>没有匹配的命令。</CommandEmpty>
          <CommandList>
            <CommandGroup>
              <CommandGroupLabel>项目</CommandGroupLabel>
              <CommandItem value="new-project" shortcut="mod+n">
                <CommandItemIcon><Plus trigger="auto" /></CommandItemIcon>
                <span>新建项目</span>
                {shortcuts && <CommandShortcut />}
              </CommandItem>
              <CommandItem value="settings" shortcut="mod+,">
                <CommandItemIcon><Sliders trigger="auto" /></CommandItemIcon>
                <span>打开设置</span>
                {shortcuts && <CommandShortcut />}
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup>
              <CommandGroupLabel>操作</CommandGroupLabel>
              <CommandItem value="copy-link" shortcut="mod+shift+c">
                <CommandItemIcon><Link trigger="auto" /></CommandItemIcon>
                <span>复制链接</span>
                {shortcuts && <CommandShortcut />}
              </CommandItem>
              <CommandItem value="delete">
                <CommandItemIcon><Trash trigger="auto" /></CommandItemIcon>
                <span>删除项目</span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </div>
      <output className="field-hint">上一次：{action}</output>
    </div>
  );
}
