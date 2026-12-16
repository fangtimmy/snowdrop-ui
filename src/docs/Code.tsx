import { useEffect, useRef, useState } from 'react';
import { Copy as CopyIcon, Check as CheckIcon } from 'lucide-react';
import { Button } from '@ui-sdk/react/button';
import './code.css';

type Lang = 'tsx' | 'css';

export function Code({ code, lang = 'tsx', plain = false }: { code: string; lang?: Lang; plain?: boolean }) {
  const [html, setHtml] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('');
  const [scrollable, setScrollable] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const body = useRef<HTMLDivElement>(null);

  // A horizontally scrolling region has to be reachable from the keyboard —
  // otherwise a long line is visible but the end of it cannot be scrolled to
  // without a pointer. Either axis counts: a block file taller than its frame
  // scrolls too, and axe reports that as the same violation. Only a block that
  // actually overflows becomes a stop, so the page does not fill up with empty
  // tab stops.
  useEffect(() => {
    const element = body.current;
    if (!element) return;
    const measure = () => setScrollable(
      element.scrollWidth > element.clientWidth + 1 || element.scrollHeight > element.clientHeight + 1,
    );
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [html, code]);

  useEffect(() => {
    if (plain) return;
    let live = true;
    import('./highlight')
      .then(({ highlight }) => highlight(code, lang))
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
    try {
      await navigator.clipboard.writeText(code);
      setFeedback('已复制');
    } catch {
      // Clipboard access can be denied in embedded docs or on plain HTTP.
      const source = body.current?.querySelector('code');
      if (!source) return;
      window.getSelection()?.selectAllChildren(source);
      setFeedback('已选中代码，请手动复制');
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setFeedback(''), 2000);
  }

  return (
    <div className="code" data-plain={plain ? 'true' : undefined}>
      <div
        className="code-body"
        ref={body}
        tabIndex={scrollable ? 0 : undefined}
        role={scrollable ? 'group' : undefined}
        aria-label={scrollable ? '代码，可滚动' : undefined}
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
        aria-label={feedback || '复制代码'}
        title={feedback || '复制代码'}
        onClick={copy}
      >
        {feedback === '已复制' ? <CheckIcon size={14} aria-hidden="true" /> : <CopyIcon size={14} aria-hidden="true" />}
      </Button>
      <span role="status" className="visually-hidden">{feedback}</span>
    </div>
  );
}
