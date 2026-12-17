import { useEffect, useRef, useState } from 'react';
import { Copy as CopyIcon, Check as CheckIcon } from 'kubai-icons-react/line';
import { Button } from '@ui-sdk/react/button';
import './code.css';

export function Code({ code, lang = 'tsx' }: { code: string; lang?: string }) {
  const [highlighted, setHighlighted] = useState<{ code: string; lang: string; html: string } | null>(null);
  const html = highlighted?.code === code && highlighted.lang === lang ? highlighted.html : null;
  const [result, setResult] = useState<{ source: string; message: string } | null>(null);
  const feedback = result?.source === code ? result.message : '';
  const timer = useRef<number | undefined>(undefined);
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (lang === 'text') return;
    let live = true;
    import('./highlight')
      .then(({ highlight }) => highlight(code, lang))
      .then((result) => live && setHighlighted({ code, lang, html: result }))
      // An unknown language or a chunk that failed to load keeps the plain
      // block: the code is the content, the colours are the decoration.
      .catch(() => live && setHighlighted(null));
    return () => {
      live = false;
    };
  }, [code, lang]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setResult({ source: code, message: '已复制' });
    } catch {
      // Clipboard access can be denied in embedded docs or on plain HTTP.
      const source = body.current?.querySelector('code');
      if (!source) return;
      window.getSelection()?.selectAllChildren(source);
      setResult({ source: code, message: '已选中代码，请手动复制' });
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setResult(null), 2000);
  }

  return (
    <div className="code demo-frame">
      <div className="code-actions">
        <span className="code-language">{lang === 'sh' ? 'Shell' : lang.toUpperCase()}</span>
        <Button
          className="code-copy"
          data-variant="ghost"
          data-size="icon-sm"
          aria-label={feedback || '复制代码'}
          title={feedback || '复制代码'}
          onClick={copy}
        >
          {feedback === '已复制' ? <CheckIcon trigger="auto" /> : <CopyIcon trigger="auto" />}
        </Button>
        <span role="status" className="visually-hidden">{feedback}</span>
      </div>
      <div className="code-body demo-canvas" ref={body} tabIndex={0} role="group" aria-label="代码">
        {html ? (
          <div className="code-highlighted" dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <pre><code>{code}</code></pre>
        )}
      </div>
    </div>
  );
}
