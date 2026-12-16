import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs';

export const meta = {
  order: 3,
  label: '很多标签',
  note: '标签放不下时横向滚动而不是把页面撑宽；禁用的标签留在原位、仍然读得清。',
};

export default function TabsOverflow() {
  return (
    <Tabs defaultValue="overview" aria-label="发布面板分区">
      <TabsList>
        <TabsIndicator />
        <TabsTab value="overview">概览</TabsTab>
        <TabsTab value="members">成员</TabsTab>
        <TabsTab value="activity">活动</TabsTab>
        <TabsTab value="files">文件</TabsTab>
        <TabsTab value="release">发布面板 · 2026-11-12</TabsTab>
        <TabsTab value="audit">审计</TabsTab>
        <TabsTab value="settings">设置</TabsTab>
        <TabsTab value="archive" disabled>归档</TabsTab>
      </TabsList>
      <TabsPanel value="overview">
        <p>发布面板把灰度、回滚和通知收在一页；这次改动只动外观，行为仍然由 SDK 提供。</p>
      </TabsPanel>
      <TabsPanel value="members">
        <p>林知、陈默、周野在组里，吴桐已离开，他的权限在 2026-11-12 收回。</p>
      </TabsPanel>
      <TabsPanel value="activity">
        <p className="field-hint">今天 10:24 · 林知 补充了灰度范围</p>
      </TabsPanel>
      <TabsPanel value="files">
        <p className="field-hint">回滚步骤.pdf · 12,500 KB · 周野上传</p>
      </TabsPanel>
      <TabsPanel value="release">
        <p>这一轮灰度覆盖设计系统和计费后台，共 48,000 名用户；回滚窗口 30 分钟。</p>
      </TabsPanel>
      <TabsPanel value="audit">
        <p className="field-hint">近 7 天 96,000 条操作记录，按时间倒序。</p>
      </TabsPanel>
      <TabsPanel value="settings">
        <p className="field-hint">只有维护者能修改通知规则和归档策略。</p>
      </TabsPanel>
    </Tabs>
  );
}
