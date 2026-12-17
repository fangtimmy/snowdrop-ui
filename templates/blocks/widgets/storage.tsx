import { Meter, MeterIndicator, MeterTrack } from '@ui-sdk/react/meter';
import { HardDrive } from 'kubai-icons-react/line';

export default function Storage() {
  return (
    <div className="stack">
      <div className="row"><HardDrive size={18} trigger="auto" />存储空间</div>
      <Meter aria-label="存储空间" value={68.4} max={100}>
        <MeterTrack><MeterIndicator /></MeterTrack>
      </Meter>
      <span className="field-hint">68.4 / 100 GB</span>
    </div>
  );
}
