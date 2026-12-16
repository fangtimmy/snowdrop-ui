import {
  Tree, TreeGroup, TreeItem, TreeItemCheckbox, TreeItemIndicator, TreeItemLabel,
} from '@ui-sdk/react/tree';
import { ChevronRight, FileCode2, FileText, Folder } from 'lucide-react';
import { Demo, Snippet } from './parts';

/** The `tree` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'tree',
  group: '结构',
  order: 29,
  title: '树',
  note: '层级放在原地、祖先一直可见；和菜单的区别是它能同时看见父子，靠方向键走，不靠悬停展开。',
};

export default function Demo_tree() {
  return (
    <>
          <Demo label="文件树 · 一个分支展开">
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
                        <TreeItem value="dialog">
                          <TreeItemLabel>
                            <FileCode2 aria-hidden="true" />
                            dialog.css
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
                    <TreeItem value="handbook">
                      <TreeItemLabel>
                        <FileCode2 aria-hidden="true" />
                        handbook.css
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
          </Demo>
          <Demo label="勾选树 · 角色权限">
            <div className="tree-demo">
              <Tree aria-label="编辑者权限" checkable mode="none" defaultChecked={['view', 'comment']} defaultExpanded={['projects']}>
                <TreeItem value="projects">
                  <TreeItemLabel>
                    <TreeItemIndicator><ChevronRight aria-hidden="true" /></TreeItemIndicator>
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
                    <TreeItemIndicator><ChevronRight aria-hidden="true" /></TreeItemIndicator>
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
          </Demo>
          <Snippet code={`import {
  Tree, TreeGroup, TreeItem, TreeItemIndicator, TreeItemLabel,
} from "@ui-sdk/react/tree";

export const Files = () => (
  <Tree aria-label="仓库文件" defaultExpanded={["styles"]}>
    <TreeItem value="styles">
      <TreeItemLabel>
        <TreeItemIndicator>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </TreeItemIndicator>
        styles
      </TreeItemLabel>
      <TreeGroup>
        <TreeItem value="tokens">
          <TreeItemLabel>tokens.css</TreeItemLabel>
        </TreeItem>
      </TreeGroup>
    </TreeItem>
  </Tree>
);`} />
        
    </>
  );
}
