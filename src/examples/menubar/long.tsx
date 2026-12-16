import { Menu, MenuContent, MenuItem, MenuSeparator, MenuShortcut, MenuTrigger } from '@ui-sdk/react/menu';
import { Menubar } from '@ui-sdk/react/menubar';

export const meta = {
  order: 3,
  label: '长菜单',
  note: '长菜单项保持一行、快捷键贴右边；禁用的「导出为 PDF」整句仍然读得完。',
};

export default function MenubarLong() {
  return (
    <div className="row">
      <Menubar aria-label="设计系统菜单">
        <Menu defaultOpen>
          <MenuTrigger>文件</MenuTrigger>
          <MenuContent>
            <MenuItem value="new">
              新建项目
              <MenuShortcut>⌘N</MenuShortcut>
            </MenuItem>
            <MenuItem value="from-template">
              从模板新建…
              <MenuShortcut>⇧⌘N</MenuShortcut>
            </MenuItem>
            <MenuSeparator />
            <MenuItem value="recent">
              打开「设计系统」上一版…
              <MenuShortcut>⌘O</MenuShortcut>
            </MenuItem>
            <MenuItem value="members">
              导入成员目录…
              <MenuShortcut>⌘I</MenuShortcut>
            </MenuItem>
            <MenuSeparator />
            <MenuItem value="export-pdf" disabled>
              导出为 PDF（需要管理员权限）
              <MenuShortcut>⌘E</MenuShortcut>
            </MenuItem>
            <MenuItem value="print">
              打印手册改版的当前一页…
              <MenuShortcut>⌘P</MenuShortcut>
            </MenuItem>
          </MenuContent>
        </Menu>
        <Menu>
          <MenuTrigger>编辑</MenuTrigger>
          <MenuContent>
            <MenuItem value="undo">
              撤销
              <MenuShortcut>⌘Z</MenuShortcut>
            </MenuItem>
            <MenuItem value="redo">
              重做
              <MenuShortcut>⇧⌘Z</MenuShortcut>
            </MenuItem>
            <MenuSeparator />
            <MenuItem value="rename">
              重命名这个项目…
              <MenuShortcut>⌘R</MenuShortcut>
            </MenuItem>
          </MenuContent>
        </Menu>
        <Menu>
          <MenuTrigger>视图</MenuTrigger>
          <MenuContent>
            <MenuItem value="board">
              看板
              <MenuShortcut>⌘1</MenuShortcut>
            </MenuItem>
            <MenuItem value="list">
              列表
              <MenuShortcut>⌘2</MenuShortcut>
            </MenuItem>
          </MenuContent>
        </Menu>
      </Menubar>
    </div>
  );
}
