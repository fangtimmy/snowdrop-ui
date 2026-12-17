import { startTransition, useMemo, useOptimistic } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Input, InputClear, InputGroup } from '@ui-sdk/react/input';
import { ChevronRight, Search, X } from 'kubai-icons-react/line';
import { usePageHeadings } from '../docs/PageContents';
import { usePreviewSearch } from '../docs/theme';
import { matchesSection, SECTION_GROUPS } from '../sections';

const base = import.meta.env.BASE_URL;

export default function GalleryIndex() {
  const search = usePreviewSearch();
  const [params, setParams] = useSearchParams();
  // Location updates are transitions. Typing must update the controlled input
  // immediately, even when the previous character's navigation is still pending.
  const [query, setQuery] = useOptimistic(params.get('q') ?? '');

  function filter(value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set('q', value);
    else next.delete('q');
    startTransition(() => {
      setQuery(value);
      setParams(next, { replace: true });
    });
  }
  const groups = useMemo(() => SECTION_GROUPS.map(({ label, sections }) => ({
    label,
    sections: sections.filter((section) => matchesSection(section, query)),
  })).filter((group) => group.sections.length), [query]);
  const headings = useMemo(() => groups.map(({ label }) => ({ id: label, text: label })), [groups]);
  const theme = usePageHeadings(headings);
  return (
    <div className="gallery-index">
      <div className="gallery-index-head">
        <InputGroup>
          <Search trigger="auto" />
          <Input aria-label="筛选组件和模板" placeholder="搜索组件、用途或示例" value={query} onValueChange={filter} />
          <InputClear aria-label="清除筛选"><X trigger="auto" /></InputClear>
        </InputGroup>
      </div>
      {!groups.length && <p role="status">没有匹配的组件或模板，试试「日期」或「表格」。</p>}
      {groups.map((group) => (
        <section className="gallery-group" key={group.label} id={group.label}>
          <h2 className="gallery-group-label">{group.label}</h2>
          <ul className="gallery-grid">
            {group.sections.map((section) => (
              <li key={section.id}>
                <Link className="gallery-card demo-frame" to={{ pathname: `/components/${section.id}`, search }}>
                  <span className="gallery-copy">
                    <span className="gallery-title">{section.title}</span>
                    {section.badge && <span className="gallery-badge">{section.badge}</span>}
                    <ChevronRight trigger="auto" />
                  </span>
                  <picture className="gallery-thumb demo-canvas">
                    {theme !== 'light' && (
                      <source srcSet={`${base}shots/dark/${section.id}.jpg`}
                        media={theme === 'system' ? '(prefers-color-scheme: dark)' : undefined} />
                    )}
                    <img src={`${base}shots/${section.id}.jpg`} alt="" width={720} height={480} loading="lazy" decoding="async" />
                  </picture>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
