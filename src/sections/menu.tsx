import { useState } from 'react';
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
import { useSharedAction, setAction, Demo, Snippet } from './parts';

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
  const [showDone, setShowDone] = useState(true);
  const [density, setDensity] = useState('comfortable');
  const action = useSharedAction();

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
          <Snippet code={`import { Menu, MenuCheckboxItem, MenuContent, MenuItemIndicator, MenuTrigger } from "@ui-sdk/react/menu";
export const ViewMenu = () => (
  <Menu>
    <MenuTrigger data-size="sm">更多</MenuTrigger>
    <MenuContent align="end">
      <MenuCheckboxItem value="done" defaultChecked>
        显示已完成<MenuItemIndicator aria-hidden="true">✓</MenuItemIndicator>
      </MenuCheckboxItem>
    </MenuContent>
  </Menu>
);`} />
        
    </>
  );
}
