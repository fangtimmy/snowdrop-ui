import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Code } from './Code';
import { prepareProse, type Heading } from './markdown';
import { usePreviewSearch } from './theme';
import { useTableScroll } from './useTableScroll';
import './prose.css';

function TableOfContents({ headings }: { headings: Heading[] }) {
  const { search, pathname } = useLocation();
  const [active, setActive] = useState('');
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const scroller = nav.current?.closest('.docs-scroll');
    if (!scroller) return;
    const nodes = headings.map(({ id }) => document.getElementById(id)!).reverse();
    const update = () => {
      const top = scroller.getBoundingClientRect().top + 24;
      const atEnd = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1;
      const current = atEnd ? nodes[0] : nodes.find((node) => node.getBoundingClientRect().top <= top);
      setActive((current ?? nodes.at(-1))!.id);
    };
    const observer = new ResizeObserver(update);
    observer.observe(scroller);
    observer.observe(nav.current!.parentElement!);
    scroller.addEventListener('scroll', update);
    return () => {
      observer.disconnect();
      scroller.removeEventListener('scroll', update);
    };
  }, [headings]);

  return (
    <nav className="docs-toc" aria-label="本页目录" ref={nav}>
      <p className="docs-toc-label">本页</p>
      {headings.map(({ id, text }) => (
        <Link key={id} className="docs-toc-link" to={{ pathname, search, hash: `#${id}` }}
          aria-current={active === id ? 'true' : undefined}>
          {text}
        </Link>
      ))}
    </nav>
  );
}

export function Prose({ html }: { html: string }) {
  const host = useRef<HTMLElement>(null);
  const navigate = useNavigate();
  const search = usePreviewSearch();
  const { blocks, headings } = useMemo(() => prepareProse(html, search), [html, search]);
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
        ? <Code key={index} plain code={block.code} />
        : <div key={index} dangerouslySetInnerHTML={{ __html: block.html }} />)}
      {headings.length >= 3 && <TableOfContents headings={headings} />}
    </article>
  );
}
