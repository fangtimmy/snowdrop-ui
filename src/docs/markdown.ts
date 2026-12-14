/**
 * Markdown rendering for the prose pages, through `@pierre/words`.
 *
 * The renderer is WebAssembly and is imported with a dynamic `import()` from the
 * render effect, so a page that never shows prose (the gallery, the builder) does
 * not download it. The promise is cached, so later pages reuse the module.
 */

type Renderer = (text: string) => string;

const utf8 = new TextDecoder();

let renderer: Promise<Renderer> | null = null;

/**
 * Words keeps raw HTML by default, and `skipHtml` only drops the tags the file
 * wrote — a Markdown link still becomes an anchor, an image a remote `<img>`.
 * Both are decided by the target, not by us, so the generated markup is parsed
 * into an inert `<template>` (no script runs, no image is fetched), links are
 * limited to schemes a browser can safely open, and images degrade to their alt
 * text.
 */
function sanitize(html: string): string {
  const template = document.createElement('template');
  template.innerHTML = html;

  for (const anchor of template.content.querySelectorAll('a[href]')) {
    const href = (anchor.getAttribute('href') ?? '').trim();
    if (!/^(https?:|mailto:|tel:|\/|#)/i.test(href)) {
      anchor.removeAttribute('href');
      continue;
    }
    if (/^https?:/i.test(href)) {
      anchor.setAttribute('target', '_blank');
      anchor.setAttribute('rel', 'noopener noreferrer');
    }
  }

  for (const image of template.content.querySelectorAll('img')) {
    const alt = (image.getAttribute('alt') ?? '').trim();
    const label = document.createElement('span');
    label.className = 'prose-image-note';
    // The alt text is file content too; textContent never becomes markup.
    label.textContent = alt ? `[图片：${alt}]` : '[图片]';
    image.replaceWith(label);
  }

  return template.innerHTML;
}

function load(): Promise<Renderer> {
  renderer ??= import('@pierre/words')
    .then(({ renderToHtml }) => (text: string) => {
      // `skipHtml` drops the raw HTML blocks and inlines written by the file.
      // Decode before returning: the bytes share WebAssembly memory that the next
      // render overwrites.
      return sanitize(utf8.decode(renderToHtml(text, { skipHtml: true })));
    })
    .catch((error: unknown) => {
      // Forget the failure: a chunk that timed out is worth one more try rather
      // than a page that never renders prose again.
      renderer = null;
      throw error;
    });
  return renderer;
}

export function markdownToHtml(text: string): Promise<string> {
  return load().then((render) => render(text));
}

/** Heading ids, so a section of a prose page can be linked as `/theming#皮肤`. */
export function slug(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{Letter}\p{Number}]+/gu, '-')
    .replace(/^-+|-+$/g, '');
}
