import { FileText, FolderOpen, Layers, User } from 'lucide-react';

// HeroUI 3.2.9 ships no command palette, so the reference for this family is
// composed from a Popover, a SearchField and a ListBox. This file is what keeps
// the composition honest: both fixtures render the same six results, in the same
// three groups, with the same keys, so a difference in the crops is a difference
// in the parts and not in the copy.
//
// `shortcut` is the SDK's own notation (it also feeds `aria-keyshortcuts`);
// `keys` is what the row prints, because the reference prints one glyph per key
// and the two sides must show the same characters on every platform.
export const groups = [
  {
    label: '项目',
    items: [
      { id: 'release', label: '发布面板', Icon: FolderOpen, keys: ['⌘', '2'], shortcut: 'mod+2' },
      { id: 'design-system', label: '设计系统', Icon: Layers, keys: ['⌘', '1'], shortcut: 'mod+1' },
    ],
  },
  {
    label: '成员',
    items: [
      { id: 'assign-lin', label: '指派给林知', Icon: User, keys: ['⌘', '⇧', '1'], shortcut: 'mod+shift+1' },
      { id: 'assign-chen', label: '指派给陈默', Icon: User, keys: ['⌘', '⇧', '2'], shortcut: 'mod+shift+2' },
    ],
  },
  {
    label: '文件',
    items: [
      { id: 'checklist', label: '发布检查清单.md', Icon: FileText, keys: ['⌘', '⇧', 'F'], shortcut: 'mod+shift+f' },
      { id: 'spec', label: '设计系统规范.md', Icon: FileText, keys: ['⌘', '⇧', 'D'], shortcut: 'mod+shift+d' },
    ],
  },
];

export const placeholder = '搜索项目、成员或文件…';
export const trigger = '命令面板';
export const emptyQuery = '归档';
export const emptyMessage = '没有匹配「归档」的命令';
export const clearQuery = '清除查询';
