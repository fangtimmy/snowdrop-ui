import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemIndicator,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from '@ui-sdk/react/menu';
import { Check, Copy, Ellipsis, Link2, Pencil, Trash2 } from 'lucide-react';

export const meta = {
  order: 1,
  label: '操作菜单',
  note: '菜单一开始就是打开的，不用点：动作、快捷键、显示开关、行高单选和危险操作都在面板里。',
};

export default function MenuRowActions() {
  return (
    <div className="row">
      <Menu defaultOpen>
        <MenuTrigger data-size="sm">
          <Ellipsis aria-hidden="true" />
          更多
        </MenuTrigger>
        <MenuContent side="bottom" align="start">
          <MenuItem value="edit">
            <Pencil aria-hidden="true" />
            编辑
            <MenuShortcut>⌘E</MenuShortcut>
          </MenuItem>
          <MenuItem value="duplicate">
            <Copy aria-hidden="true" />
            创建副本
          </MenuItem>
          <MenuItem value="link">
            <Link2 aria-hidden="true" />
            复制链接
          </MenuItem>
          <MenuSeparator />
          <MenuGroup>
            <MenuGroupLabel>显示</MenuGroupLabel>
            <MenuCheckboxItem value="done" defaultChecked closeOnSelect={false}>
              显示已完成
              <MenuItemIndicator><Check aria-hidden="true" /></MenuItemIndicator>
            </MenuCheckboxItem>
            <MenuRadioGroup defaultValue="comfortable">
              <MenuRadioItem value="comfortable" closeOnSelect={false}>
                舒适行高
                <MenuItemIndicator><Check aria-hidden="true" /></MenuItemIndicator>
              </MenuRadioItem>
              <MenuRadioItem value="compact" closeOnSelect={false}>
                紧凑行高
                <MenuItemIndicator><Check aria-hidden="true" /></MenuItemIndicator>
              </MenuRadioItem>
            </MenuRadioGroup>
          </MenuGroup>
          <MenuSeparator />
          <MenuItem value="delete" destructive>
            <Trash2 aria-hidden="true" />
            删除
          </MenuItem>
        </MenuContent>
      </Menu>
    </div>
  );
}
