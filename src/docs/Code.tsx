import { useEffect, useRef, useState } from 'react';
import { Copy as CopyIcon, Check as CheckIcon } from 'lucide-react';
import { Button } from '@ui-sdk/react/button';
import './code.css';

type Lang = 'tsx' | 'css';

export function Code({ code, lang = 'tsx', plain = false }: { code: string; lang?: Lang; plain?: boolean }) {
  const [html, setHtml] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('');
  const timer = useRef<number | undefined>(undefined);
  const body = useRef<HTMLDivElement>(null);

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
      {/* A block of code is a scroll region by construction: the long line is
          the common case, and "does it overflow yet" cannot be answered before
          layout, so the block is a tab stop always rather than a frame after it
          is painted. A reader who cannot use a pointer can reach the end of a
          line; nobody else notices one more stop. */}
      <div
        className="code-body"
        ref={body}
        tabIndex={0}
        role="group"
        aria-label="代码"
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
