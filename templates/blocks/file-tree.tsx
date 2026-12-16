import { Button } from '@ui-sdk/react/button';
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu';
import { Tree, TreeGroup, TreeItem, TreeItemIndicator, TreeItemLabel } from '@ui-sdk/react/tree';
import { ChevronRight, Ellipsis, FileCode2, FileText, Folder, FolderOpen } from 'lucide-react';

/**
 * A file tree in a panel: the repository's name, the tree, and one ⋯ menu for
 * the file that is open.
 *
 * The tree owns its state. `Tree` keeps the open file and the expanded
 * branches, so clicking a row, arrowing between them and Alt-expanding a branch
 * all come from the SDK; this file only decides what a row looks like. Folders
 * carry `TreeGroup` — that is what makes them branches — and the empty folder
 * shows one disabled row instead of pretending to have children.
 */

export interface FileTreeBlockProps {
  /** The file that starts open; its row carries the accent bar. */
  current?: string;
  /** `comfortable` is a --row-md line per file; `compact` is --row-xs. */
  density?: 'comfortable' | 'compact';
  /** A repository that has nothing in it yet. */
  empty?: boolean;
}

export default function FileTreeBlock({
  current = 'tokens-css',
  density = 'comfortable',
  empty = false,
}: FileTreeBlockProps) {
  return (
    <div className="file-tree" data-density={density}>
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
            defaultExpanded={['design', 'tokens', 'assets']}
            defaultValue={current}
          >
            <TreeItem value="design">
              <TreeItemLabel>
                <TreeItemIndicator><ChevronRight aria-hidden="true" /></TreeItemIndicator>
                <Folder aria-hidden="true" />
                <span className="file-tree-name">设计系统</span>
              </TreeItemLabel>
              <TreeGroup>
                <TreeItem value="tokens">
                  <TreeItemLabel>
                    <TreeItemIndicator><ChevronRight aria-hidden="true" /></TreeItemIndicator>
                    <Folder aria-hidden="true" />
                    <span className="file-tree-name">tokens</span>
                  </TreeItemLabel>
                  <TreeGroup>
                    <TreeItem value="tokens-css">
                      <TreeItemLabel>
                        <FileCode2 aria-hidden="true" />
                        <span className="file-tree-name">tokens.css</span>
                      </TreeItemLabel>
                    </TreeItem>
                    <TreeItem value="snapshot">
                      <TreeItemLabel>
                        <FileCode2 aria-hidden="true" />
                        <span className="file-tree-name">tokens-2026-11-12-发布冻结前的最后一版快照.css</span>
                      </TreeItemLabel>
                    </TreeItem>
                  </TreeGroup>
                </TreeItem>
                <TreeItem value="assets">
                  <TreeItemLabel>
                    <TreeItemIndicator><ChevronRight aria-hidden="true" /></TreeItemIndicator>
                    <Folder aria-hidden="true" />
                    <span className="file-tree-name">素材库</span>
                  </TreeItemLabel>
                  <TreeGroup>
                    <TreeItem value="assets-empty" disabled>
                      <TreeItemLabel>
                        <span className="file-tree-blank">这个文件夹是空的</span>
                      </TreeItemLabel>
                    </TreeItem>
                  </TreeGroup>
                </TreeItem>
                <TreeItem value="components">
                  <TreeItemLabel>
                    <TreeItemIndicator><ChevronRight aria-hidden="true" /></TreeItemIndicator>
                    <Folder aria-hidden="true" />
                    <span className="file-tree-name">components</span>
                  </TreeItemLabel>
                  <TreeGroup>
                    <TreeItem value="button-css">
                      <TreeItemLabel>
                        <FileCode2 aria-hidden="true" />
                        <span className="file-tree-name">button.css</span>
                      </TreeItemLabel>
                    </TreeItem>
                  </TreeGroup>
                </TreeItem>
              </TreeGroup>
            </TreeItem>
            <TreeItem value="readme">
              <TreeItemLabel>
                <FileText aria-hidden="true" />
                <span className="file-tree-name">README.md</span>
              </TreeItemLabel>
            </TreeItem>
          </Tree>
        </div>
      )}
    </div>
  );
}
