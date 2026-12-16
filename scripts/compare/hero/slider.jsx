import { createRoot } from 'react-dom/client';
import { Label, Slider } from '@heroui/react';

// The same three questions Snowdrop's fixture asks, in the same order: a single
// value with marks, a range, and a disabled one whose value has to stay readable.
const marks = [0, 50, 100];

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
</>);
