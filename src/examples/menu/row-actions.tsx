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
import { Check, Copy, Link, Pencil, Trash } from 'kubai-icons-react/line';

export const meta = {
  order: 3,
  label: '视图设置',
  note: '切换「显示已完成」和行高时菜单保持打开，执行普通操作后关闭。',
};

export default function MenuRowActions() {
  return (
    <div className="row">
      <Menu>
        <MenuTrigger data-tone="accent">视图操作</MenuTrigger>
        <MenuContent side="bottom" align="start" sideOffset={8}>
          <MenuItem value="edit">
            <Pencil trigger="auto" />
            编辑
            <MenuShortcut>⌘E</MenuShortcut>
          </MenuItem>
          <MenuItem value="duplicate">
            <Copy trigger="auto" />
            创建副本
          </MenuItem>
          <MenuItem value="link">
            <Link trigger="auto" />
            复制链接
          </MenuItem>
          <MenuSeparator />
          <MenuGroup>
            <MenuGroupLabel>显示</MenuGroupLabel>
            <MenuCheckboxItem value="done" defaultChecked closeOnSelect={false}>
              显示已完成
              <MenuItemIndicator><Check trigger="auto" /></MenuItemIndicator>
            </MenuCheckboxItem>
            <MenuRadioGroup defaultValue="comfortable">
              <MenuRadioItem value="comfortable" closeOnSelect={false}>
                舒适行高
                <MenuItemIndicator><Check trigger="auto" /></MenuItemIndicator>
              </MenuRadioItem>
              <MenuRadioItem value="compact" closeOnSelect={false}>
                紧凑行高
                <MenuItemIndicator><Check trigger="auto" /></MenuItemIndicator>
              </MenuRadioItem>
            </MenuRadioGroup>
          </MenuGroup>
          <MenuSeparator />
          <MenuItem value="delete" destructive>
            <Trash trigger="auto" />
            删除
          </MenuItem>
        </MenuContent>
      </Menu>
    </div>
  );
}
