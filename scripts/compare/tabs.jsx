import { createRoot } from 'react-dom/client';
import {
  Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab,
} from '@ui-sdk/react/tabs';
import {
  SegmentedControl, SegmentedControlIndicator, SegmentedControlItem,
} from '@ui-sdk/react/segmented-control';

// Same three labels, same selected one, same copy as the reference fixture.
const view = location.pathname.slice(1);
const tabs = [
  ['overview', '概览'],
  ['members', '成员'],
  ['activity', '活动'],
];
const copy = '灰度覆盖设计系统与计费后台。';
// Same page-level reset on both sides: see the reference fixture.
const paragraph = { margin: 0 };

function Fixture() {
  if (view === 'segmented') {
    return (
      <SegmentedControl defaultValue="overview" aria-label="项目分区">
        <SegmentedControlIndicator />
        {tabs.map(([value, label]) => (
          <SegmentedControlItem key={value} value={value}>{label}</SegmentedControlItem>
        ))}
      </SegmentedControl>
    );
  }
  return (
    <Tabs
      data-variant={view === 'pill' ? 'primary' : 'secondary'}
      defaultValue="overview"
      aria-label="项目分区"
    >
      <TabsList>
        <TabsIndicator />
        {tabs.map(([value, label]) => (
          <TabsTab key={value} value={value}>{label}</TabsTab>
        ))}
      </TabsList>
      {tabs.map(([value]) => (
        <TabsPanel key={value} value={value}>
          <p style={paragraph}>{copy}</p>
        </TabsPanel>
      ))}
    </Tabs>
  );
}

createRoot(document.querySelector('main')).render(<Fixture />);
