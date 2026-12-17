import { useState, type ReactNode } from 'react';
import { useSkin } from '../docs/skin';
import { specimenManifest } from '../specimens/manifest';
import './specimen.css';

type Item = { label: string; note?: string; node: ReactNode };
type Group = { label: string; note?: string; items: Item[] };
type Catalogue = { groups: Group[] };

/**
 * Specimen modules are plain data: a list of groups, each a list of rendered
 * cells. They are read once at module load, so nothing is created during render
 * and a page only pays for the grids it shows.
 */
const modules = import.meta.glob<{ default: Catalogue }>('../specimens/*.tsx', { eager: true });

const catalogues = new Map<string, Catalogue>(
  Object.entries(modules).map(([path, module]) => [path.replace('../specimens/', '').replace('.tsx', ''), module.default]),
);

function Grid({ groups }: { groups: Group[] }) {
  return (
    <div className="catalogue">
      {groups.map((group) => (
        <section className="catalogue-group" key={group.label} aria-label={group.label}>
          <header className="catalogue-head">
            <h3>{group.label}</h3>
            {group.note && <p>{group.note}</p>}
          </header>
          <ul className="catalogue-grid">
            {group.items.map((item) => (
              <li className="catalogue-cell" key={item.label}>
                <p className="catalogue-label">{item.label}</p>
                <div className="catalogue-stage">{item.node}</div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

const THEMES = [['both', '并排'], ['light', '浅色'], ['dark', '深色']] as const;

/**
 * The complete visual inventory of one component, kept below its examples.
 *
 * Two columns by default: the same cells in light and dark, side by side, because
 * a palette problem is a comparison, not a page you remember from yesterday. The
 * grid is generated from a specimen module and audited against the stylesheet by
 * tests/specimens.ts, so it cannot quietly fall behind the CSS.
 */
export default function Specimen({ id }: { id: string }) {
  const { preview } = useSkin();
  const manifest = specimenManifest(id);
  const catalogue = catalogues.get(id);
  const [theme, setTheme] = useState<(typeof THEMES)[number][0]>('both');
  if (!manifest || !catalogue) return null;
  const counts = Object.entries(manifest.covers).map(([key, values]) => values.length + ' ' + key);

  return (
    <section className="specimen" id={'specimen-' + id} aria-labelledby={'specimen-' + id + '-title'}>
      <header className="specimen-head">
        <div>
          <h2 id={'specimen-' + id + '-title'}>全部变体</h2>
          <p>每个变体、尺寸和状态各占一格，深浅色用同一份标记。{counts.length > 0 && '覆盖 ' + counts.join(' · ') + '。'}</p>
        </div>
        <div className="specimen-themes" role="group" aria-label="配色">
          {THEMES.map(([value, label]) => (
            <button key={value} type="button" aria-pressed={theme === value} onClick={() => setTheme(value)}>
              {label}
            </button>
          ))}
        </div>
      </header>
      <div className="specimen-columns" data-theme-mode={theme}>
        {theme !== 'dark' && (
          <div className="specimen-column" style={preview} data-ui-theme="light">
            <p className="specimen-column-label">浅色</p>
            <Grid groups={catalogue.groups} />
          </div>
        )}
        {theme !== 'light' && (
          <div className="specimen-column" style={preview} data-ui-theme="dark">
            <p className="specimen-column-label">深色</p>
            <Grid groups={catalogue.groups} />
          </div>
        )}
      </div>
    </section>
  );
}
