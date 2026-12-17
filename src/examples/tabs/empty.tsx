import { History } from 'kubai-icons-react/line';
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs';

export const meta = {
  order: 4,
  label: '空态',
  note: '分区还没有记录时，面板自己给原因；标签和指示条留在原处，不因为内容空而变短。',
};

export default function TabsEmpty() {
  return (
    <Tabs defaultValue="activity" aria-label="项目信息">
      <TabsList>
        <TabsIndicator />
        <TabsTab value="overview">概览</TabsTab>
        <TabsTab value="members">成员</TabsTab>
        <TabsTab value="activity">活动</TabsTab>
      </TabsList>
      <TabsPanel value="overview">
        <p>设计系统为内部工具提供统一的按钮、表单和浮层样式。</p>
      </TabsPanel>
      <TabsPanel value="members">
        <div className="stack">
          <div className="spread">
            <span>林知</span>
            <span className="field-hint">维护者</span>
          </div>
          <div className="spread">
            <span>陈默</span>
            <span className="field-hint">设计</span>
          </div>
        </div>
      </TabsPanel>
      <TabsPanel value="activity">
        <div className="empty-state">
          <span className="empty-state-icon"><History trigger="auto" /></span>
          <p className="empty-state-title">2026-11-12 之后没有新的活动</p>
          <p className="empty-state-description">改动会按时间倒序出现在这里，第一个人提交后这条提示就消失。</p>
        </div>
      </TabsPanel>
    </Tabs>
  );
}
