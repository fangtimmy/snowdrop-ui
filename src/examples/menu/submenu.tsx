import {
  Menu,
  MenuContent,
  MenuItem,
  MenuItemIcon,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from '@ui-sdk/react/menu';
import { ChevronRight } from 'kubai-icons-react/line';

export const meta = {
  order: 4,
  label: '子菜单',
  note: '行尾的箭头说明这一行还有一层：移上去展开第二层，归档一行是禁用的。',
};

export default function MenuSubmenu() {
  return (
    <div className="row">
      <Menu>
        <MenuTrigger data-tone="accent">文件操作</MenuTrigger>
        <MenuContent side="bottom" align="start" sideOffset={8}>
          <MenuItem value="open" label="打开文件" shortcut="mod+o">
            打开文件
          </MenuItem>
          <MenuSub>
            <MenuSubTrigger>
              归入项目
              <MenuItemIcon mirror>
                <ChevronRight trigger="auto" />
              </MenuItemIcon>
            </MenuSubTrigger>
            <MenuSubContent>
              <MenuItem value="design-system" label="设计系统">
                设计系统
              </MenuItem>
              <MenuItem value="release-panel" label="发布面板">
                发布面板
              </MenuItem>
              <MenuItem value="assign-lin" label="指派给林知">
                指派给林知
              </MenuItem>
              <MenuSeparator />
              <MenuItem value="archive" label="归档到 2026-11-12" disabled>
                归档到 2026-11-12
              </MenuItem>
            </MenuSubContent>
          </MenuSub>
          <MenuItem value="delete" label="删除文件" shortcut="mod+shift+d" destructive>
            删除文件
          </MenuItem>
        </MenuContent>
      </Menu>
    </div>
  );
}
