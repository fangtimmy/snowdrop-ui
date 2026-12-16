import {
  Command,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@ui-sdk/react/command';
import { FileText, FolderOpen, Search, User } from 'lucide-react';

export const meta = {
  order: 2,
  label: '分组结果',
  note: '结果按项目、成员、文件分段，每行一个图标一个快捷键；没输入时每组先给最近用过的一条，组空了整段消失。',
};

export default function CommandGrouped() {
  return (
    <div className="row">
      <Command>
        <div className="command-search">
          <Search aria-hidden="true" />
          <CommandInput aria-label="搜索命令" placeholder="搜索项目、成员或文件…" />
        </div>
        <CommandList>
          <CommandGroup>
            <CommandGroupLabel>项目</CommandGroupLabel>
            <CommandItem value="open-release" shortcut="mod+2">
              <CommandItemIcon><FolderOpen aria-hidden="true" /></CommandItemIcon>
              <span>发布面板</span>
              <CommandShortcut />
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup>
            <CommandGroupLabel>成员</CommandGroupLabel>
            <CommandItem value="assign-lin" shortcut="mod+shift+1">
              <CommandItemIcon><User aria-hidden="true" /></CommandItemIcon>
              <span>指派给林知</span>
              <CommandShortcut />
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup>
            <CommandGroupLabel>文件</CommandGroupLabel>
            <CommandItem value="open-checklist" shortcut="mod+shift+f">
              <CommandItemIcon><FileText aria-hidden="true" /></CommandItemIcon>
              <span>发布检查清单.md</span>
              <CommandShortcut />
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  );
}
