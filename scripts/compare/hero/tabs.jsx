import { createRoot } from 'react-dom/client';
import { Tabs } from '@heroui/react';

// One page per part: a tab bar is a box, a row of targets and a rule or a pill,
// and the reference answers each with a different node. The three views render
// the same three labels with the same one selected.
const view = location.pathname.slice(1);
const tabs = [
  ['overview', '概览'],
  ['members', '成员'],
  ['activity', '活动'],
];
const copy = '灰度覆盖设计系统与计费后台。';
// The reference's stylesheet resets paragraph margins and ours leaves prose
// alone; zeroing them on both sides keeps that page difference out of the panel
// crop, the way the dialog fixture does.
const paragraph = { margin: 0 };

const list = (
  <Tabs.ListContainer>
    <Tabs.List aria-label="项目分区">
      {tabs.map(([id, label]) => (
        <Tabs.Tab key={id} id={id}>
          {label}
          <Tabs.Indicator />
        </Tabs.Tab>
      ))}
    </Tabs.List>
  </Tabs.ListContainer>
);

function Fixture() {
  // HeroUI has no segmented control; its filled tab track is the same shape, so
  // the segmented column compares against it.
  if (view === 'segmented') return <Tabs variant="primary" aria-label="项目分区">{list}</Tabs>;
  return (
    <Tabs variant={view === 'pill' ? 'primary' : 'secondary'}>
      {list}
      {tabs.map(([id]) => (
        <Tabs.Panel key={id} id={id}>
          <p style={paragraph}>{copy}</p>
        </Tabs.Panel>
      ))}
    </Tabs>
  );
}

createRoot(document.querySelector('main')).render(<Fixture />);
