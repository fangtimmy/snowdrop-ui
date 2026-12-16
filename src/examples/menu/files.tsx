import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu';
import { Copy, FilePlus, FolderOpen, Trash2 } from 'lucide-react';

export const meta = {
  order: 1,
  label: '文件操作',
  note: '图标和快捷键分列对齐，删除操作的图标与文字一起变红。',
};

export default function MenuFiles() {
  return (
    <div className="row">
      <Menu defaultOpen modal={false}>
        <MenuTrigger data-tone="accent">文件操作</MenuTrigger>
        <MenuContent side="bottom" align="start" sideOffset={8}>
          <MenuItem value="new" label="新建文件" shortcut="mod+n">
            <FilePlus aria-hidden="true" />新建文件
          </MenuItem>
          <MenuItem value="open" label="打开文件" shortcut="mod+o">
            <FolderOpen aria-hidden="true" />打开文件
          </MenuItem>
          <MenuItem value="copy" label="创建副本" shortcut="mod+d">
            <Copy aria-hidden="true" />创建副本
          </MenuItem>
          <MenuItem value="delete" label="删除文件" shortcut="mod+shift+d" destructive>
            <Trash2 aria-hidden="true" />删除文件
          </MenuItem>
        </MenuContent>
      </Menu>
    </div>
  );
}
