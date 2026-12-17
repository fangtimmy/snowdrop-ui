import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu';
import { Copy, FilePlus, FolderOpen, Trash } from 'kubai-icons-react/line';

export const meta = {
  order: 1,
  label: '文件操作',
  note: '图标和快捷键分列对齐，删除操作的图标与文字一起变红。',
};

export default function MenuFiles({
  align = 'center', sideOffset = 8, showIcon = true, loop = true,
}: {
  align?: 'start' | 'center' | 'end';
  sideOffset?: 8 | 4 | 12;
  showIcon?: boolean;
  loop?: boolean;
}) {
  return (
    <div className="row">
      <Menu defaultOpen modal={false} loop={loop}>
        <MenuTrigger data-tone="accent">文件操作</MenuTrigger>
        <MenuContent side="bottom" align={align} sideOffset={sideOffset}>
          <MenuItem value="new" label="新建文件" shortcut="mod+n">
            {showIcon && <FilePlus trigger="auto" />}新建文件
          </MenuItem>
          <MenuItem value="open" label="打开文件" shortcut="mod+o">
            {showIcon && <FolderOpen trigger="auto" />}打开文件
          </MenuItem>
          <MenuItem value="copy" label="创建副本" shortcut="mod+d">
            {showIcon && <Copy trigger="auto" />}创建副本
          </MenuItem>
          <MenuItem value="delete" label="删除文件" shortcut="mod+shift+d" destructive>
            {showIcon && <Trash trigger="auto" />}删除文件
          </MenuItem>
        </MenuContent>
      </Menu>
    </div>
  );
}
