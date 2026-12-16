import { createRoot } from 'react-dom/client';
import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from '@ui-sdk/react/progress';
import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from '@ui-sdk/react/meter';

// Mirror of `hero/progress.jsx`: same copy, same values, same three columns.
// Two shapes differ by anatomy, not by choice: our label and reading share a
// `.spread` row (the published primitive) where the reference has grid areas, and
// the ring carries its label and reading in its own grid where the reference
// puts a `Label` beside the svg.
const view = location.pathname.slice(1);

const bars = <>
  <section id="upload">
    <Progress value={64} max={100} aria-label="上传设计资源">
      <div className="spread">
        <ProgressLabel>上传设计资源</ProgressLabel>
        <ProgressValue />
      </div>
      <ProgressTrack><ProgressIndicator /></ProgressTrack>
    </Progress>
  </section>
  <section id="synced">
    <Progress value={100} max={100} aria-label="同步成员">
      <div className="spread">
        <ProgressLabel>同步成员</ProgressLabel>
        <ProgressValue />
      </div>
      <ProgressTrack><ProgressIndicator /></ProgressTrack>
    </Progress>
  </section>
  <section id="unknown">
    <Progress value={null} aria-label="正在连接运行环境">
      <ProgressLabel>正在连接运行环境</ProgressLabel>
      <ProgressTrack><ProgressIndicator /></ProgressTrack>
    </Progress>
  </section>
</>;

const rings = <>
  <section id="build">
    <Progress data-shape="circle" value={72} aria-label="预览构建">
      <ProgressTrack><ProgressIndicator /></ProgressTrack>
      <ProgressLabel>预览构建</ProgressLabel>
      <ProgressValue />
    </Progress>
  </section>
  <section id="permissions">
    <Progress data-shape="circle" value={null} aria-label="正在同步成员权限">
      <ProgressTrack><ProgressIndicator /></ProgressTrack>
      <ProgressLabel>正在同步成员权限</ProgressLabel>
    </Progress>
  </section>
</>;

const meters = <>
  <section id="storage">
    <Meter value={8.4} max={10} aria-label="团队存储">
      <MeterLabel>团队存储</MeterLabel>
      <MeterValue>8.4 / 10 GB</MeterValue>
      <MeterTrack><MeterIndicator /></MeterTrack>
    </Meter>
  </section>
  <section id="quota">
    <Meter value={92} data-tone="warning" aria-label="本月调用配额">
      <MeterLabel>本月调用配额</MeterLabel>
      <MeterValue>92%</MeterValue>
      <MeterTrack><MeterIndicator /></MeterTrack>
    </Meter>
  </section>
  <section id="shared">
    <Meter value={19.6} max={20} data-tone="danger" aria-label="共享盘">
      <MeterLabel>共享盘</MeterLabel>
      <MeterValue>19.6 / 20 GB</MeterValue>
      <MeterTrack><MeterIndicator /></MeterTrack>
    </Meter>
  </section>
</>;

const parts = { bar: bars, ring: rings, meter: meters };

createRoot(document.querySelector('main')).render(
  <div style={{ display: 'grid', gap: '24px' }}>{parts[view] ?? bars}</div>,
);
