import type { ComponentType } from 'react';
import { Link } from 'react-router-dom';
import { Section } from '../sections/parts';
import { sectionSiblings, type SectionEntry } from '../sections';
import { usePreviewSearch } from '../docs/theme';
import { PropsTables, type Spec } from './PropsTables';
import './component-page.css';

/**
 * One component: its demo, on its own address.
 *
 * The demo is the same module the gallery renders — there is no second copy to
 * drift — and the frame around it adds only what a single page needs: the group
 * it belongs to, and where to go next.
 */
export default function ComponentPage({ section, Demo, specs }: {
  section: SectionEntry;
  Demo: ComponentType;
  specs: Spec | null;
}) {
  const search = usePreviewSearch();
  const { previous, next } = sectionSiblings(section.id);

  return (
    <main className="page component-page">
      <p className="component-group">{section.group}</p>
      <Section id={section.id} title={section.title} note={section.note}>
        <Demo />
      </Section>

      <PropsTables specs={specs} />

      <p className="component-source">
        <a href={`https://github.com/fangtimmy/snowdrop-ui/blob/main/${section.file}`}>
          示例源码 <code>{section.file}</code>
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
