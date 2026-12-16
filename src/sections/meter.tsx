import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from '@ui-sdk/react/meter';
import type { CSSProperties } from 'react';
import { Demo, Snippet } from './parts';

/** The `meter` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'meter',
  group: '反馈与数据',
  order: 41,
  title: '度量条',
  note: '说“现在是多少”（8.4 / 10 GB），不是“做到哪一步”；进度描述任务从 0 到 100% 的推进，度量描述一个有上下限的读数。',
};

const stack: CSSProperties = { display: 'grid', gap: 'var(--space-3)', maxInlineSize: '360px' };
const hint: CSSProperties = { margin: 0, color: 'var(--color-muted)', fontSize: 'var(--text-xs)' };

export default function Demo_meter() {
  return (
    <>
          <Demo label="存储用量">
            <div style={stack}>
              <Meter
                value={8.4}
                max={10}
                format={{ style: 'unit', unit: 'gigabyte', maximumFractionDigits: 1 }}
                getValueLabel={(value, details) => `团队存储已用 ${value} GB，共 ${details.max} GB`}
              >
                <MeterLabel>团队存储</MeterLabel>
                <MeterValue>8.4 / 10 GB</MeterValue>
                <MeterTrack><MeterIndicator /></MeterTrack>
              </Meter>
            </div>
          </Demo>
          <Demo label="配额警告">
            <div style={stack}>
              <Meter
                value={92}
                data-tone="warning"
                getValueLabel={(value) => `本月调用配额已用 ${value}%`}
              >
                <MeterLabel>本月调用配额</MeterLabel>
                <MeterValue>92%</MeterValue>
                <MeterTrack><MeterIndicator /></MeterTrack>
              </Meter>
              <p style={hint}>只剩 8%，用完后的调用按每千次 0.4 元计费。</p>
            </div>
          </Demo>
          <Demo label="超过红线">
            <div style={stack}>
              <Meter
                value={19.6}
                max={20}
                data-tone="danger"
                format={{ style: 'unit', unit: 'gigabyte', maximumFractionDigits: 1 }}
                getValueLabel={(value, details) => `共享盘已用 ${value} GB，共 ${details.max} GB`}
              >
                <MeterLabel>共享盘</MeterLabel>
                <MeterValue>19.6 / 20 GB</MeterValue>
                <MeterTrack><MeterIndicator /></MeterTrack>
              </Meter>
              <p style={hint}>超过 20 GB 后新文件会被拒绝，请先归档 3 个月前的版本。</p>
            </div>
          </Demo>
          <Snippet code={`import {
  Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue,
} from "@ui-sdk/react/meter";

export const StorageMeter = () => (
  <Meter
    value={8.4}
    max={10}
    format={{ style: "unit", unit: "gigabyte", maximumFractionDigits: 1 }}
  >
    <MeterLabel>团队存储</MeterLabel>
    <MeterValue>8.4 / 10 GB</MeterValue>
    <MeterTrack><MeterIndicator /></MeterTrack>
  </Meter>
);`} />
        
    </>
  );
}
