import { Menubar } from '@ui-sdk/react/menubar';
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from '@ui-sdk/react/menu';
import { Demo, Snippet } from './parts';

/** The `menubar` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'menubar',
  group: '结构',
  order: 36,
  title: '菜单栏',
  note: '桌面应用式的菜单栏：整排只占一个 Tab 停靠点，方向键换菜单；展开的仍然是普通菜单。',
};

export default function Demo_menubar() {
  return (
    <>
          <Demo label="面板标题栏里的菜单栏" wide>
            <div className="panel">
              <div className="panel-head">
                <div>
                  <h3 className="panel-title">发布面板</h3>
                  <p className="panel-description">设计系统 · 2026-11-12</p>
                </div>
                <div className="panel-actions">
                  <Menubar aria-label="发布面板菜单">
                    <Menu>
                      <MenuTrigger>版本</MenuTrigger>
                      <MenuContent>
                        <MenuItem value="compare">
                          与 0.1.3 比较
                          <MenuShortcut>⌘D</MenuShortcut>
                        </MenuItem>
                        <MenuItem value="rollback">
                          回滚到 0.1.3
                          <MenuShortcut>⇧⌘R</MenuShortcut>
                        </MenuItem>
                        <MenuSeparator />
                        <MenuItem value="copy-link">
                          复制发布链接
                          <MenuShortcut>⌘L</MenuShortcut>
                        </MenuItem>
                      </MenuContent>
                    </Menu>
                    <Menu>
                      <MenuTrigger>视图</MenuTrigger>
                      <MenuContent>
                        <MenuItem value="notes">
                          发布说明
                          <MenuShortcut>⌘1</MenuShortcut>
                        </MenuItem>
                        <MenuItem value="tokens">
                          token 差异
                          <MenuShortcut>⌘2</MenuShortcut>
                        </MenuItem>
                        <MenuItem value="reviewers">
                          审阅人
                          <MenuShortcut>⌘3</MenuShortcut>
                        </MenuItem>
                      </MenuContent>
                    </Menu>
                  </Menubar>
                </div>
              </div>
              <div className="panel-body">
                <p>0.2.0 替换了导航菜单与菜单栏两块外观，陈默在 2026-11-12 完成审阅。</p>
                <p className="hint">周野：回滚前先确认 0.1.3 的 token 快照还在。</p>
              </div>
            </div>
          </Demo>
          <Demo label="应用菜单栏 · 编辑展开">
            <Menubar aria-label="编辑器菜单">
              <Menu>
                <MenuTrigger>文件</MenuTrigger>
                <MenuContent>
                  <MenuItem value="new">
                    新建项目
                    <MenuShortcut>⌘N</MenuShortcut>
                  </MenuItem>
                  <MenuItem value="open">
                    打开…
                    <MenuShortcut>⌘O</MenuShortcut>
                  </MenuItem>
                  <MenuItem value="duplicate">
                    创建副本
                    <MenuShortcut>⌘D</MenuShortcut>
                  </MenuItem>
                  <MenuSeparator />
                  <MenuItem value="export">
                    导出为 PDF…
                    <MenuShortcut>⇧⌘E</MenuShortcut>
                  </MenuItem>
                  <MenuItem value="print">
                    打印…
                    <MenuShortcut>⌘P</MenuShortcut>
                  </MenuItem>
                </MenuContent>
              </Menu>
              <Menu defaultOpen>
                <MenuTrigger>编辑</MenuTrigger>
                <MenuContent>
                  <MenuItem value="undo" disabled>
                    撤销
                    <MenuShortcut>⌘Z</MenuShortcut>
                  </MenuItem>
                  <MenuItem value="redo">
                    重做
                    <MenuShortcut>⇧⌘Z</MenuShortcut>
                  </MenuItem>
                  <MenuSeparator />
                  <MenuItem value="cut">
                    剪切
                    <MenuShortcut>⌘X</MenuShortcut>
                  </MenuItem>
                  <MenuItem value="copy">
                    复制
                    <MenuShortcut>⌘C</MenuShortcut>
                  </MenuItem>
                  <MenuItem value="paste">
                    粘贴
                    <MenuShortcut>⌘V</MenuShortcut>
                  </MenuItem>
                  <MenuSeparator />
                  <MenuItem value="find">
                    在「设计系统」中查找…
                    <MenuShortcut>⌘F</MenuShortcut>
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
                  <MenuItem value="timeline">
                    时间线
                    <MenuShortcut>⌘3</MenuShortcut>
                  </MenuItem>
                  <MenuSeparator />
                  <MenuItem value="fullscreen">
                    进入全屏
                    <MenuShortcut>⌃⌘F</MenuShortcut>
                  </MenuItem>
                </MenuContent>
              </Menu>
            </Menubar>
          </Demo>
          <Snippet code={`import { Menu, MenuContent, MenuItem, MenuSeparator, MenuShortcut, MenuTrigger } from "@ui-sdk/react/menu";
import { Menubar } from "@ui-sdk/react/menubar";

export const EditorMenuBar = () => (
  <Menubar aria-label="编辑器菜单">
    <Menu>
      <MenuTrigger>文件</MenuTrigger>
      <MenuContent>
        <MenuItem value="new">
          新建项目
          <MenuShortcut>⌘N</MenuShortcut>
        </MenuItem>
        <MenuSeparator />
        <MenuItem value="export">导出为 PDF…</MenuItem>
      </MenuContent>
    </Menu>
    <Menu>
      <MenuTrigger>编辑</MenuTrigger>
      <MenuContent>
        <MenuItem value="undo">
          撤销
          <MenuShortcut>⌘Z</MenuShortcut>
        </MenuItem>
      </MenuContent>
    </Menu>
  </Menubar>
);`} />
        
    </>
  );
}
