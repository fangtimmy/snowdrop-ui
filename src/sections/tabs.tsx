import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs';
import { useDemoState, Demo, Snippet } from './parts';


/** The `tabs` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'tabs',
  group: '结构',
  order: 16,
  title: '标签页',
  note: '同一层级的内容分区，指示条由 SDK 测量；方向键切换，不改变页面滚动位置。',
};

export default function Demo_tabs() {
  const demo = useDemoState();
  const { saved, setSaved, dense, setDense, toolbarFilter, setToolbarFilter, view, setView, due, setDue, showDone, setShowDone, density, setDensity, owner, setOwner, page, setPage, action, setAction, saveNote, setSaveNote, toaster, indeterminate, notify } = demo;
  void saved; void setSaved; void dense; void setDense; void toolbarFilter; void setToolbarFilter;
  void view; void setView; void due; void setDue; void showDone; void setShowDone;
  void density; void setDensity; void owner; void setOwner; void page; void setPage;
  void action; void setAction; void saveNote; void setSaveNote; void toaster;
  void indeterminate; void notify;
  return (
    <>
          <Demo label="项目信息">
            <Tabs defaultValue="overview" aria-label="项目信息">
              <TabsList>
                <TabsIndicator />
                <TabsTab value="overview">概览</TabsTab>
                <TabsTab value="members">成员</TabsTab>
                <TabsTab value="activity">活动</TabsTab>
              </TabsList>
              <TabsPanel value="overview">
                <div className="tab-copy">
                  <p>设计系统为内部工具提供统一的按钮、表单和浮层样式。</p>
                  <p className="hint">最近更新：今天 10:24</p>
                </div>
              </TabsPanel>
              <TabsPanel value="members">
                <ul className="member-list">
                  <li><span>林知</span><span className="hint">维护者</span></li>
                  <li><span>陈默</span><span className="hint">设计</span></li>
                  <li><span>周野</span><span className="hint">工程</span></li>
                </ul>
              </TabsPanel>
              <TabsPanel value="activity">
                <div className="tab-copy">
                  <p>更新了按钮的按下反馈，并补充了深色主题的边界颜色。</p>
                  <p className="hint">2 小时前 · 林知</p>
                </div>
              </TabsPanel>
            </Tabs>
          </Demo>
          <Snippet code={'<Tabs defaultValue="overview" aria-label="项目信息">\n  <TabsList>\n    <TabsIndicator />\n    <TabsTab value="overview">概览</TabsTab>\n    <TabsTab value="members">成员</TabsTab>\n  </TabsList>\n  <TabsPanel value="overview">…</TabsPanel>\n</Tabs>'} />
        
    </>
  );
}
