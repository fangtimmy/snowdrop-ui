import {
  Tree, TreeGroup, TreeItem, TreeItemCheckbox, TreeItemIndicator, TreeItemLabel,
} from '@ui-sdk/react/tree';
import { ChevronRight } from 'kubai-icons-react/line';

export const meta = {
  order: 2,
  label: '勾选树',
  note: '勾父级就带上子级，半勾是“一部分”；写的是角色能做什么，不是怎么走键盘。',
};

export default function TreeRoles() {
  return (
    <div className="tree-demo">
      <Tree aria-label="编辑者权限" checkable mode="none" defaultChecked={['view', 'comment']} defaultExpanded={['projects']}>
        <TreeItem value="projects">
          <TreeItemLabel>
            <TreeItemIndicator><ChevronRight trigger="auto" /></TreeItemIndicator>
            <TreeItemCheckbox />
            项目
          </TreeItemLabel>
          <TreeGroup>
            <TreeItem value="view">
              <TreeItemLabel>
                <TreeItemCheckbox />
                查看项目
              </TreeItemLabel>
            </TreeItem>
            <TreeItem value="edit">
              <TreeItemLabel>
                <TreeItemCheckbox />
                编辑项目
              </TreeItemLabel>
            </TreeItem>
            <TreeItem value="archive">
              <TreeItemLabel>
                <TreeItemCheckbox />
                归档项目
              </TreeItemLabel>
            </TreeItem>
          </TreeGroup>
        </TreeItem>
        <TreeItem value="discussions">
          <TreeItemLabel>
            <TreeItemIndicator><ChevronRight trigger="auto" /></TreeItemIndicator>
            <TreeItemCheckbox />
            讨论
          </TreeItemLabel>
          <TreeGroup>
            <TreeItem value="comment">
              <TreeItemLabel>
                <TreeItemCheckbox />
                发表评论
              </TreeItemLabel>
            </TreeItem>
            <TreeItem value="resolve">
              <TreeItemLabel>
                <TreeItemCheckbox />
                关闭讨论
              </TreeItemLabel>
            </TreeItem>
          </TreeGroup>
        </TreeItem>
      </Tree>
    </div>
  );
}
