import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from '@ui-sdk/react/progress';
import { useDemoState, Demo, Snippet } from './parts';


/** The `progress` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'progress',
  group: '反馈与数据',
  order: 23,
  title: '进度',
  note: '轨道 6px 高，数值用等宽数字；完成时自动换成成功色。',
};

export default function Demo_progress() {
  const demo = useDemoState();
  const { saved, setSaved, dense, setDense, toolbarFilter, setToolbarFilter, view, setView, due, setDue, showDone, setShowDone, density, setDensity, owner, setOwner, page, setPage, action, setAction, saveNote, setSaveNote, toaster, indeterminate, notify } = demo;
  void saved; void setSaved; void dense; void setDense; void toolbarFilter; void setToolbarFilter;
  void view; void setView; void due; void setDue; void showDone; void setShowDone;
  void density; void setDensity; void owner; void setOwner; void page; void setPage;
  void action; void setAction; void saveNote; void setSaveNote; void toaster;
  void indeterminate; void notify;
  return (
    <>
          <Demo label="进行中">
            <div className="progress-demo">
              <Progress value={64} max={100}>
                <div className="progress-head">
                  <ProgressLabel>上传设计资源</ProgressLabel>
                  <ProgressValue />
                </div>
                <ProgressTrack><ProgressIndicator /></ProgressTrack>
              </Progress>
            </div>
          </Demo>
          <Demo label="已完成">
            <div className="progress-demo">
              <Progress value={100} max={100}>
                <div className="progress-head">
                  <ProgressLabel>同步成员</ProgressLabel>
                  <ProgressValue />
                </div>
                <ProgressTrack><ProgressIndicator /></ProgressTrack>
              </Progress>
            </div>
          </Demo>
          <Snippet code={'<Progress value={64} max={100}>\n  <ProgressLabel>上传设计资源</ProgressLabel>\n  <ProgressValue />\n  <ProgressTrack><ProgressIndicator /></ProgressTrack>\n</Progress>'} />
        
    </>
  );
}
