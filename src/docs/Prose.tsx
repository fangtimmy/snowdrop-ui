import { useEffect, useRef, useState } from 'react';
import { markdownToHtml } from './markdown';
import './prose.css';

/**
 * A documentation page written as Markdown.
 *
 * The file is imported with `?raw` and rendered in the browser through
 * `@pierre/words`, so the same `.md` reads correctly on GitHub and here — one
 * copy of the prose, no build step that has to be remembered.
 *
 * Headings get ids after render so a section can be linked as `/theming#皮肤`.
 */
export function Prose({ source, intro }: { source: string; intro?: React.ReactNode }) {
  const [html, setHtml] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let live = true;
    markdownToHtml(source)
      .then((result) => live && setHtml(result))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [source]);

  useEffect(() => {
    if (!html || !host.current) return;
    // A reference table can be wider than the column. Wrapping it in a scroller
    // keeps the page from scrolling sideways; the wrapper is focusable only when
    // it actually overflows, so a keyboard user can reach the hidden columns
    // without the reading order gaining a stop on every table.
    for (const table of host.current.querySelectorAll('table')) {
      if (table.parentElement?.classList.contains('table-scroll')) continue;
      const wrapper = document.createElement('div');
      wrapper.className = 'table-scroll';
      table.replaceWith(wrapper);
      wrapper.append(table);
      requestAnimationFrame(() => {
        if (wrapper.scrollWidth <= wrapper.clientWidth + 1) return;
        wrapper.tabIndex = 0;
        wrapper.setAttribute('role', 'region');
        wrapper.setAttribute('aria-label', '表格，可横向滚动');
      });
    }

    for (const heading of host.current.querySelectorAll('h2, h3')) {
      const text = heading.textContent ?? '';
      heading.id =
        text
          .trim()
          .toLowerCase()
          .replace(/[^\p{Letter}\p{Number}]+/gu, '-')
          .replace(/^-+|-+$/g, '') || `section-${Math.random().toString(36).slice(2, 7)}`;
    }
  }, [html]);

  if (failed) {
    // The prose is the page; if the renderer cannot load, show the source rather
    // than an empty column.
    return <pre className="prose-fallback">{source}</pre>;
  }

  return (
    <article className="prose" ref={host}>
      {intro}
      {html ? (
        // The markup is the renderer's own output for a file in this repository,
        // sanitised in markdown.ts before it reaches the DOM.
        <div dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <p className="docs-loading">载入中…</p>
      )}
    </article>
  );
}
