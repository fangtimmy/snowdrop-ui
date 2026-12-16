import { Link } from 'react-router-dom';
import { usePreviewSearch } from '../docs/theme';
import { SECTION_GROUPS } from '../sections';

/**
 * The index of everything, as pictures.
 *
 * A demo is the honest thumbnail: it is the same code the section below renders,
 * captured by `scripts/shots.ts`, so it cannot drift from the component. Cards
 * carry the family, the name, one line of purpose, and — once the gallery has
 * prebuilt blocks — a badge instead of a second list.
 *
 * A missing shot is not an error: a fresh clone has none until `bun run shots`
 * runs, and the card falls back to an empty plate of the same size.
 */
const base = import.meta.env.BASE_URL;

export default function GalleryIndex() {
  const search = usePreviewSearch();
  return (
    <section className="gallery-index" aria-labelledby="gallery-index-title">
      <div className="gallery-index-head">
        <h2 id="gallery-index-title">全部组件</h2>
        <p>{SECTION_GROUPS.reduce((total, group) => total + group.sections.length, 0)} 个部件，按用途分组。点开是单个组件的页面，下面是同一批示例的长页。</p>
      </div>
      {SECTION_GROUPS.map((group) => (
        <div className="gallery-group" key={group.label}>
          <h3 className="gallery-group-label">{group.label}</h3>
          <ul className="gallery-grid">
            {group.sections.map((section) => (
              <li key={section.id}>
                <Link className="gallery-card" to={{ pathname: `/components/${section.id}`, search }}>
                  <span className="gallery-thumb">
                    <img src={`${base}shots/${section.id}.jpg`} alt="" width={480} height={300} loading="lazy" decoding="async" />
                    {section.badge && <span className="gallery-badge">{section.badge}</span>}
                  </span>
                  <span className="gallery-copy">
                    <span className="gallery-title">{section.title}</span>
                    <span className="gallery-note">{section.note}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
