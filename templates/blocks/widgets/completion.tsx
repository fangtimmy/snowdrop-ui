import { Progress, ProgressIndicator, ProgressTrack } from '@ui-sdk/react/progress';
import type { CSSProperties } from 'react';

export default function Completion() {
  return (
    <div className="stack" style={{ justifyItems: 'center' }}>
      <Progress data-shape="circle" value={72} aria-label="本月完成率"
        style={{ '--progress-size': 'calc(96 * var(--ui-unit))' } as CSSProperties}>
        <ProgressTrack>
          <ProgressIndicator />
          <strong className="progress-ring-text" style={{ fontSize: 'var(--text-xl)' }} aria-hidden="true">72%</strong>
        </ProgressTrack>
      </Progress>
      <span className="field-hint">本月完成率</span>
    </div>
  );
}
