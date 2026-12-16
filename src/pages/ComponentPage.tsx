import { Link } from 'react-router-dom';
import { Section } from '../sections/parts';
import { sectionSiblings, type SectionEntry } from '../sections';
import Examples from '../docs/examples';
import BlockSource from '../docs/BlockSource';
import { usePreviewSearch } from '../docs/theme';
import { PropsTables, type Spec } from './PropsTables';
import Specimen from './Specimen';
import './component-page.css';

/**
 * One component: its examples, on its own address.
 *
 * The figures come from the same example files the long gallery renders, so
 * there is no second copy to drift, and each one can show the file that made it.
 * The frame adds only what a single page needs: the family it belongs to, the
 * prop tables of the parts it uses, and where to go next.
 */
export default function ComponentPage({ section, specs }: {
  section: SectionEntry;
  specs: Spec | null;
}) {
  const search = usePreviewSearch();
  const { previous, next } = sectionSiblings(section.id);

  return (
    <main className="page component-page">
      <p className="component-group">{section.group}</p>
      <Section id={section.id} title={section.title} note={section.note}>
        <Examples id={section.id} code={!section.block} />
        {/* The inventory is a reference, not the first thing a reader needs:
            the examples are what a page is for. Kept one click away, after them. */}
        <details className="specimen-drawer">
          <summary>全部变体与尺寸</summary>
          <Specimen id={section.id} />
        </details>
      </Section>

      {section.block && <BlockSource id={section.block} />}

      <PropsTables specs={specs} />

      <p className="component-source">
        <a href={`https://github.com/fangtimmy/snowdrop-ui/tree/main/${section.dir}`}>
          示例源码 <code>{section.dir}/</code>
        </a>
      </p>

      <nav className="component-siblings" aria-label="相邻组件">
        {previous ? (
          <Link className="docs-foot-link" to={{ pathname: `/components/${previous.id}`, search }}>
            <span className="docs-foot-label">上一个</span>
            <span className="docs-foot-title">{previous.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link className="docs-foot-link" data-dir="next" to={{ pathname: `/components/${next.id}`, search }}>
            <span className="docs-foot-label">下一个</span>
            <span className="docs-foot-title">{next.title}</span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </main>
  );
}
