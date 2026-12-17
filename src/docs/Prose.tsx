import { useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Code } from './Code';
import { usePageHeadings } from './PageContents';
import { prepareProse } from './markdown';
import { usePreviewSearch } from './theme';
import { useTableScroll } from './useTableScroll';
import './prose.css';

export function Prose({ html }: { html: string }) {
  const host = useRef<HTMLElement>(null);
  const navigate = useNavigate();
  const search = usePreviewSearch();
  const { blocks, headings } = useMemo(() => prepareProse(html, search), [html, search]);
  usePageHeadings(headings);
  useTableScroll(host, blocks);

  return (
    <article className="prose" ref={host} onClick={(event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[data-route]');
      if (!link) return;
      event.preventDefault();
      navigate({ pathname: link.dataset.route, search: link.search, hash: link.hash });
    }}>
      {blocks.map((block, index) => 'code' in block
        ? <Code key={index} lang={block.lang} code={block.code} />
        : <div key={index} dangerouslySetInnerHTML={{ __html: block.html }} />)}
    </article>
  );
}
