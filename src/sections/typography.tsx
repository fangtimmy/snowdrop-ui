import { useDemoState, typeScale } from './parts';


/** The `typography` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'typography',
  group: '基础',
  order: 1,
  title: '排版',
  note: '界面文字保持在 11–14px；更大的字号留给页面标题，不用于控件。',
};

export default function Demo_typography() {
  const demo = useDemoState();
  const { saved, setSaved, dense, setDense, toolbarFilter, setToolbarFilter, view, setView, due, setDue, showDone, setShowDone, density, setDensity, owner, setOwner, page, setPage, action, setAction, saveNote, setSaveNote, toaster, indeterminate, notify } = demo;
  void saved; void setSaved; void dense; void setDense; void toolbarFilter; void setToolbarFilter;
  void view; void setView; void due; void setDue; void showDone; void setShowDone;
  void density; void setDensity; void owner; void setOwner; void page; void setPage;
  void action; void setAction; void saveNote; void setSaveNote; void toaster;
  void indeterminate; void notify;
  return (
    <>
          <div className="type-samples">
            {typeScale.map(([name, token, sample]) => (
              <div className="type-row" key={token}>
                <span className="type-name">{name}</span>
                <span style={{ fontSize: `var(${token})` }}>{sample}</span>
                <code>{token}</code>
              </div>
            ))}
          </div>
        
    </>
  );
}
