// The Snowdrop side of the ring comparison. Same 72%, same three sizes as
// `hero/ring.jsx`, then the unknown state. See suites/ring.mjs.
import { createRoot } from 'react-dom/client';
import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack } from '@ui-sdk/react/progress';

const row = { display: 'flex', alignItems: 'center', gap: 12 };

function Ring({ size, id, label, value }) {
  return (
    <section id={id} style={row}>
      <Progress data-shape="circle" data-size={size} value={value} aria-label={label}>
        <ProgressTrack><ProgressIndicator /></ProgressTrack>
        <ProgressLabel>{label}</ProgressLabel>
      </Progress>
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
