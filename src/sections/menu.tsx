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
import { useDemoState, Demo, Snippet } from './parts';


/** The `menu` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'menu',
  group: '动作',
  order: 6,
  title: '菜单',
  note: '一组操作放在按钮后面；方向键、类型筛选、复选和单选项都由 SDK 管理。',
};

export default function Demo_menu() {
  const demo = useDemoState();
  const { saved, setSaved, dense, setDense, toolbarFilter, setToolbarFilter, view, setView, due, setDue, showDone, setShowDone, density, setDensity, owner, setOwner, page, setPage, action, setAction, saveNote, setSaveNote, toaster, indeterminate, notify } = demo;
  void saved; void setSaved; void dense; void setDense; void toolbarFilter; void setToolbarFilter;
  void view; void setView; void due; void setDue; void showDone; void setShowDone;
  void density; void setDensity; void owner; void setOwner; void page; void setPage;
  void action; void setAction; void saveNote; void setSaveNote; void toaster;
  void indeterminate; void notify;
  return (
    <>
          <Demo label="操作菜单">
            <div className="row">
              <span className="popover-anchor" id="menu-anchor">
                <Menu>
                  <MenuTrigger data-size="sm">
                    <Ellipsis aria-hidden="true" />
                    更多
                  </MenuTrigger>
                  <MenuContent anchor="#menu-anchor" side="bottom" align="end">
                    <MenuItem value="edit" onSelect={() => setAction('编辑')}>
                      <Pencil aria-hidden="true" />
                      编辑
                      <MenuShortcut>⌘E</MenuShortcut>
                    </MenuItem>
                    <MenuItem value="duplicate" onSelect={() => setAction('创建副本')}>
                      <Copy aria-hidden="true" />
                      创建副本
                    </MenuItem>
                    <MenuItem value="link" onSelect={() => setAction('复制链接')}>
                      <Link2 aria-hidden="true" />
                      复制链接
                    </MenuItem>
                    <MenuSeparator />
                    <MenuGroup>
                      <MenuGroupLabel>显示</MenuGroupLabel>
                      <MenuCheckboxItem
                        value="done"
                        checked={showDone}
                        closeOnSelect={false}
                        onCheckedChange={(checked) => setShowDone(checked === true)}
                      >
                        显示已完成
                        <MenuItemIndicator><Check aria-hidden="true" /></MenuItemIndicator>
                      </MenuCheckboxItem>
                      <MenuRadioGroup value={density} onValueChange={setDensity}>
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
                    <MenuItem value="delete" destructive onSelect={() => setAction('删除')}>
                      <Trash2 aria-hidden="true" />
                      删除
                    </MenuItem>
                  </MenuContent>
                </Menu>
              </span>
              <span className="hint">
                上一次：{action} · {showDone ? '显示已完成' : '隐藏已完成'} · {density === 'compact' ? '紧凑' : '舒适'}
              </span>
            </div>
          </Demo>
          <Snippet code={'<Menu>\n  <MenuTrigger data-size="sm">更多</MenuTrigger>\n  <MenuContent align="end">\n    <MenuItem value="edit" onSelect={edit}>编辑<MenuShortcut>⌘E</MenuShortcut></MenuItem>\n    <MenuSeparator />\n    <MenuCheckboxItem value="done" checked={showDone} onCheckedChange={setShowDone}>\n      显示已完成\n    </MenuCheckboxItem>\n    <MenuItem value="delete" destructive>删除</MenuItem>\n  </MenuContent>\n</Menu>'} />
        
    </>
  );
}
