import { useMemo, useState } from 'react';
import { Button } from '@ui-sdk/react/button';
import { ArrowUpDown, Search } from 'lucide-react';

/**
 * List view: one panel, a toolbar, rows that select, and a count.
 *
 * Copy this file. It needs `styles/compositions/list-view.css` and nothing else
 * from the handbook. The toolbar's three jobs are the ones a list always has —
 * search, filter, order — and each of them is a control in the panel, not a
 * second header: search narrows as you type, "只看进行中" keeps the open rows,
 * and the order button swaps the date order for the name order.
 *
 * The block owns that state on purpose: a list is not an SDK widget, so there is
 * no primitive whose state this would otherwise fight. Selection is local too —
 * the answer to "which row am I looking at" belongs to the panel.
 */
export type ListRow = {
  id: string;
  name: string;
  /** The second line: what the row is, not a repeat of its name. */
  detail: string;
  /** Trailing text: a time, a version, a count. */
  meta: string;
  /** One or two glyphs for the avatar: 林, 陈. */
  initials: string;
  /** A row that is still open survives the toolbar filter. */
  open?: boolean;
  /** Absent tone is the neutral label: 进行中, 待评审. */
  status?: { label: string; tone?: 'accent' | 'success' | 'warning' | 'danger' };
};

export type ListViewProps = {
  title: string;
  note?: string;
  rows: ListRow[];
  defaultSelected?: string;
  /** What "nothing here at all" means for this list. */
  empty?: { title: string; description: string };
};

export default function ListView({ title, note, rows, defaultSelected, empty }: ListViewProps) {
  const [query, setQuery] = useState('');
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [byName, setByName] = useState(false);
  const [selected, setSelected] = useState(defaultSelected ?? rows[0]?.id);

  const shown = useMemo(() => {
    const term = query.trim().toLowerCase();
    const matches = rows.filter((row) => {
      const text = `${row.name}${row.detail}${row.meta}`.toLowerCase();
      return (term === '' || text.includes(term)) && (!onlyOpen || row.open);
    });
    return byName ? [...matches].sort((a, b) => a.name.localeCompare(b.name, 'zh-Hans-CN')) : matches;
  }, [rows, query, onlyOpen, byName]);

  const current = rows.find((row) => row.id === selected);

  return (
    <div className="list-view">
      <div className="list-view-head">
        <div className="list-view-heading">
          <h3 className="list-view-title">{title}</h3>
          {note && <p className="list-view-note">{note}</p>}
        </div>
      </div>

      <div className="list-view-toolbar">
        <div className="input-group list-view-search">
          <Search aria-hidden="true" />
          <input
            className="input"
            type="search"
            placeholder="搜索项目或负责人"
            aria-label="搜索项目或负责人"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <Button
          data-size="sm"
          data-variant="ghost"
          aria-pressed={onlyOpen}
          onClick={() => setOnlyOpen((value) => !value)}
        >
          只看进行中
        </Button>
        <Button data-size="sm" data-variant="ghost" onClick={() => setByName((value) => !value)}>
          <ArrowUpDown aria-hidden="true" />
          {byName ? '按名称' : '按更新'}
        </Button>
      </div>

      {shown.length > 0 ? (
        <ul className="list-view-rows">
          {shown.map((row) => (
            <li key={row.id}>
              <button
                type="button"
                className="list-view-row"
                aria-pressed={row.id === selected}
                onClick={() => setSelected(row.id)}
              >
                <span className="list-view-avatar" aria-hidden="true">{row.initials}</span>
                <span className="list-view-copy">
                  <span className="list-view-name" title={row.name}>{row.name}</span>
                  <span className="list-view-detail" title={row.detail}>{row.detail}</span>
                </span>
                <span className="list-view-trailing">
                  {row.status && (
                    <span className="badge" data-tone={row.status.tone}>{row.status.label}</span>
                  )}
                  <span className="list-view-meta">{row.meta}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="list-view-empty">
          <p className="list-view-empty-title">
            {rows.length === 0
              ? empty?.title ?? '这个工作区还没有项目'
              : '没有匹配的项目'}
          </p>
          <p className="list-view-empty-note">
            {rows.length === 0
              ? empty?.description ?? '新建一个项目之后，它会出现在这里。'
              : '换一个关键词，或关掉「只看进行中」。'}
          </p>
        </div>
      )}

      <div className="list-view-foot">
        <span role="status">
          显示 {shown.length} / {rows.length} 个项目
        </span>
        <span className="list-view-foot-selected">{current ? `已选：${current.name}` : '未选中'}</span>
      </div>
    </div>
  );
}
