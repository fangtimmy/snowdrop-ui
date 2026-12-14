import { useEffect, useRef, useState } from 'react';
import { Copy as CopyIcon, Check as CheckIcon } from 'lucide-react';
import { Button } from '@ui-sdk/react/button';
import './code.css';

type Lang = 'tsx' | 'css' | 'html' | 'bash' | 'json';

/**
 * Syntax highlighting for every code block on the site.
 *
 * `@pierre/highlights` ships a WebAssembly lexer, imported with a dynamic
 * `import()` on mount: the first block pays for the module, the rest reuse the
 * compiled highlighter. Colours follow the document's colour scheme through
 * `light-dark()`, so switching theme does not need a second pass.
 *
 * The two *high contrast* themes are used, not `pierreLight`/`pierreDark`: the
 * default pair paints strings with `created`/`modified` (`#18a46c`, `#009fff`),
 * which is 3.2:1 and 2.8:1 on the code surface — code is 13px text, so it needs
 * 4.5:1 like any other. These two keep every token above 8:1.
 */
let highlighter: Promise<(text: string, language: string) => string> | null = null;

function highlight(text: string, language: string) {
  const utf8 = new TextDecoder();
  highlighter ??= import('@pierre/highlights').then(
    ({ codeToHtml, githubLightHighContrast, githubDarkHighContrast }) =>
      (code: string, lang: string) =>
        // The bytes share WebAssembly memory that the next call overwrites, so
        // they are decoded here, before any other render can start.
        utf8.decode(
          codeToHtml(code, {
            lang: lang as never,
            themes: { light: githubLightHighContrast, dark: githubDarkHighContrast },
            defaultColor: 'light-dark()',
          }),
        ),
  );
  return highlighter.then((render) => render(text, language));
}

export function Code({ code, lang = 'tsx', plain = false }: { code: string; lang?: Lang; plain?: boolean }) {
  const [html, setHtml] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [scrollable, setScrollable] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const body = useRef<HTMLDivElement>(null);

  // A horizontally scrolling region has to be reachable from the keyboard —
  // otherwise a long line is visible but the end of it cannot be scrolled to
  // without a pointer. Only a block that actually overflows becomes a stop, so
  // the page does not fill up with empty tab stops.
  useEffect(() => {
    const element = body.current;
    if (!element) return;
    const measure = () => setScrollable(element.scrollWidth > element.clientWidth + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [html, code]);

  useEffect(() => {
    if (plain) return;
    let live = true;
    highlight(code, lang)
      .then((result) => live && setHtml(result))
      // An unknown language or a chunk that failed to load keeps the plain
      // block: the code is the content, the colours are the decoration.
      .catch(() => live && setHtml(null));
    return () => {
      live = false;
    };
  }, [code, lang, plain]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="code" data-plain={plain ? 'true' : undefined}>
      <div
        className="code-body"
        ref={body}
        tabIndex={scrollable ? 0 : undefined}
        role={scrollable ? 'group' : undefined}
        aria-label={scrollable ? '代码，可横向滚动' : undefined}
      >
        {html ? (
          // The markup is the highlighter's own output for a string we passed in;
          // it contains no user HTML.
          <div className="code-highlighted" dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <pre>
            <code>{code}</code>
          </pre>
        )}
      </div>
      <Button
        className="code-copy"
        data-variant="ghost"
        data-size="icon-sm"
        aria-label={copied ? '已复制' : '复制代码'}
        title={copied ? '已复制' : '复制代码'}
        onClick={copy}
      >
        {copied ? <CheckIcon size={14} aria-hidden="true" /> : <CopyIcon size={14} aria-hidden="true" />}
      </Button>
    </div>
  );
}
