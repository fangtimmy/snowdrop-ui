import { startTransition, useMemo, useOptimistic } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Input, InputClear, InputGroup } from '@ui-sdk/react/input';
import { ChevronRight, Search, X } from 'kubai-icons-react/line';
import { usePageHeadings } from '../docs/PageContents';
import { usePreviewSearch } from '../docs/theme';
import { matchesSection, SECTION_GROUPS, TEMPLATE_GROUPS } from '../sections';

const base = import.meta.env.BASE_URL;

export default function GalleryIndex({ templates }: { templates: boolean }) {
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
  const groups = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const directory = templates ? TEMPLATE_GROUPS : SECTION_GROUPS;
    return directory.map(({ label, sections }) => ({
      label,
      sections: sections.filter(item => label.includes(needle) || ('sdk' in item
        ? matchesSection(item, needle)
        : [item.title, item.note, item.id].join(' ').toLowerCase().includes(needle))),
    })).filter(group => group.sections.length);
  }, [templates, query]);
  const headings = useMemo(() => groups.map(({ label }) => ({ id: label, text: label })), [groups]);
  const theme = usePageHeadings(headings);
  return (
    <div className={templates ? 'gallery-index gallery-templates' : 'gallery-index'}>
      <div className="gallery-index-head">
        <InputGroup>
          <Search trigger="auto" />
          <Input aria-label={templates ? '搜索模板' : '筛选组件'} placeholder={templates ? '搜索应用模板或预制块' : '搜索组件、用途或示例'} value={query} onValueChange={filter} />
          <InputClear aria-label="清除筛选"><X trigger="auto" /></InputClear>
        </InputGroup>
      </div>
      {!groups.length && <p role="status">{templates ? '没有匹配的模板，试试「项目」或「看板」。' : '没有匹配的组件，试试「日期」或「表格」。'}</p>}
      {groups.map((group) => (
        <section className="gallery-group" key={group.label} id={group.label}>
          <h2 className="gallery-group-label">{group.label}</h2>
          <ul className="gallery-grid">
            {group.sections.map((section) => {
              const app = !('sdk' in section);
              const image = (app ? 'templates/' : '') + section.id + '.jpg';
              return (
                <li key={section.id}>
                  <Link className={app ? 'gallery-card demo-frame gallery-app' : 'gallery-card demo-frame'} to={{ pathname: section.path, search }}>
                    <span className="gallery-copy">
                      <span className="gallery-title">{section.title}</span>
                      {!templates && 'badge' in section && section.badge && <span className="gallery-badge">{section.badge}</span>}
                      <ChevronRight trigger="auto" />
                    </span>
                    <picture className="gallery-thumb demo-canvas">
                      {theme !== 'light' && (
                        <source srcSet={`${base}shots/dark/${image}`}
                          media={theme === 'system' ? '(prefers-color-scheme: dark)' : undefined} />
                      )}
                      <img src={`${base}shots/${image}`} alt="" width={app ? 832 : 720} height={app ? 520 : 480} loading="lazy" decoding="async" />
                    </picture>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
