import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs';

export const meta = {
  order: 1,
  label: '项目信息',
  note: '三个同级分区共用一条指示条：概览是正文，成员是列表，活动是一条时间记录。',
};

const members = [
  { name: '林知', role: '维护者' },
  { name: '陈默', role: '设计' },
  { name: '周野', role: '工程' },
];

export default function TabsProject({
  shape = 'underline', activation = 'automatic', loop = true,
}: {
  shape?: 'underline' | 'pill';
  activation?: 'automatic' | 'manual';
  loop?: boolean;
}) {
  return (
    <Tabs activation={activation} loop={loop} data-variant={shape === 'pill' ? 'primary' : 'secondary'} defaultValue="overview" aria-label="项目信息">
      <TabsList>
        <TabsIndicator />
        <TabsTab value="overview">概览</TabsTab>
        <TabsTab value="members">成员</TabsTab>
        <TabsTab value="activity">活动</TabsTab>
      </TabsList>
      <TabsPanel value="overview">
        <div className="stack">
          <p>设计系统为内部工具提供统一的按钮、表单和浮层样式。</p>
          <p className="field-hint">最近更新：今天 10:24 · 林知</p>
        </div>
      </TabsPanel>
      <TabsPanel value="members">
        <div className="stack">
          {members.map(({ name, role }) => (
            <div key={name} className="spread">
              <span>{name}</span>
              <span className="field-hint">{role}</span>
            </div>
          ))}
        </div>
      </TabsPanel>
      <TabsPanel value="activity">
        <div className="stack">
          <p>更新了按钮的按下反馈，并补充了深色主题的边界颜色。</p>
          <p className="field-hint">2 小时前 · 林知</p>
        </div>
      </TabsPanel>
    </Tabs>
  );
}
