import { useState } from 'react';
import { Button } from '@ui-sdk/react/button';
import { Input } from '@ui-sdk/react/input';

export default function Project() {
  const [name, setName] = useState('设计系统');
  const [saved, setSaved] = useState('');
  return (
    <form className="stack" onSubmit={(event) => { event.preventDefault(); setSaved(name.trim()); }}>
      <label className="field">
        <span className="field-label">项目名称</span>
        <Input value={name} maxLength={48} required onChange={(event) => setName(event.currentTarget.value)} />
      </label>
      <div className="spread">
        <span role="status" className="field-hint">{saved && name.trim() === saved ? '更改已保存' : '显示在团队工作区'}</span>
        <div className="row">
          <Button data-size="sm" onClick={() => setName(saved || '设计系统')}>取消</Button>
          <Button data-size="sm" type="submit" disabled={!name.trim()} data-variant="primary">保存</Button>
        </div>
      </div>
    </form>
  );
}
