import { useDemoState, swatches } from './parts';


/** The `foundations` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'foundations',
  group: '基础',
  order: 0,
  title: '颜色与尺度',
  note: '中性灰承担结构，强调色只指向当前动作。浅深主题使用同一组语义名称。',
};

export default function Demo_foundations() {
  const demo = useDemoState();
  const { saved, setSaved, dense, setDense, toolbarFilter, setToolbarFilter, view, setView, due, setDue, showDone, setShowDone, density, setDensity, owner, setOwner, page, setPage, action, setAction, saveNote, setSaveNote, toaster, indeterminate, notify } = demo;
  void saved; void setSaved; void dense; void setDense; void toolbarFilter; void setToolbarFilter;
  void view; void setView; void due; void setDue; void showDone; void setShowDone;
  void density; void setDensity; void owner; void setOwner; void page; void setPage;
  void action; void setAction; void saveNote; void setSaveNote; void toaster;
  void indeterminate; void notify;
  return (
    <>
          <div className="swatch-grid">
            {swatches.map(([label, token]) => (
              <div className="swatch" key={token}>
                <span className="swatch-color" style={{ background: `var(${token})` }} aria-hidden="true" />
                <span className="swatch-label">{label}</span>
                <code>{token}</code>
              </div>
            ))}
          </div>
          <div className="scale-row">
            <div><span>控件</span><b>32px</b><code>--control-md</code></div>
            <div><span>小控件</span><b>28px</b><code>--control-sm</code></div>
            <div><span>圆角</span><b>6px</b><code>--radius-control</code></div>
            <div><span>正文</span><b>14px</b><code>--text-md</code></div>
            <div><span>间距</span><b>4px 基数</b><code>--space-1</code></div>
          </div>
        
    </>
  );
}
