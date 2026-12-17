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
      {/* The page's own title already says this is the index; a second heading
          repeating it only added a row of type. */}
      <div className="gallery-index-head">
        <p id="gallery-index-title">{SECTION_GROUPS.reduce((total, group) => total + group.sections.length, 0)} 个部件，按视觉家族分组。点开是单个组件的页面：示例、源码和属性表。</p>
      </div>
      {SECTION_GROUPS.map((group) => (
        <div className="gallery-group" key={group.label}>
          <h3 className="gallery-group-label">{group.label}</h3>
          <ul className="gallery-grid">
            {group.sections.map((section) => (
              <li key={section.id}>
                <Link className="gallery-card" to={{ pathname: `/components/${section.id}`, search }}>
                  <span className="gallery-thumb">
                    <img src={`${base}shots/${section.id}.jpg`} alt="" width={720} height={480} loading="lazy" decoding="async" />
                    {section.badge && <span className="gallery-badge">{section.badge}</span>}
                  </span>
                  <span className="gallery-copy">
                    <span className="gallery-title">{section.title}</span>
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
