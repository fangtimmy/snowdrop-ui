import {
  Tree, TreeGroup, TreeItem, TreeItemIndicator, TreeItemLabel,
} from '@ui-sdk/react/tree';
import { ChevronRight, FileCode2, FileText, Folder } from 'lucide-react';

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
            <TreeItemIndicator><ChevronRight aria-hidden="true" /></TreeItemIndicator>
            <Folder aria-hidden="true" />
            styles
          </TreeItemLabel>
          <TreeGroup>
            <TreeItem value="tokens">
              <TreeItemLabel>
                <FileCode2 aria-hidden="true" />
                tokens.css
              </TreeItemLabel>
            </TreeItem>
            <TreeItem value="backup">
              <TreeItemLabel>
                <FileCode2 aria-hidden="true" />
                tokens-2026-11-12-发布冻结前备份-移动端工作台与计费后台.css
              </TreeItemLabel>
            </TreeItem>
            <TreeItem value="legacy" disabled>
              <TreeItemLabel>
                <FileCode2 aria-hidden="true" />
                tokens-2025-11-30-旧版.css
              </TreeItemLabel>
            </TreeItem>
            <TreeItem value="components">
              <TreeItemLabel>
                <TreeItemIndicator><ChevronRight aria-hidden="true" /></TreeItemIndicator>
                <Folder aria-hidden="true" />
                components
              </TreeItemLabel>
              <TreeGroup>
                <TreeItem value="button">
                  <TreeItemLabel>
                    <FileCode2 aria-hidden="true" />
                    button.css
                  </TreeItemLabel>
                </TreeItem>
                <TreeItem value="tree">
                  <TreeItemLabel>
                    <FileCode2 aria-hidden="true" />
                    tree.css
                  </TreeItemLabel>
                </TreeItem>
              </TreeGroup>
            </TreeItem>
            <TreeItem value="screenshots">
              <TreeItemLabel>
                <TreeItemIndicator><ChevronRight aria-hidden="true" /></TreeItemIndicator>
                <Folder aria-hidden="true" />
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
            <TreeItemIndicator><ChevronRight aria-hidden="true" /></TreeItemIndicator>
            <Folder aria-hidden="true" />
            docs
          </TreeItemLabel>
          <TreeGroup>
            <TreeItem value="audit">
              <TreeItemLabel>
                <FileText aria-hidden="true" />
                审计日志.md
              </TreeItemLabel>
            </TreeItem>
          </TreeGroup>
        </TreeItem>
      </Tree>
    </div>
  );
}
