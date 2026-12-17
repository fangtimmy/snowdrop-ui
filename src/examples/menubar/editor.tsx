import { Menu, MenuContent, MenuItem, MenuSeparator, MenuShortcut, MenuTrigger } from '@ui-sdk/react/menu';
import { Menubar } from '@ui-sdk/react/menubar';

export const meta = {
  order: 1,
  label: '应用菜单栏 · 编辑展开',
  note: '一排菜单只占一个 Tab 停靠点：方向键换菜单，展开的是普通菜单；禁用项用亮度，不用颜色。',
};

export default function MenubarEditor({
  shortcuts = true, loop = true, disabled = false,
}: {
  shortcuts?: boolean;
  loop?: boolean;
  disabled?: boolean;
}) {
  return (
    <div className="stack" style={{ alignSelf: 'start' }}>
      <Menubar loop={loop} disabled={disabled} aria-label="编辑器菜单">
        <Menu>
          <MenuTrigger>文件</MenuTrigger>
          <MenuContent>
            <MenuItem value="new">
              新建项目
              {shortcuts && <MenuShortcut>⌘N</MenuShortcut>}
            </MenuItem>
            <MenuItem value="open">
              打开…
              {shortcuts && <MenuShortcut>⌘O</MenuShortcut>}
            </MenuItem>
            <MenuItem value="duplicate">
              创建副本
              {shortcuts && <MenuShortcut>⌘D</MenuShortcut>}
            </MenuItem>
            <MenuSeparator />
            <MenuItem value="export">
              导出为 PDF…
              {shortcuts && <MenuShortcut>⇧⌘E</MenuShortcut>}
            </MenuItem>
            <MenuItem value="print">
              打印…
              {shortcuts && <MenuShortcut>⌘P</MenuShortcut>}
            </MenuItem>
          </MenuContent>
        </Menu>
        <Menu defaultOpen modal={false}>
          <MenuTrigger>编辑</MenuTrigger>
          <MenuContent collisionPadding={36}>
            <MenuItem value="undo" disabled>
              撤销
              {shortcuts && <MenuShortcut>⌘Z</MenuShortcut>}
            </MenuItem>
            <MenuItem value="redo">
              重做
              {shortcuts && <MenuShortcut>⇧⌘Z</MenuShortcut>}
            </MenuItem>
            <MenuSeparator />
            <MenuItem value="cut">
              剪切
              {shortcuts && <MenuShortcut>⌘X</MenuShortcut>}
            </MenuItem>
            <MenuItem value="copy">
              复制
              {shortcuts && <MenuShortcut>⌘C</MenuShortcut>}
            </MenuItem>
            <MenuItem value="paste">
              粘贴
              {shortcuts && <MenuShortcut>⌘V</MenuShortcut>}
            </MenuItem>
            <MenuSeparator />
            <MenuItem value="find">
              在「设计系统」中查找…
              {shortcuts && <MenuShortcut>⌘F</MenuShortcut>}
            </MenuItem>
          </MenuContent>
        </Menu>
        <Menu>
          <MenuTrigger>视图</MenuTrigger>
          <MenuContent>
            <MenuItem value="board">
              看板
              {shortcuts && <MenuShortcut>⌘1</MenuShortcut>}
            </MenuItem>
            <MenuItem value="list">
              列表
              {shortcuts && <MenuShortcut>⌘2</MenuShortcut>}
            </MenuItem>
            <MenuItem value="timeline">
              时间线
              {shortcuts && <MenuShortcut>⌘3</MenuShortcut>}
            </MenuItem>
            <MenuSeparator />
            <MenuItem value="fullscreen">
              进入全屏
              {shortcuts && <MenuShortcut>⌃⌘F</MenuShortcut>}
            </MenuItem>
          </MenuContent>
        </Menu>
      </Menubar>
    </div>
  );
}
