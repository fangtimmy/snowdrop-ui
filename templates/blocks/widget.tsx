import type { ReactNode } from 'react';

/**
 * Widget: one panel, a title, a body of rows, a footer.
 *
 * Copy this file. It needs `styles/compositions/widget.css` and nothing else
 * from the handbook. The heading takes an actions slot so a "查看全部" or a
 * range switch sits on the title's line; the footer is the one quiet row at the
 * bottom for a link or a total.
 *
 * Three states, all inside the same frame: `ready` draws the rows, `loading`
 * draws the same number of placeholder rows, `empty` writes what is missing and
 * what to do next. A settled panel with no rows falls back to `empty` rather
 * than showing a blank body.
 */
export type WidgetRow = {
  id: string;
  title: string;
  /** The second line: who or which branch, not a repeat of the title. */
  detail: string;
  /** Trailing text: a time, a version, a count. */
  meta?: string;
  /** Absent tone is the neutral label: 进行中, 待评审. */
  status?: { label: string; tone?: 'accent' | 'success' | 'warning' | 'danger' };
};

export type WidgetProps = {
  title: string;
  note?: string;
  actions?: ReactNode;
  rows?: WidgetRow[];
  state?: 'ready' | 'loading' | 'empty';
  /** What "nothing here" means for this panel, in the product's words. */
  empty?: { title: string; description: string; action?: ReactNode };
  footer?: ReactNode;
  /** Rows the skeleton reserves while loading; match the usual list length. */
  skeletonRows?: number;
};

export default function Widget({
  title,
  note,
  actions,
  rows = [],
  state = 'ready',
  empty,
  footer,
  skeletonRows = 3,
}: WidgetProps) {
  const settled = state === 'ready' && rows.length === 0 ? 'empty' : state;

  return (
    <div className="widget" data-state={settled} aria-busy={settled === 'loading' || undefined}>
      <div className="widget-head">
        <div className="widget-heading">
          <h3 className="widget-title">{title}</h3>
          {note && <p className="widget-note">{note}</p>}
        </div>
        {actions && <div className="widget-actions">{actions}</div>}
      </div>

      <div className="widget-body">
        {settled === 'loading' && (
          <div className="widget-skeletons" aria-hidden="true">
            {Array.from({ length: skeletonRows }, (_, key) => (
              <div className="widget-skeleton" key={key}>
                <span />
                <span />
              </div>
            ))}
          </div>
        )}

        {settled === 'empty' && (
          <div className="widget-empty">
            <p className="widget-empty-title">{empty?.title ?? '这个项目还没有部署记录'}</p>
            <p className="widget-empty-note">
              {empty?.description ?? '合入 main 之后，第一次部署会出现在这里。'}
            </p>
            {empty?.action && <div className="widget-empty-action">{empty.action}</div>}
          </div>
        )}

        {settled === 'ready' && (
          <ul className="widget-rows">
            {rows.map((row) => (
              <li className="widget-row" key={row.id}>
                <span className="widget-row-copy">
                  <span className="widget-row-title" title={row.title}>{row.title}</span>
                  <span className="widget-row-detail" title={row.detail}>{row.detail}</span>
                </span>
                <span className="widget-row-trailing">
                  {row.status && (
                    <span className="badge" data-tone={row.status.tone}>{row.status.label}</span>
                  )}
                  {row.meta && <span className="widget-row-meta">{row.meta}</span>}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {footer && <div className="widget-foot">{footer}</div>}
    </div>
  );
}
