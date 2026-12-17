import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu';
import { Copy, FilePlus, FolderOpen, Trash } from 'kubai-icons-react/line';

export const meta = {
  order: 2,
  label: '操作说明',
  note: '说明放在标题下，快捷键与两行文字整体居中。只读文件不能删除。',
};

const actions = [
  { id: 'new', title: '新建文件', hint: '从空白画布开始', shortcut: 'mod+n', Icon: FilePlus },
  { id: 'open', title: '打开文件', hint: '浏览设计系统中的文件', shortcut: 'mod+o', Icon: FolderOpen },
  { id: 'copy', title: '创建副本', hint: '复制到个人草稿', shortcut: 'mod+d', Icon: Copy },
  { id: 'delete', title: '删除文件', hint: '此文件为只读', shortcut: 'mod+shift+d', Icon: Trash },
];

export default function MenuDescriptions() {
  return (
    <div className="row">
      <Menu>
        <MenuTrigger data-tone="accent">文件操作与说明</MenuTrigger>
        <MenuContent side="bottom" align="start" sideOffset={8}>
          {actions.map(({ id, title, hint, shortcut, Icon }) => (
            <MenuItem key={id} value={id} label={title} shortcut={shortcut}
              destructive={id === 'delete'} disabled={id === 'delete'}>
              <Icon trigger="auto" />
              <span>{title}<small>{hint}</small></span>
            </MenuItem>
          ))}
        </MenuContent>
      </Menu>
    </div>
  );
}
