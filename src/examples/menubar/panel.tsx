import { Menu, MenuContent, MenuItem, MenuSeparator, MenuShortcut, MenuTrigger } from '@ui-sdk/react/menu';
import { Menubar } from '@ui-sdk/react/menubar';

export const meta = {
  order: 2,
  label: '面板标题栏里的菜单栏',
  note: '菜单栏放进面板的标题栏，和标题同高：它是这一版的附加动作，不是页面导航。',
};

export default function MenubarPanel() {
  return (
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
        <p style={{ margin: 0, fontSize: 'var(--text-md)' }}>
          0.2.0 替换了导航菜单与菜单栏两块外观，陈默在 2026-11-12 完成审阅。
        </p>
        <p className="field-hint" style={{ margin: 0 }}>周野：回滚前先确认 0.1.3 的 token 快照还在。</p>
      </div>
    </div>
  );
}
