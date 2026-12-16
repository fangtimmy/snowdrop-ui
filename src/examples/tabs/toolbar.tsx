import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs';

export const meta = {
  order: 2,
  label: '工具栏',
  note: '落在工具栏里的分区切换用胶囊轨道（data-variant="primary"），和分段控件是同一条选择条。',
};

export default function TabsToolbar() {
  return (
    <div className="stack">
      <div className="toolbar-region">
        <div className="toolbar">
          <Tabs data-variant="primary" defaultValue="overview" aria-label="项目分区">
            <TabsList>
              <TabsIndicator />
              <TabsTab value="overview">概览</TabsTab>
              <TabsTab value="members">成员</TabsTab>
              <TabsTab value="activity">活动</TabsTab>
            </TabsList>
            <TabsPanel value="overview">
              <p>设计系统给内部工具提供同一套按钮、字段和浮层；第三版在 2026-11-12 进入灰度。</p>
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
                <div className="spread">
                  <span>周野</span>
                  <span className="field-hint">工程</span>
                </div>
              </div>
            </TabsPanel>
            <TabsPanel value="activity">
              <div className="stack">
                <p>把发布面板的分区切换从下划线换成胶囊轨道，灰底上的边界更清楚。</p>
                <p className="field-hint">今天 10:24 · 林知</p>
              </div>
            </TabsPanel>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
