import { createRoot } from 'react-dom/client';
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack, SliderValue } from '@ui-sdk/react/slider';

// Mirror of `hero/slider.jsx`: same copy, same values, same three states. The
// label and the value are a row above the rail, which is what a field in this
// library looks like; HeroUI puts them in the slider's own grid.
const marks = [0, 50, 100];
const lanes = [
  { label: '预发', value: 20 },
  { label: '灰度', value: 45 },
  { label: '生产', value: 100 },
];

createRoot(document.querySelector('main')).render(<>
  <section id="canary">
    <Slider defaultValue={42} min={0} max={100} aria-label="发布面板灰度" thumbAlignment="edge">
      <div className="spread">
        <span className="field-label">发布面板灰度（%）</span>
        <SliderValue />
      </div>
      <SliderControl>
        <SliderTrack><SliderIndicator /></SliderTrack>
        <SliderThumb index={0} aria-label="发布面板灰度" />
      </SliderControl>
      <div className="slider-marks">
        {marks.map((value) => <span key={value} className="slider-mark">{value}</span>)}
      </div>
    </Slider>
  </section>
  <section id="budget">
    <Slider defaultValue={[240, 680]} min={0} max={1000} step={10} aria-label="月度预算" thumbAlignment="edge">
      <div className="spread">
        <span className="field-label">月度预算（元）</span>
        <SliderValue />
      </div>
      <SliderControl>
        <SliderTrack><SliderIndicator /></SliderTrack>
        <SliderThumb index={0} aria-label="最低预算" />
        <SliderThumb index={1} aria-label="最高预算" />
      </SliderControl>
    </Slider>
  </section>
  <section id="hold">
    <Slider defaultValue={60} min={0} max={365} disabled aria-label="审计日志保留" thumbAlignment="edge">
      <div className="spread">
        <span className="field-label">审计日志保留（天）</span>
        <SliderValue />
      </div>
      <SliderControl>
        <SliderTrack><SliderIndicator /></SliderTrack>
        <SliderThumb index={0} aria-label="审计日志保留" />
      </SliderControl>
    </Slider>
  </section>
  <section id="channels">
    {lanes.map((lane) => (
      <div key={lane.label} style={{ inlineSize: '96px', blockSize: '200px' }}>
        <Slider defaultValue={lane.value} min={0} max={100} orientation="vertical" thumbAlignment="edge" aria-label={`${lane.label}流量（%）`}>
          <SliderValue />
          <SliderControl>
            <SliderTrack><SliderIndicator /></SliderTrack>
            <SliderThumb index={0} aria-label={`${lane.label}流量`} />
          </SliderControl>
          <span className="field-label">{lane.label}</span>
        </Slider>
      </div>
    ))}
  </section>
</>);
