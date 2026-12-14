import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control';
import { useDemoState, Demo, Snippet, views } from './parts';


/** The `segmented` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'segmented',
  group: '动作',
  order: 4,
  title: '分段控制',
  note: '同一组互斥选项；滑块位置由 SDK 测量，按下时和按钮一样有回弹。',
};

export default function Demo_segmented() {
  const demo = useDemoState();
  const { saved, setSaved, dense, setDense, toolbarFilter, setToolbarFilter, view, setView, due, setDue, showDone, setShowDone, density, setDensity, owner, setOwner, page, setPage, action, setAction, saveNote, setSaveNote, toaster, indeterminate, notify } = demo;
  void saved; void setSaved; void dense; void setDense; void toolbarFilter; void setToolbarFilter;
  void view; void setView; void due; void setDue; void showDone; void setShowDone;
  void density; void setDensity; void owner; void setOwner; void page; void setPage;
  void action; void setAction; void saveNote; void setSaveNote; void toaster;
  void indeterminate; void notify;
  return (
    <>
          <Demo label="视图切换">
            <div className="row">
              <SegmentedControl value={view} onValueChange={(next) => next && setView(next)} aria-label="时间范围">
                <SegmentedControlIndicator />
                {views.map(([value, label]) => (
                  <SegmentedControlItem key={value} value={value}>{label}</SegmentedControlItem>
                ))}
              </SegmentedControl>
              <span className="hint">当前：{views.find(([value]) => value === view)?.[1]}</span>
            </div>
          </Demo>
          <Demo label="含禁用项">
            <SegmentedControl defaultValue="list" aria-label="布局">
              <SegmentedControlIndicator />
              <SegmentedControlItem value="list">列表</SegmentedControlItem>
              <SegmentedControlItem value="board">看板</SegmentedControlItem>
              <SegmentedControlItem value="timeline" disabled>时间线</SegmentedControlItem>
            </SegmentedControl>
          </Demo>
          <Snippet code={'<SegmentedControl value={view} onValueChange={setView} aria-label="时间范围">\n  <SegmentedControlIndicator />\n  <SegmentedControlItem value="day">日</SegmentedControlItem>\n  <SegmentedControlItem value="week">周</SegmentedControlItem>\n  <SegmentedControlItem value="month">月</SegmentedControlItem>\n</SegmentedControl>'} />
        
    </>
  );
}
