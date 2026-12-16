import { Progress, ProgressIndicator, ProgressTrack } from '@ui-sdk/react/progress';
import type { CSSProperties } from 'react';

export const meta = {
  order: 4,
  label: '仪表环',
  note: '大环由块自己定直径：--progress-size 定环的大小，读数写进 .progress-ring-text 放在环心。',
};

// A block may draw a gauge larger than any control: one property, no fourth size
// on the component. The reading in the hole is hidden from screen readers because
// the progressbar already announces its own value.
const gauge = (size: string) => ({ '--progress-size': size } as CSSProperties);

export default function ProgressGauge() {
  return (
    <div className="row" style={{ gap: 'var(--space-6)' }}>
      <Progress data-shape="circle" value={72} aria-label="预览构建通过率" style={gauge('96px')}>
        <ProgressTrack>
          <ProgressIndicator />
          <span className="progress-ring-text" aria-hidden="true">72%</span>
        </ProgressTrack>
      </Progress>
      <Progress data-shape="circle" value={100} aria-label="成员目录同步" style={gauge('64px')}>
        <ProgressTrack>
          <ProgressIndicator />
          <span className="progress-ring-text" aria-hidden="true">100%</span>
        </ProgressTrack>
      </Progress>
    </div>
  );
}
