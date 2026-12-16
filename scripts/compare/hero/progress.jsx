import { createRoot } from 'react-dom/client';
import { Label, Meter, ProgressBar, ProgressCircle } from '@heroui/react';

// The same three families, copy and values as `progress.jsx`: a bar with its
// reading, a finished bar and an unknown one; a determinate ring and an unknown
// one; three meters whose threshold is the caller's `color` here and
// `data-tone` on our side. `view` selects the column, exactly as the pickers
// pair does.
const view = location.pathname.slice(1);

const bars = <>
  <section id="upload">
    <ProgressBar aria-label="上传设计资源" value={64}>
      <Label>上传设计资源</Label>
      <ProgressBar.Output />
      <ProgressBar.Track><ProgressBar.Fill /></ProgressBar.Track>
    </ProgressBar>
  </section>
  <section id="synced">
    <ProgressBar aria-label="同步成员" color="success" value={100}>
      <Label>同步成员</Label>
      <ProgressBar.Output />
      <ProgressBar.Track><ProgressBar.Fill /></ProgressBar.Track>
    </ProgressBar>
  </section>
  <section id="unknown">
    <ProgressBar aria-label="正在连接运行环境" isIndeterminate>
      <Label>正在连接运行环境</Label>
      <ProgressBar.Track><ProgressBar.Fill /></ProgressBar.Track>
    </ProgressBar>
  </section>
</>;

// The ring has no output slot: its reading is part of the label the caller
// writes, so the label here is the same two words our side splits in two nodes.
const rings = <>
  <section id="build">
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <ProgressCircle aria-label="预览构建" value={72}>
        <ProgressCircle.Track>
          <ProgressCircle.TrackCircle />
          <ProgressCircle.FillCircle />
        </ProgressCircle.Track>
      </ProgressCircle>
      <Label>预览构建</Label>
    </div>
  </section>
  <section id="permissions">
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <ProgressCircle aria-label="正在同步成员权限" isIndeterminate>
        <ProgressCircle.Track>
          <ProgressCircle.TrackCircle />
          <ProgressCircle.FillCircle />
        </ProgressCircle.Track>
      </ProgressCircle>
      <Label>正在同步成员权限</Label>
    </div>
  </section>
</>;

const meters = <>
  <section id="storage">
    <Meter aria-label="团队存储" maxValue={10} value={8.4}>
      <Label>团队存储</Label>
      <Meter.Output>8.4 / 10 GB</Meter.Output>
      <Meter.Track><Meter.Fill /></Meter.Track>
    </Meter>
  </section>
  <section id="quota">
    <Meter aria-label="本月调用配额" color="warning" value={92}>
      <Label>本月调用配额</Label>
      <Meter.Output>92%</Meter.Output>
      <Meter.Track><Meter.Fill /></Meter.Track>
    </Meter>
  </section>
  <section id="shared">
    <Meter aria-label="共享盘" color="danger" maxValue={20} value={19.6}>
      <Label>共享盘</Label>
      <Meter.Output>19.6 / 20 GB</Meter.Output>
      <Meter.Track><Meter.Fill /></Meter.Track>
    </Meter>
  </section>
</>;

const parts = { bar: bars, ring: rings, meter: meters };

createRoot(document.querySelector('main')).render(
  <div style={{ display: 'grid', gap: '24px' }}>{parts[view] ?? bars}</div>,
);
