import { useState, type FormEvent } from 'react';
import { Button } from '@ui-sdk/react/button';
import {
  Field,
  FieldControl,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@ui-sdk/react/field';

export const meta = {
  order: 3,
  label: '保存与重试',
  note: '提交账单联系人时整组暂停编辑。勾选模拟网络中断可体验失败恢复，重试时保留草稿。',
};

type Contact = { name: string; phone: string };
const initial = { name: '林知', phone: '138 0000 0000' };

// Replace this local demonstration with the workspace's save request.
async function saveContact(contact: Contact, offline: boolean) {
  await new Promise((resolve) => setTimeout(resolve, 650));
  if (offline) throw new Error('连接中断');
  return contact;
}

export default function FieldBilling() {
  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState(initial);
  const [offline, setOffline] = useState(false);
  const [status, setStatus] = useState<'idle' | 'saving' | 'failed' | 'saved'>('idle');
  const saving = status === 'saving';

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    setStatus('saving');
    try {
      const next = await saveContact(draft, offline);
      setSaved(next);
      setStatus('saved');
    } catch {
      setStatus('failed');
      setOffline(false);
    }
  }

  return (
    <form className="stack" onSubmit={submit} aria-busy={saving}>
      <FieldSet disabled={saving}>
        <FieldLegend>账单联系人</FieldLegend>
        <FieldDescription>发票通过邮件发送给这位联系人。</FieldDescription>
        <FieldGroup>
          <Field name="billingName">
            <FieldLabel>姓名</FieldLabel>
            <FieldControl required pattern=".*\S.*" autoComplete="name" value={draft.name}
              onChange={(e) => { setDraft({ ...draft, name: e.currentTarget.value }); setStatus('idle'); }} />
          </Field>
          <Field name="billingPhone">
            <FieldLabel>手机号</FieldLabel>
            <FieldControl type="tel" required autoComplete="tel" value={draft.phone}
              onChange={(e) => { setDraft({ ...draft, phone: e.currentTarget.value }); setStatus('idle'); }} />
            <FieldDescription>只在账单出问题时联系。</FieldDescription>
          </Field>
        </FieldGroup>
      </FieldSet>
      <label className="choice">
        <input type="checkbox" className="checkbox" checked={offline} disabled={saving}
          onChange={(e) => setOffline(e.currentTarget.checked)} />
        模拟下次保存时网络中断
      </label>
      <div className="row">
        <Button type="submit" data-variant="primary" disabled={saving}>
          {saving ? '正在保存…' : status === 'failed' ? '重试' : '保存联系人'}
        </Button>
        <Button type="button" disabled={saving} onClick={() => {
          setDraft(saved);
          setStatus('idle');
          setOffline(false);
        }}>恢复已保存值</Button>
      </div>
      {status === 'failed' && <p role="alert" className="field-error">连接中断，修改已保留。请重试。</p>}
      {status === 'saved' && <output className="field-hint">已保存 {saved.name} · {saved.phone}</output>}
    </form>
  );
}
