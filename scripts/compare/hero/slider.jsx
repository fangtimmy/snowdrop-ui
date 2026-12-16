import { createRoot } from 'react-dom/client';
import { Label, Slider } from '@heroui/react';

// The same three questions Snowdrop's fixture asks, in the same order: a single
// value with marks, a range, and a disabled one whose value has to stay readable.
const marks = [0, 50, 100];
const lanes = [
  { label: '预发', value: 20 },
  { label: '灰度', value: 45 },
  { label: '生产', value: 100 },
];

createRoot(document.querySelector('main')).render(<>
  <section id="canary">
    <Slider defaultValue={42} minValue={0} maxValue={100}>
      <Label>发布面板灰度（%）</Label>
      <Slider.Output />
      <Slider.Track><Slider.Fill /><Slider.Thumb /></Slider.Track>
      <Slider.Marks>
        {marks.map((value) => <Slider.Mark key={value} value={value}>{value}</Slider.Mark>)}
      </Slider.Marks>
    </Slider>
  </section>
  <section id="budget">
    <Slider defaultValue={[240, 680]} minValue={0} maxValue={1000} step={10}>
      <Label>月度预算（元）</Label>
      <Slider.Output />
      <Slider.Track><Slider.Fill /><Slider.Thumb index={0} /><Slider.Thumb index={1} /></Slider.Track>
    </Slider>
  </section>
  <section id="hold">
    <Slider defaultValue={60} minValue={0} maxValue={365} isDisabled>
      <Label>审计日志保留（天）</Label>
      <Slider.Output />
      <Slider.Track><Slider.Fill /><Slider.Thumb /></Slider.Track>
    </Slider>
  </section>
  {/* Three verticals in a row, the way a page turns the same part on its side:
      reading above, name below, and one height for all three. The wrapper is the
      channel strip a page would give it — a slider whose width is the whole page
      is a horizontal slider lying down. */}
  <section id="channels">
    {lanes.map((lane) => (
      <div key={lane.label} style={{ inlineSize: '96px', blockSize: '200px' }}>
        <Slider className="h-full" defaultValue={lane.value} minValue={0} maxValue={100} orientation="vertical">
          <Slider.Output />
          <Slider.Track><Slider.Fill /><Slider.Thumb /></Slider.Track>
          <Label>{lane.label}</Label>
        </Slider>
      </div>
    ))}
  </section>
</>);
