import { Button } from '@ui-sdk/react/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandList,
  CommandShortcut,
} from '@ui-sdk/react/command';
import { FolderOpen, Link2, Plus, Search, SlidersHorizontal } from 'lucide-react';

export const meta = {
  order: 3,
  label: '没有结果',
  note: '输入没有匹配时留一句话和清除查询的动作：搜索词还在框里，Esc 和这个按钮都能清掉。',
};

export default function CommandNoResults() {
  return (
    <div className="row">
      <Command defaultQuery="归档">
        <div className="command-search">
          <Search aria-hidden="true" />
          <CommandInput aria-label="搜索命令" placeholder="搜索项目、成员或文件…" />
        </div>
        <CommandEmpty>
          <div className="stack">
            <span>没有匹配「归档」的命令，换个词，或者清除查询。</span>
            <div className="empty-state-actions">
              <Button data-size="sm" data-variant="ghost">清除查询</Button>
            </div>
          </div>
        </CommandEmpty>
        <CommandList>
          <CommandGroup>
            <CommandGroupLabel>项目</CommandGroupLabel>
            <CommandItem value="new-project" shortcut="mod+n">
              <CommandItemIcon><Plus aria-hidden="true" /></CommandItemIcon>
              <span>新建项目</span>
              <CommandShortcut />
            </CommandItem>
            <CommandItem value="open-billing" shortcut="mod+3">
              <CommandItemIcon><FolderOpen aria-hidden="true" /></CommandItemIcon>
              <span>打开「计费后台」</span>
              <CommandShortcut />
            </CommandItem>
            <CommandItem value="settings" shortcut="mod+,">
              <CommandItemIcon><SlidersHorizontal aria-hidden="true" /></CommandItemIcon>
              <span>打开设置</span>
              <CommandShortcut />
            </CommandItem>
            <CommandItem value="copy-link" shortcut="mod+shift+c">
              <CommandItemIcon><Link2 aria-hidden="true" /></CommandItemIcon>
              <span>复制链接</span>
              <CommandShortcut />
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  );
}
