import {
  Tree, TreeGroup, TreeItem, TreeItemIndicator, TreeItemLabel,
} from '@ui-sdk/react/tree';
import { ChevronRight, FileCode2, FileText, Folder } from 'lucide-react';

export const meta = {
  order: 1,
  label: '文件树',
  note: '展开到第三层：祖先一直在上面，选中的文件靠底色留在原地，几层同时看得见。',
};

export default function TreeFiles() {
  return (
    <div className="tree-demo">
      <Tree aria-label="设计系统仓库" defaultExpanded={['styles', 'components']} defaultValue="tokens">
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
            <TreeItem value="base">
              <TreeItemLabel>
                <FileCode2 aria-hidden="true" />
                base.css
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
          </TreeGroup>
        </TreeItem>
        <TreeItem value="src">
          <TreeItemLabel>
            <TreeItemIndicator><ChevronRight aria-hidden="true" /></TreeItemIndicator>
            <Folder aria-hidden="true" />
            src
          </TreeItemLabel>
          <TreeGroup>
            <TreeItem value="app">
              <TreeItemLabel>
                <FileCode2 aria-hidden="true" />
                App.tsx
              </TreeItemLabel>
            </TreeItem>
          </TreeGroup>
        </TreeItem>
        <TreeItem value="readme">
          <TreeItemLabel>
            <FileText aria-hidden="true" />
            README.md
          </TreeItemLabel>
        </TreeItem>
      </Tree>
    </div>
  );
}
