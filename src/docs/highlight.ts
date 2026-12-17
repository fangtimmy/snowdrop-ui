import { createHighlighter } from '@pierre/highlights/core';
import css from '@pierre/highlights/langs/css';
import html from '@pierre/highlights/langs/html';
import shell from '@pierre/highlights/langs/shellscript';
import tsx from '@pierre/highlights/langs/tsx';
import dark from '@pierre/highlights/themes/github-dark-high-contrast';
import light from '@pierre/highlights/themes/github-light-high-contrast';

// These two themes keep every token above 4.5:1 on the code surface.
const highlighter = createHighlighter({ langs: [tsx, css, html, shell], themes: [light, dark] });
const utf8 = new TextDecoder();

export async function highlight(code: string, lang: string) {
  const renderer = await highlighter;
  // Decode before another render can reuse the same WebAssembly memory.
  return utf8.decode(renderer.codeToHtml(code, {
    lang, themes: { light, dark }, defaultColor: 'light-dark()',
  }));
}
