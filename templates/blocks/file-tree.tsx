import { Button } from '@ui-sdk/react/button';
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu';
import { Tree, TreeGroup, TreeItem, TreeItemIndicator, TreeItemLabel } from '@ui-sdk/react/tree';
import { ChevronRight, Ellipsis, FileCode2, Folder, FolderOpen, Lock } from 'lucide-react';
import type { ReactNode } from 'react';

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
        <FileCode2 aria-hidden="true" />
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
        <TreeItemIndicator><ChevronRight aria-hidden="true" /></TreeItemIndicator>
        <Folder aria-hidden="true" />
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
  return (
    <div
      className="file-tree"
      data-density={density}
      style={blockSize === undefined ? undefined : { blockSize }}
    >
      <div className="file-tree-head">
        <p className="file-tree-title">
          <FolderOpen aria-hidden="true" />
          <span className="file-tree-name">设计系统</span>
        </p>
        <Menu>
          <MenuTrigger data-variant="ghost" data-size="icon-sm" aria-label="当前文件的操作">
            <Ellipsis aria-hidden="true" />
          </MenuTrigger>
          <MenuContent side="bottom" align="end">
            <MenuItem value="open">打开</MenuItem>
            <MenuItem value="rename">重命名</MenuItem>
            <MenuItem value="copy">复制路径</MenuItem>
            <MenuSeparator />
            <MenuItem value="delete" destructive>删除文件</MenuItem>
          </MenuContent>
        </Menu>
      </div>

      {empty ? (
        <div className="empty-state">
          <span className="empty-state-icon"><Folder aria-hidden="true" /></span>
          <p className="empty-state-title">仓库还是空的</p>
          <p className="empty-state-description">新建项目时一起创建的仓库，还没有提交过文件。</p>
          <div className="empty-state-actions">
            <Button data-size="sm" data-variant="primary">新建文件</Button>
          </div>
        </div>
      ) : (
        <div className="file-tree-tree">
          <Tree
            aria-label="设计系统仓库的文件"
            defaultExpanded={['design', 'components', 'form', 'assets']}
            defaultValue={current}
          >
            <FolderRow value="design" name="设计系统" size="23 项" date="11月12日">
              <FolderRow value="components" name="components" size="6 项" date="11月12日">
                <FolderRow value="form" name="表单" size="3 项" date="11月12日">
                  <FileRow value="button-css" name="button.css" size="4.2 kB" date="11月12日" />
                  <FileRow
                    value="form-snapshot"
                    name="form-2026-11-12-发布冻结前的最后一版快照-含移动端覆盖.css"
                    size="12.3 kB"
                    date="11月09日"
                  />
                </FolderRow>
                <FolderRow value="mobile" name="移动端工作台" size="14 项" date="11月08日">
                  <FileRow value="mobile-sheet" name="sheet.css" size="3.1 kB" date="11月08日" />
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
                  <Lock aria-hidden="true" />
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
