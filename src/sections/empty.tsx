import { Button } from '@ui-sdk/react/button';
import { LayoutGrid, Plus } from 'lucide-react';
import { Demo, Snippet } from './parts';

/** The `empty` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'empty',
  group: '反馈与数据',
  order: 22,
  title: '空状态',
  note: '没有内容时给出原因和下一步，不只留一片空白。',
};

export default function Demo_empty() {
  return (
    <>
          <Demo label="没有项目">
            <div className="empty-state">
              <span className="empty-state-icon"><LayoutGrid aria-hidden="true" /></span>
              <p className="empty-state-title">还没有项目</p>
              <p className="empty-state-description">新建项目后，成员、文件和部署会出现在这里。</p>
              <div className="empty-state-actions">
                <Button data-size="sm" data-variant="primary"><Plus aria-hidden="true" />新建项目</Button>
                <Button data-size="sm" data-variant="ghost">查看示例</Button>
              </div>
            </div>
          </Demo>
          <Snippet code={`import { Button } from "@ui-sdk/react/button";

export const NoProjects = ({ onCreate }: { onCreate: () => void }) => (
  <div className="empty-state">
    <p className="empty-state-title">还没有项目</p>
    <p className="empty-state-description">新建项目后，成员、文件和部署会出现在这里。</p>
    <div className="empty-state-actions">
      <Button data-size="sm" data-variant="primary" onClick={onCreate}>新建项目</Button>
    </div>
  </div>
);`} />
        
    </>
  );
}
