import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTitle } from '@ui-sdk/react/dialog';
import { Button } from '@ui-sdk/react/button';
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu';
import { Tree, TreeGroup, TreeItem, TreeItemIndicator, TreeItemLabel } from '@ui-sdk/react/tree';
import { ChevronRight, MoreHorizontal, FileCode, Folder, FolderOpen, Lock } from 'kubai-icons-react/line';
import { useState, type ReactNode } from 'react';

/**
 * A file tree in a panel: the repository's name, the tree, and one ⋯ menu for
 * the file that is open.
 *
 * The tree owns its state. `Tree` keeps the open file and the expanded
 * branches, so clicking a row, arrowing between them and Alt-expanding a branch
 * all come from the SDK; this file only decides what a row looks like. Folders
 * carry `TreeGroup` — that is what makes them branches — and the empty folder
 * shows one disabled row instead of pretending to have children.
 *
 * Every row carries the two facts a browser needs beside a name: how big the
 * entry is (a folder counts its children) and when it last changed. A name too
 * long for the panel shortens to an ellipsis; the size and the date keep their
 * columns, so the tree still reads as a list rather than a paragraph.
 *
 * The handover folder is read-only because 吴桐 left and the archive is frozen.
 * It is a disabled item, with a lock where its icon would be and the word on
 * the row — a permission is not a state to leave to a tooltip or to colour.
 */

export interface FileTreeBlockProps {
  /** The file that starts open; its row carries the selection wash. */
  current?: string;
  /** `comfortable` is a --row-md line per file; `compact` is --row-xs. */
  density?: 'comfortable' | 'compact';
  /** A repository that has nothing in it yet. */
  empty?: boolean;
  /** Height of the panel; omit to use --file-tree-block-size. */
  blockSize?: number;
}

interface TreeRowData {
  value: string;
  name: string;
  /** A file's weight, or how many entries a folder holds. */
  size: string;
  date: string;
}

function FileRow({ value, name, size, date }: TreeRowData) {
  return (
    <TreeItem value={value}>
      <TreeItemLabel>
        <FileCode trigger="auto" />
        <span className="file-tree-name">{name}</span>
        <span className="file-tree-meta">
          <span className="file-tree-size">{size}</span>
          <span className="file-tree-date">{date}</span>
        </span>
      </TreeItemLabel>
    </TreeItem>
  );
}

function FolderRow({ value, name, size, date, children }: TreeRowData & { children: ReactNode }) {
  return (
    <TreeItem value={value}>
      <TreeItemLabel>
        <TreeItemIndicator><ChevronRight trigger="auto" /></TreeItemIndicator>
        <Folder trigger="auto" />
        <span className="file-tree-name">{name}</span>
        <span className="file-tree-meta">
          <span className="file-tree-size">{size}</span>
          <span className="file-tree-date">{date}</span>
        </span>
      </TreeItemLabel>
      <TreeGroup>{children}</TreeGroup>
    </TreeItem>
  );
}

export default function FileTreeBlock({
  current = 'button-css',
  density = 'comfortable',
  empty = false,
  blockSize,
}: FileTreeBlockProps) {
  const [files, setFiles] = useState(() => empty ? [] : [
    { value: 'button-css', folder: '表单', name: 'button.css', size: '4.2 kB', date: '11月12日' },
    { value: 'form-snapshot', folder: '表单', name: 'form-2026-11-12-发布冻结前的最后一版快照-含移动端覆盖.css', size: '12.3 kB', date: '11月09日' },
    { value: 'mobile-sheet', folder: '移动端工作台', name: 'sheet.css', size: '3.1 kB', date: '11月08日' },
  ]);
  const [selected, select] = useState(current);
  const [action, show] = useState('');
  const [error, warn] = useState('');
  const file = files.find(item => item.value === selected);
  const path = file && ['设计系统', 'components', file.folder, file.name].join('/');
  const rows = (folder: string) => files.filter(item => item.folder === folder).map(item => <FileRow key={item.value} {...item} />);
  function close() { show(''); warn(''); }
  return (
    <div
      className="file-tree"
      data-density={density}
      style={blockSize === undefined ? undefined : { blockSize }}
    >
      <div className="file-tree-head">
        <p className="file-tree-title">
          <FolderOpen trigger="auto" />
          <span className="file-tree-name">设计系统</span>
        </p>
        <Menu>
          <MenuTrigger data-variant="ghost" data-size="icon-sm" aria-label="当前文件的操作">
            <MoreHorizontal trigger="auto" />
          </MenuTrigger>
          <MenuContent side="bottom" align="end">
            <MenuItem value="create" onSelect={() => show('新建文件')}>新建文件</MenuItem>
            <MenuItem value="open" disabled={!file} onSelect={() => show('文件详情')}>打开</MenuItem>
            <MenuItem value="rename" disabled={!file} onSelect={() => show('重命名')}>重命名</MenuItem>
            <MenuItem value="copy" disabled={!file} onSelect={async () => {
              if (!path) return;
              try { await navigator.clipboard.writeText(path); show('路径已复制'); }
              catch { show('请手动复制路径'); }
            }}>复制路径</MenuItem>
            <MenuSeparator />
            <MenuItem value="delete" disabled={!file} destructive onSelect={() => show('删除文件')}>删除文件</MenuItem>
          </MenuContent>
        </Menu>
      </div>

      {action && <Dialog open onOpenChange={open => { if (!open) close(); }}>
        <DialogBackdrop />
        <DialogContent>
          <DialogTitle>{action}</DialogTitle>
          <div className="dialog-body stack">
            {file && action !== '新建文件' && <p>{path} · {file.size} · {file.date}</p>}
            {(action === '新建文件' || action === '重命名') && <form className="stack" onSubmit={event => {
              event.preventDefault();
              const name = String(new FormData(event.currentTarget).get('name')).trim();
              const original = action === '重命名' ? file : undefined;
              const folder = original?.folder ?? '表单';
              if (!name || name.includes('/') || files.some(item => item !== original && item.name === name && item.folder === folder)) return warn('请使用有效且不重复的文件名');
              const next = original ? { ...original, name } : { value: crypto.randomUUID(), folder, name, date: '今天', size: '0 kB' };
              setFiles(original ? files.map(item => item === original ? next : item) : [...files, next]);
              select(next.value); close();
            }}>
              <label className="field">文件名<input className="input" name="name" required defaultValue={action === '重命名' ? file?.name : ''} /></label>
              {error && <span role="alert">{error}</span>}
              <Button type="submit" data-variant="primary">保存</Button>
            </form>}
            {action === '删除文件' && <Button data-variant="danger" onClick={() => {
              const rest = files.filter(item => item !== file);
              setFiles(rest); select(rest[0]?.value ?? ''); close();
            }}>确认删除</Button>}
            <DialogClose>关闭</DialogClose>
          </div>
        </DialogContent>
      </Dialog>}
      {!files.length ? (
        <div className="empty-state">
          <span className="empty-state-icon"><Folder trigger="auto" /></span>
          <p className="empty-state-title">仓库还是空的</p>
          <p className="empty-state-description">新建项目时一起创建的仓库，还没有提交过文件。</p>
          <div className="empty-state-actions">
            <Button data-size="sm" data-variant="primary" onClick={() => show('新建文件')}>新建文件</Button>
          </div>
        </div>
      ) : (
        <div className="file-tree-tree">
          <Tree
            aria-label="设计系统仓库的文件"
            defaultExpanded={['design', 'components', 'form', 'assets']}
            value={selected} onValueChange={value => select(value ?? '')}
          >
            <FolderRow value="design" name="设计系统" size="23 项" date="11月12日">
              <FolderRow value="components" name="components" size="6 项" date="11月12日">
                <FolderRow value="form" name="表单" size={rows('表单').length + ' 项'} date="11月12日">
                  {rows('表单')}
                </FolderRow>
                <FolderRow value="mobile" name="移动端工作台" size={rows('移动端工作台').length + ' 项'} date="11月08日">
                  {rows('移动端工作台')}
                </FolderRow>
              </FolderRow>

              <FolderRow value="assets" name="素材库" size="0 项" date="11月11日">
                <TreeItem value="assets-blank" disabled>
                  <TreeItemLabel>
                    <span className="file-tree-blank">这个文件夹是空的</span>
                  </TreeItemLabel>
                </TreeItem>
              </FolderRow>

              {/* No permission, not an empty folder: the lock says the archive
                  is here and shut, and the chip says why it cannot open. */}
              <TreeItem value="handover" disabled>
                <TreeItemLabel title="吴桐 已离职，交接归档只读">
                  <Lock trigger="auto" />
                  <span className="file-tree-name">吴桐-交接归档</span>
                  <span className="file-tree-meta">
                    <span className="badge" data-variant="ghost">只读</span>
                    <span className="file-tree-date">11月12日</span>
                  </span>
                </TreeItemLabel>
              </TreeItem>
            </FolderRow>
          </Tree>
        </div>
      )}
    </div>
  );
}
