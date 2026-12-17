import {
  Tree, TreeGroup, TreeItem, TreeItemIndicator, TreeItemLabel,
} from '@ui-sdk/react/tree';
import { ChevronRight, FileCode, FileText, Folder } from 'kubai-icons-react/line';

export const meta = {
  order: 1,
  label: '文件树',
  note: '展开到第三层：祖先一直在上面，选中的文件靠底色留在原地，几层同时看得见。',
};

export default function TreeFiles({
  activation = 'manual', expandOnPress = true, disabled = false,
}: {
  activation?: 'manual' | 'automatic';
  expandOnPress?: boolean;
  disabled?: boolean;
}) {
  return (
    <div className="tree-demo">
      <Tree activation={activation} expandOnPress={expandOnPress} disabled={disabled}
        aria-label="设计系统仓库" defaultExpanded={['styles', 'components']} defaultValue="tokens">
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
            <TreeItem value="base">
              <TreeItemLabel>
                <FileCode trigger="auto" />
                base.css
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
          </TreeGroup>
        </TreeItem>
        <TreeItem value="src">
          <TreeItemLabel>
            <TreeItemIndicator><ChevronRight trigger="auto" /></TreeItemIndicator>
            <Folder trigger="auto" />
            src
          </TreeItemLabel>
          <TreeGroup>
            <TreeItem value="app">
              <TreeItemLabel>
                <FileCode trigger="auto" />
                App.tsx
              </TreeItemLabel>
            </TreeItem>
          </TreeGroup>
        </TreeItem>
        <TreeItem value="readme">
          <TreeItemLabel>
            <FileText trigger="auto" />
            README.md
          </TreeItemLabel>
        </TreeItem>
      </Tree>
    </div>
  );
}
