import { useEffect, useRef, useState } from 'react';

/**
 * Charts: one panel, one small chart, drawn by hand in SVG.
 *
 * Copy this file. It needs `styles/compositions/charts.css` and nothing else
 * from the handbook — no chart library, no colour literals: every mark reads a
 * token through its CSS class.
 *
 * `bar` and `line` take one or more series and an axis of labels; `donut` takes
 * segments. The summary in the heading is the number the panel is about, so a
 * reader gets the figure before the shape. The plot is measured rather than
 * stretched: a `viewBox` whose units are CSS pixels is what keeps dots round and
 * bars true at any panel width.
 */
export type ChartSeries = { label: string; values: number[] };
export type ChartSegment = { label: string; value: number };

export type ChartsProps = {
  kind: 'bar' | 'line' | 'donut';
  title: string;
  note?: string;
  /** The figure the panel is about: "33.1K", "460 GB". */
  summary: { value: string; label?: string; change?: string };
  /** One label per point, under the plot. Short: "11-06". */
  axis?: string[];
  series?: ChartSeries[];
  segments?: ChartSegment[];
  empty?: { title: string; description: string };
};

// The plot is measured in CSS pixels, so these three are the only geometry.
const BASELINE = 104;
const TOP = 6;
const TICK = 126;
const HEIGHT = 134;

function usePlotWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(320);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      const next = Math.round(entry?.contentRect.width ?? 0);
      if (next > 0) setWidth(next);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return { ref, width };
}

function Bars({ width, count, series }: { width: number; count: number; series: ChartSeries[] }) {
  const group = width / count;
  const max = Math.max(...series.flatMap((entry) => entry.values), 1);
  const bar = Math.min(count <= 2 ? 44 : 20, (group * 0.68) / series.length);
  const used = bar * series.length + 3 * (series.length - 1);
  return series.map((entry, index) => (
    <g key={entry.label} data-series={index + 1}>
      {entry.values.map((value, at) => {
        const height = Math.max((value / max) * (BASELINE - TOP), value > 0 ? 2 : 0);
        return (
          <rect
            key={at}
            x={at * group + (group - used) / 2 + index * (bar + 3)}
            y={BASELINE - height}
            width={bar}
            height={height}
          />
        );
      })}
    </g>
  ));
}

function Lines({ width, count, series }: { width: number; count: number; series: ChartSeries[] }) {
  const step = width / count;
  // A line reads as a trend, so it fills the band between its own smallest and
  // largest reading: dropping to zero flattens a latency that moved 20ms into
  // two straight lines. Bars keep the zero baseline, because their length is the
  // number; a line is only its direction.
  const values = series.flatMap((entry) => entry.values);
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  const span = hi - lo || 1;
  const pad = span * 0.12;
  const floor = lo - pad;
  const ceiling = hi + pad;
  const scale = (value: number) => BASELINE - ((value - floor) / (ceiling - floor)) * (BASELINE - TOP);
  return series.map((entry, index) => {
    const points = entry.values.map((value, at) => ({
      x: at * step + step / 2,
      y: scale(value),
    }));
    return (
      <g key={entry.label}>
        {points.length > 1 && (
          <polyline
            className="charts-line"
            data-series={index + 1}
            points={points.map((point) => `${point.x},${point.y}`).join(' ')}
          />
        )}
        {points.map((point, at) => (
          <circle
            className="charts-dot"
            data-series={index + 1}
            key={at}
            cx={point.x}
            cy={point.y}
            r={points.length === 1 ? 4 : 2.5}
          />
        ))}
      </g>
    );
  });
}

function Ring({ segments }: { segments: ChartSegment[] }) {
  const total = segments.reduce((sum, segment) => sum + segment.value, 0) || 1;
  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  const gap = segments.length > 1 ? 2 : 0;
  // Offsets are accumulated up front: a running total inside the markup would
  // depend on render order and on how many times React re-runs it.
  const lengths = segments.map((segment) => (segment.value / total) * circumference);
  const starts = lengths.map((_, index) => lengths.slice(0, index).reduce((sum, length) => sum + length, 0));
  return (
    <svg className="charts-ring" viewBox="0 0 120 120" role="img">
      <g transform="rotate(-90 60 60)">
        {segments.map((segment, index) => {
          const line = Math.max(lengths[index]! - gap, 0.75);
          return (
            <circle
              key={segment.label}
              className="charts-slice"
              data-slice={(index % 3) + 1}
              cx="60"
              cy="60"
              r={radius}
              strokeDasharray={`${line} ${circumference - line}`}
              strokeDashoffset={-starts[index]!}
            />
          );
        })}
      </g>
    </svg>
  );
}

export default function Charts({
  kind,
  title,
  note,
  summary,
  axis,
  series = [],
  segments = [],
  empty,
}: ChartsProps) {
  const { ref, width } = usePlotWidth();
  const count = Math.max(1, ...series.map((entry) => entry.values.length));
  const total = segments.reduce((sum, segment) => sum + segment.value, 0);
  const hasData = kind === 'donut' ? segments.length > 0 && total > 0 : series.some((entry) => entry.values.length > 0);
  const top = segments.reduce(
    (best, segment) => (segment.value > best.value ? segment : best),
    segments[0] ?? { label: '', value: 0 },
  );
  const share = total > 0 ? Math.round((top.value / total) * 100) : 0;

  return (
    <div className="charts" data-kind={kind}>
      <div className="charts-head">
        <div className="charts-heading">
          <h3 className="charts-title">{title}</h3>
          {note && <p className="charts-note">{note}</p>}
        </div>
        <div className="charts-summary">
          <span className="charts-summary-value">{summary.value}</span>
          {summary.label && <span className="charts-summary-label">{summary.label}</span>}
          {summary.change && <span className="charts-summary-change">{summary.change}</span>}
        </div>
      </div>

      {hasData ? (
        <>
          {kind === 'donut' ? (
            <div className="charts-plot charts-plot-donut" ref={ref}>
              <Ring segments={segments} />
              <p className="charts-center" aria-hidden="true">
                <span className="charts-center-value">{share}%</span>
                <span className="charts-center-label">{top.label}</span>
              </p>
            </div>
          ) : (
            <div className="charts-plot" ref={ref}>
              <svg
                className="charts-svg"
                viewBox={`0 0 ${width} ${HEIGHT}`}
                role="img"
                aria-label={`${title}：${summary.value}`}
              >
                <line className="charts-axis" x1="0" x2={width} y1={BASELINE + 0.5} y2={BASELINE + 0.5} />
                {kind === 'bar' ? (
                  <Bars width={width} count={count} series={series} />
                ) : (
                  <Lines width={width} count={count} series={series} />
                )}
                {axis?.map((label, at) => (
                  <text className="charts-tick" key={label} x={(at + 0.5) * (width / count)} y={TICK} textAnchor="middle">
                    {label}
                  </text>
                ))}
              </svg>
            </div>
          )}

          <ul className="charts-legend">
            {kind === 'donut'
              ? segments.map((segment, index) => (
                  <li className="charts-legend-item" key={segment.label}>
                    <span className="charts-swatch" data-slice={(index % 3) + 1} />
                    <span className="charts-legend-label">{segment.label}</span>
                    <span className="charts-legend-value">
                      {Math.round((segment.value / total) * 100)}%
                    </span>
                  </li>
                ))
              : series.map((entry, index) => (
                  <li className="charts-legend-item" key={entry.label}>
                    <span className="charts-swatch" data-series={index + 1} />
                    <span className="charts-legend-label">{entry.label}</span>
                  </li>
                ))}
          </ul>
        </>
      ) : (
        <div className="charts-empty">
          <p className="charts-empty-title">{empty?.title ?? '这段时间没有数据'}</p>
          <p className="charts-empty-note">
            {empty?.description ?? '换一个时间段，或等下一次同步跑完。'}
          </p>
        </div>
      )}
    </div>
  );
}
