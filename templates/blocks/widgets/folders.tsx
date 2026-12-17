import { useState } from 'react';
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox';
import { Folder } from 'kubai-icons-react/line';

const projects = ['设计系统', '发布面板', '手册改版', '计费后台'];

export default function Projects() {
  const [selected, setSelected] = useState([true, false, false, true]);
  return (
    <div className="stack">
      <div className="spread">
        <strong>共享文件夹</strong>
        <span className="field-hint">已选 {selected.filter(Boolean).length} 项</span>
      </div>
      {projects.map((title, i) => (
        <label className="spread" key={title} style={{ padding: 'var(--space-3)', borderRadius: 'var(--radius-control)',
          background: selected[i] ? 'var(--color-table-selection)' : undefined }}>
          <span className="row"><Folder size={18} trigger="auto" />{title}</span>
          <Checkbox checked={selected[i]} onCheckedChange={(v) => setSelected(selected.map((s, at) => i === at ? v === true : s))}>
            <CheckboxIndicator />
          </Checkbox>
        </label>
      ))}
    </div>
  );
}
