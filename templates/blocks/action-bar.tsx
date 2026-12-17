import { useState } from 'react';
import { Button } from '@ui-sdk/react/button';
import { Archive, X } from 'kubai-icons-react/line';

export type BulkTask = {
  id: string;
  title: string;
  project: '设计系统' | '发布面板' | '计费后台';
  owner: string;
  due: string;
};

export const tasks: BulkTask[] = [
  { id: 'b1', title: '组件卡片墙换成 3:2 截图', project: '设计系统', owner: '林知', due: '11月18日' },
  { id: 'b2', title: '空状态补上新建入口', project: '发布面板', owner: '陈默', due: '11月14日' },
  {
    id: 'b3',
    title: '灰度比例按项目分别设置，默认值不再共用，进度面板要提前说明下一步',
    project: '发布面板',
    owner: '陈默',
    due: '11月20日',
  },
  { id: 'b4', title: '发票列表按状态筛选', project: '计费后台', owner: '周野', due: '11月21日' },
  { id: 'b5', title: '成员邀请链接过期提示', project: '计费后台', owner: '吴桐', due: '11月11日' },
  { id: 'b6', title: '日期输入支持直接粘贴', project: '设计系统', owner: '周野', due: '11月22日' },
];

/** The checkbox is the row's control, so the whole row is its label: no second
    target to aim at, and the title is the accessible name. */
function Row({ task, checked, onToggle }: {
  task: BulkTask;
  checked: boolean;
  onToggle: (id: string, checked: boolean) => void;
}) {
  return (
    <li className="action-bar-row">
      <label className="action-bar-check">
        <input
          className="checkbox"
          type="checkbox"
          checked={checked}
          onChange={(event) => onToggle(task.id, event.target.checked)}
        />
        <span className="action-bar-title">{task.title}</span>
      </label>
      <span className="action-bar-project">{task.project} · {task.owner}</span>
      <span className="action-bar-due">{task.due}</span>
    </li>
  );
}

export default function ActionBar({ initialSelected = [], blockSize = 320 }: {
  initialSelected?: string[];
  blockSize?: number;
}) {
  const [selected, setSelected] = useState<string[]>(initialSelected);

  const [archived, archive] = useState<string[]>([]);
  function exportSelection() {
    const selectedTasks = tasks.filter(task => selected.includes(task.id));
    const link = document.createElement('a');
    link.download = '项目任务.json';
    link.href = URL.createObjectURL(new Blob([JSON.stringify(selectedTasks, null, 2)], { type: 'application/json' }));
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  function toggle(id: string, checked: boolean) {
    setSelected((current) => (checked ? [...current, id] : current.filter((item) => item !== id)));
  }

  return (
    <div className="action-bar" style={{ blockSize }}>
      <div className="action-bar-scroll">
        {!!archived.length && <div className="spread" role="status">已归档 {archived.length} 项
          <Button data-size="sm" onClick={() => archive([])}>全部恢复</Button></div>}
        <ul className="action-bar-list">
          {tasks.filter(task => !archived.includes(task.id)).map((task) => (
            <Row key={task.id} task={task} checked={selected.includes(task.id)} onToggle={toggle} />
          ))}
        </ul>
      </div>

      {selected.length > 0 && (
        <div className="action-bar-dock" role="region" aria-label="批量操作">
          <p className="action-bar-count" aria-live="polite">已选 {selected.length} 项</p>
          <div className="action-bar-actions">
            <Button data-size="sm" data-variant="ghost" onClick={exportSelection}>导出</Button>
            <Button data-size="sm" data-variant="primary" onClick={() => { archive([...archived, ...selected]); setSelected([]); }}>
              <Archive size={14} trigger="auto" />
              归档
            </Button>
            <Button data-size="icon-sm" data-variant="ghost" aria-label="取消选择" onClick={() => setSelected([])}>
              <X size={14} trigger="auto" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
