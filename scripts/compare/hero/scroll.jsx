import { createRoot } from 'react-dom/client';
import { ScrollShadow } from '@heroui/react';
import { useEffect } from 'react';

// Mirror of `scripts/compare/scroll.jsx`: the same twelve releases in the same
// 240-tall frame, one list at the top and one already scrolled 96 down. The frame
// is a plain div on both sides so the mask is not compared against a border it
// also has to fade.
const releases = [
  { version: 'v1.12.0', date: '10 月 28 日', size: '4.3 MB' },
  { version: 'v1.11.2', date: '10 月 14 日', size: '4.2 MB' },
  { version: 'v1.11.1', date: '10 月 2 日', size: '4.2 MB' },
  { version: 'v1.11.0', date: '9 月 23 日', size: '4.2 MB' },
  { version: 'v1.10.3', date: '9 月 9 日', size: '4.1 MB' },
  { version: 'v1.10.2', date: '8 月 27 日', size: '4.1 MB' },
  { version: 'v1.10.1', date: '8 月 18 日', size: '4.1 MB' },
  { version: 'v1.10.0', date: '8 月 5 日', size: '4.0 MB' },
  { version: 'v1.9.4', date: '7 月 21 日', size: '3.9 MB' },
  { version: 'v1.9.3', date: '7 月 8 日', size: '3.9 MB' },
  { version: 'v1.9.2', date: '6 月 24 日', size: '3.9 MB' },
  { version: 'v1.9.1', date: '6 月 10 日', size: '3.8 MB' },
];

const frame = { inlineSize: '100%', border: '1px solid var(--border)', borderRadius: 16, background: 'var(--surface)', overflow: 'hidden' };
const row = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', fontSize: 14, lineHeight: 1.4 };
const caption = { color: 'var(--muted)', fontSize: 12, fontVariantNumeric: 'tabular-nums' };

function Rows() {
  return releases.map((release) => (
    <div key={release.version} style={row} data-row>
      <span>{release.version}</span>
      <span style={caption}>{release.date} · {release.size}</span>
    </div>
  ));
}

function Frame({ id, scrolled }) {
  useEffect(() => {
    if (!scrolled) return;
    const scroller = document.querySelector('#' + id + ' [data-slot=scroll-shadow]');
    if (scroller) scroller.scrollTop = 96;
  }, [id, scrolled]);
  return (
    <div id={id} style={frame}>
      <ScrollShadow role="region" aria-label={id === 'list' ? '发布记录' : '归档记录'} size={40} style={{ height: 240 }}>
        <Rows />
      </ScrollShadow>
    </div>
  );
}

createRoot(document.querySelector('main')).render(
  <div style={{ display: 'grid', gap: 24 }}>
    <Frame id="list" />
    <Frame id="deep" scrolled />
  </div>,
);
