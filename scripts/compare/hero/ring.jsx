import { createRoot } from 'react-dom/client';
import { Label, ProgressCircle } from '@heroui/react';

// Mirror of `scripts/compare/ring.jsx`: the same 72% at the reference's three
// sizes, then the unknown state. The label sits beside the ring on both sides
// because that is what the reference offers — a reading in the hole has nothing
// to sit next to here.
const row = { display: 'flex', alignItems: 'center', gap: 12 };

function Ring({ size, id, label, value }) {
  return (
    <section id={id} style={row}>
      <ProgressCircle size={size} aria-label={label} value={value}>
        <ProgressCircle.Track>
          <ProgressCircle.TrackCircle />
          <ProgressCircle.FillCircle />
        </ProgressCircle.Track>
      </ProgressCircle>
      <Label>{label}</Label>
    </section>
  );
}

createRoot(document.querySelector('main')).render(
  <div style={{ display: 'grid', gap: 24 }}>
    <Ring id="sm" size="sm" label="设计资源" value={72} />
    <Ring id="md" size="md" label="设计资源" value={72} />
    <Ring id="lg" size="lg" label="设计资源" value={72} />
    <Ring id="unknown" size="md" label="同步权限" />
  </div>,
);
