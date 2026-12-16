import { Progress, ProgressIndicator, ProgressTrack } from '@ui-sdk/react/progress';

/**
 * KPI: one panel, a row of readings.
 *
 * Copy this file. It needs `styles/compositions/kpi.css` and nothing else from
 * the handbook. The block formats nothing it was not given — whether 33.1K is
 * calls or tokens belongs to the product, so every number arrives as a string.
 *
 * `layout="grid"` puts the readings side by side, wrapping as the panel narrows;
 * `layout="list"` makes one line per reading, value right, detail underneath.
 * A reading grows a sparkline, a quota bar, or a trend chip only when it has the
 * data for one, so a plain number stays a plain number.
 */
export type KpiTrend = {
  /** The whole chip, arrow included: "↑ 12.4%". */
  label: string;
  /** Down is not bad by itself; a falling latency is a good week. */
  tone?: 'good' | 'bad' | 'neutral';
};

export type KpiStat = {
  label: string;
  value: string;
  unit?: string;
  /** One sentence under the reading: "较上月整月", "剩余 8%". */
  note?: string;
  trend?: KpiTrend;
  /** Weekly readings, oldest first. Two points minimum, otherwise nothing draws. */
  spark?: number[];
  /** A quota reading: a bar under the value, shared with the progress component. */
  quota?: { value: number; max?: number; label: string };
};

export type KpiProps = {
  title: string;
  note?: string;
  stats: KpiStat[];
  layout?: 'grid' | 'list';
  /** Keeps the panel and its heading, and replaces every reading with a bar. */
  loading?: boolean;
  foot?: string;
};

const toneOf = { good: 'success', bad: 'danger', neutral: undefined } as const;

function Sparkline({ values }: { values: number[] }) {
  const min = Math.min(...values);
  const span = Math.max(...values) - min || 1;
  const points = values
    .map((value, index) => `${(index / (values.length - 1)) * 100},${30 - ((value - min) / span) * 24}`)
    .join(' ');
  // `preserveAspectRatio="none"` lets the line fill the column it is in; the
  // stroke therefore has to opt out of scaling or a wide panel thins it.
  return (
    <svg className="kpi-spark" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
      <polyline points={points} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export default function Kpi({ title, note, stats, layout = 'grid', loading = false, foot }: KpiProps) {
  return (
    <div className="kpi" data-layout={layout} aria-busy={loading || undefined}>
      <div className="kpi-head">
        <div className="kpi-heading">
          <h3 className="kpi-title">{title}</h3>
          {note && <p className="kpi-note">{note}</p>}
        </div>
      </div>

      {loading ? (
        <div className="kpi-skeletons" aria-hidden="true">
          {[0, 1, 2].map((key) => (
            <div className="kpi-skeleton" key={key}>
              <span />
              <span />
              <span />
            </div>
          ))}
        </div>
      ) : (
        <dl className="kpi-stats">
          {stats.map((stat) => (
            <div className="kpi-stat" key={stat.label}>
              <dt className="kpi-label">{stat.label}</dt>
              <dd className="kpi-body">
                <span className="kpi-reading">
                  <span className="kpi-value">{stat.value}</span>
                  {stat.unit && <span className="kpi-unit">{stat.unit}</span>}
                </span>
                {(stat.trend || stat.note) && (
                  <span className="kpi-meta">
                    {stat.trend && (
                      <span className="badge kpi-trend" data-tone={toneOf[stat.trend.tone ?? 'neutral']}>
                        {stat.trend.label}
                      </span>
                    )}
                    {stat.note && <span className="kpi-note-text">{stat.note}</span>}
                  </span>
                )}
                {stat.spark && stat.spark.length > 1 && <Sparkline values={stat.spark} />}
                {stat.quota && (
                  <span className="kpi-quota">
                    <Progress
                      value={stat.quota.value}
                      max={stat.quota.max ?? 100}
                      aria-label={stat.quota.label}
                      data-complete={stat.quota.value >= (stat.quota.max ?? 100) || undefined}
                    >
                      <ProgressTrack>
                        <ProgressIndicator />
                      </ProgressTrack>
                    </Progress>
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {foot && <p className="kpi-foot">{foot}</p>}
    </div>
  );
}
