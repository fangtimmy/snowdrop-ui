import { parsePath } from 'react-router-dom';
import { PAGES } from './nav';
import type { Heading } from './PageContents';

type Block = { html: string } | { code: string; lang: string };

const site = 'https://fangtimmy.github.io/snowdrop-ui/';

/** Raw HTML was skipped at build time. Filter links and images in an inert
 * template before inserting anything into the live document. */
export function prepareProse(html: string, search: string) {
  const template = document.createElement('template');
  template.innerHTML = html;
  const root = template.content;
  for (const anchor of root.querySelectorAll<HTMLAnchorElement>('a[href]')) {
    const href = (anchor.getAttribute('href') ?? '').trim();
    const { pathname, hash = '', search: query } = parsePath(href);
    const route = pathname?.startsWith(site)
      ? '/' + pathname.slice(site.length).replace(/\/$/, '')
      : PAGES.find((page) => 'source' in page && page.source === pathname)?.path;
    if (route) {
      anchor.dataset.route = route;
      anchor.href = import.meta.env.BASE_URL + route.slice(1) + (query ?? search) + hash;
    } else if (/^https?:/i.test(href)) {
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
    } else if (!/^(mailto:|tel:|#)/i.test(href)) {
      anchor.removeAttribute('href');
    }
  }
  for (const image of root.querySelectorAll('img')) {
    const label = document.createElement('span');
    label.className = 'prose-image-note';
    label.textContent = image.alt.trim() ? `[图片：${image.alt.trim()}]` : '[图片]';
    image.replaceWith(label);
  }

  const headings: Heading[] = [];
  const ids = new Set<string>();
  for (const heading of root.querySelectorAll('h2, h3')) {
    const text = heading.textContent?.trim() ?? '';
    const slug = text.toLowerCase().replace(/[^\p{Letter}\p{Number}]+/gu, '-').replace(/^-+|-+$/g, '') || 'section';
    let id = slug;
    for (let n = 2; ids.has(id); n++) id = `${slug}-${n}`;
    ids.add(id);
    heading.id = id;
    if (heading.tagName === 'H2') headings.push({ id, text });
  }
  for (const cell of root.querySelectorAll('tbody td:first-child > code:only-child')) {
    const name = cell.textContent?.trim();
    if (!name?.startsWith('--') || ids.has(name)) continue;
    ids.add(name);
    cell.parentElement!.parentElement!.id = name;
  }
  for (const table of root.querySelectorAll('table')) {
    const wrapper = document.createElement('div');
    wrapper.className = 'table-scroll';
    table.replaceWith(wrapper);
    wrapper.append(table);
  }

  // Let Markdown examples use the same copy control as live demos.
  const blocks: Block[] = [];
  for (const node of root.children) {
    if (node.tagName === 'PRE') {
      const lang = node.querySelector('code')?.className.match(/\blanguage-([\w-]+)/)?.[1] ?? 'text';
      blocks.push({ code: (node.textContent ?? '').replace(/\n$/, ''), lang });
    } else {
      blocks.push({ html: node.outerHTML });
    }
  }
  return { blocks, headings };
}
