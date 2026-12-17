import { useState } from 'react';
import { Textarea } from '@ui-sdk/react/textarea';
import { Button } from '@ui-sdk/react/button';
import { Send } from 'kubai-icons-react/line';

export default function Comment() {
  const [message, setMessage] = useState('我更新了组件的选中状态，大家看看。');
  const [draft, setDraft] = useState('');
  return (
    <form className="stack" onSubmit={(event) => {
      event.preventDefault();
      if (draft.trim()) { setMessage(draft.trim()); setDraft(''); }
    }}>
      <div className="spread"><strong>设计评审</strong><span className="badge" data-tone="accent">讨论中</span></div>
      <span className="field-hint">林知 · 最新消息</span>
      <div role="status" style={{ overflowWrap: 'anywhere' }}>{message}</div>
      <Textarea aria-label="回复评审" value={draft} maxLength={80} rows={3} placeholder="写下回复…" onChange={(e) => setDraft(e.currentTarget.value)} />
      <div className="spread">
        <span className="field-hint">{draft.length} / 80</span>
        <Button type="submit" data-variant="primary" disabled={!draft.trim()}><Send trigger="auto" />发送</Button>
      </div>
    </form>
  );
}
