import {
  Tree, TreeGroup, TreeItem, TreeItemIndicator, TreeItemLabel,
} from '@ui-sdk/react/tree';
import { ChevronRight, FileCode, FileText, Folder } from 'kubai-icons-react/line';

export const meta = {
  order: 3,
  label: '长名字',
  note: '长文件名不换行，超出行的部分被裁掉，整棵树不会被推宽；空文件夹展开后给出提示；选中的 tokens.css 仍在原处。',
};

export default function TreeLong() {
  return (
    <div className="tree-demo">
      <Tree aria-label="设计系统 发布冻结分支" defaultExpanded={['styles', 'screenshots']} defaultValue="tokens">
        <TreeItem value="styles">
          <TreeItemLabel>
            <TreeItemIndicator><ChevronRight trigger="auto" /></TreeItemIndicator>
            <Folder trigger="auto" />
            styles
          </TreeItemLabel>
          <TreeGroup>
            <TreeItem value="tokens">
              <TreeItemLabel>
                <FileCode trigger="auto" />
                tokens.css
              </TreeItemLabel>
            </TreeItem>
            <TreeItem value="backup">
              <TreeItemLabel>
                <FileCode trigger="auto" />
                tokens-2026-11-12-发布冻结前备份-移动端工作台与计费后台.css
              </TreeItemLabel>
            </TreeItem>
            <TreeItem value="legacy" disabled>
              <TreeItemLabel>
                <FileCode trigger="auto" />
                tokens-2025-11-30-旧版.css
              </TreeItemLabel>
            </TreeItem>
            <TreeItem value="components">
              <TreeItemLabel>
                <TreeItemIndicator><ChevronRight trigger="auto" /></TreeItemIndicator>
                <Folder trigger="auto" />
                components
              </TreeItemLabel>
              <TreeGroup>
                <TreeItem value="button">
                  <TreeItemLabel>
                    <FileCode trigger="auto" />
                    button.css
                  </TreeItemLabel>
                </TreeItem>
                <TreeItem value="tree">
                  <TreeItemLabel>
                    <FileCode trigger="auto" />
                    tree.css
                  </TreeItemLabel>
                </TreeItem>
              </TreeGroup>
            </TreeItem>
            <TreeItem value="screenshots">
              <TreeItemLabel>
                <TreeItemIndicator><ChevronRight trigger="auto" /></TreeItemIndicator>
                <Folder trigger="auto" />
                冻结截图
              </TreeItemLabel>
              <TreeGroup>
                {/* 空文件夹也要说清楚，而不是展开成一条空白。 */}
                <TreeItem value="screenshots-empty" disabled>
                  <TreeItemLabel>此文件夹为空</TreeItemLabel>
                </TreeItem>
              </TreeGroup>
            </TreeItem>
          </TreeGroup>
        </TreeItem>
        <TreeItem value="docs">
          <TreeItemLabel>
            <TreeItemIndicator><ChevronRight trigger="auto" /></TreeItemIndicator>
            <Folder trigger="auto" />
            docs
          </TreeItemLabel>
          <TreeGroup>
            <TreeItem value="audit">
              <TreeItemLabel>
                <FileText trigger="auto" />
                审计日志.md
              </TreeItemLabel>
            </TreeItem>
          </TreeGroup>
        </TreeItem>
      </Tree>
    </div>
  );
}
