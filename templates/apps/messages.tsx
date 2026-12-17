import { useEffect, useState } from 'react';
import { Button } from '@ui-sdk/react/button';
import { Inbox, Star, Archive, Send, MessageCircle, FileText } from 'kubai-icons-react/duotone';
import { ArrowLeft, Plus } from 'kubai-icons-react/line';
import { Empty, Modal, SearchBox, TextImport, Workspace, useSaved, type Navigation } from './workspace';

type Attachment = { name: string; text: string };
type Thread = { id: string; name: string; title: string; messages: string[]; files?: Record<number, Attachment>; starred?: boolean; archived?: boolean; sent?: boolean };
const mail: Thread[] = [
  ['陈默', '发布窗口和最后三项检查', '测试已经通过，请确认 11 月 24 日的发布窗口。灰度期间我会跟踪错误率。'],
  ['周野', '移动端导航评审', '窄屏改成抽屉后，侧栏动效和手册保持一致。下午一起过一下？'],
  ['林知', '设计系统 · 本周进展', '本周完成日期输入、数字输入和选择控件的适配。下周重点验证键盘操作。'],
  ['吴桐', '图标交付清单', '线性图标已经整理好，导航使用双色版本。'],
  ['陈默', '预算与席位', '已核对工作区成员，剩余两个席位。'],
].map(([name, title, text], index) => ({ id: String(index), name: name!, title: title!, messages: [text!], starred: index === 1 }));
const chats: Thread[] = [{ id: 'assistant', name: 'Atlas 助手', title: '准备发布评审', messages: ['我：如何准备发布评审？', 'Atlas：先核对测试结果、灰度范围及回滚条件，再列出阻塞项和负责人。'] }];

export default function Messages({ ai }: { ai: boolean }) {
  const [threads, save] = useSaved(ai ? 'chat' : 'mail', ai ? chats : mail);
  const [page, setPage] = useState(ai ? '会话' : '收件箱');
  const [id, setId] = useState(() => matchMedia('(max-width: 48rem)').matches ? '' : threads[0]?.id);
  const [query, setQuery] = useState('');
  const [drafts, setDrafts] = useSaved<Record<string, string>>(ai ? 'prompts' : 'replies', {});
  const [composing, compose] = useState(false);
  const [stream, setStream] = useState<{ id: string; text: string }>();
  const [attachment, setAttachment] = useState<Attachment>();
  const [letter, setLetter] = useSaved('letter', { name: '', title: '', body: '' });
  const items: Navigation = ai ? [['会话', MessageCircle], ['收藏', Star], ['归档', Archive]] :
    [['收件箱', Inbox, threads.filter(item => !item.archived && !item.sent).length], ['收藏', Star], ['已发送', Send], ['归档', Archive], ['草稿', FileText]];
  const visible = threads.filter(item => (page === '归档' ? item.archived : page === '收藏' ? item.starred : page === '已发送' ? item.sent :
    page === '草稿' ? drafts[item.id] : !item.archived && !item.sent) && [item.title, item.name, ...item.messages].join(' ').includes(query));
  const active = visible.find(item => item.id === id);
  const input = active ? drafts[active.id] ?? '' : '';
  function change(item: Thread) { save(current => current.map(thread => thread.id === item.id ? item : thread)); }
  function open(next: string) { setId(next); setAttachment(undefined); }
  function navigate(next: string) { setPage(next); setQuery(''); open(''); }
  function create() {
    const next = { id: crypto.randomUUID(), name: ai ? 'Atlas 助手' : letter.name, title: ai ? '新会话' : letter.title,
      messages: ai ? [] : ['我：' + letter.body], sent: !ai };
    save([next, ...threads]); navigate(ai ? '会话' : '已发送'); open(next.id);
    if (!ai) setLetter({ name: '', title: '', body: '' });
    compose(false);
  }
  useEffect(() => {
    if (!stream) return;
    const timer = window.setTimeout(() => {
      const chunk = stream.text.slice(0, 3);
      save(current => current.map(item => item.id === stream.id ? { ...item, messages: [...item.messages.slice(0, -1), item.messages.at(-1) + chunk] } : item));
      setStream(stream.text.length > 3 ? { id: stream.id, text: stream.text.slice(3) } : undefined);
    }, 80);
    return () => clearTimeout(timer);
  }, [stream, save]);
  return <Workspace name={ai ? 'Atlas AI' : '团队邮箱'} page={page} items={items} navigate={navigate}
    actions={<Button data-variant="primary" onClick={() => ai ? create() : compose(true)}><Plus trigger="auto" />{ai ? '新会话' : '写邮件'}</Button>}>
    <div className="atlas-split" data-detail={!!active}>
      <div className="stack">
        <SearchBox label={ai ? '搜索会话' : '搜索邮件'} value={query} change={setQuery} />
        {page === '草稿' && (letter.name || letter.title || letter.body) && <Button onClick={() => compose(true)}>继续编辑 · {letter.title || '无主题'}</Button>}
        {!visible.length && <Empty>没有更多内容</Empty>}
        {visible.map(item => <button key={item.id} className="atlas-tile" aria-pressed={item.id === id} onClick={() => open(item.id)}>
          <span className="spread"><strong>{item.name}</strong>{item.starred && <Star trigger="auto" />}</span>
          <span>{item.title}</span><span className="atlas-muted">{item.messages.at(-1)?.slice(0, 31)}</span>
        </button>)}
      </div>
      {active ? <section className="atlas-card stack atlas-thread">
        <div className="atlas-tools">
          <Button data-size="icon-sm" aria-label="返回列表" onClick={() => open('')}><ArrowLeft trigger="auto" /></Button>
          <Button data-size="sm" onClick={() => change({ ...active, starred: !active.starred })}>{active.starred ? '取消收藏' : '收藏'}</Button>
          <Button data-size="sm" onClick={() => change({ ...active, archived: !active.archived })}>{active.archived ? '移出归档' : '归档'}</Button>
        </div>
        <h2>{active.title}</h2><span className="atlas-muted">{active.name} · {ai ? '本地模拟回复' : '本地演示，不会投递邮件'}</span>
        {active.messages.map((message, index) => <div key={index} className="atlas-copy" data-mine={message.startsWith('我：')}>
          {message}
          {active.files?.[index] && <details><summary>{active.files[index].name}</summary>{active.files[index].text}</details>}
        </div>)}
        <form className="stack" onSubmit={event => {
          event.preventDefault();
          if (!input.trim() || stream) return;
          change({ ...active, title: !active.messages.length ? input.slice(0, 30) : active.title,
            files: attachment ? { ...active.files, [active.messages.length]: attachment } : active.files,
            messages: [...active.messages, '我：' + input, ...(ai ? ['Atlas：'] : [])] });
          setDrafts({ ...drafts, [active.id]: '' }); setAttachment(undefined);
          if (ai) setStream({ id: active.id, text: '关于「' + input.slice(0, 30) + '」，建议先明确目标，安排林知确认设计、陈默验证发布流程，再由周野跟进移动端反馈。' });
        }}>
          <textarea className="textarea" aria-label="消息" placeholder={ai ? '询问 Atlas…' : '回复…'} value={input} onChange={event => setDrafts({ ...drafts, [active.id]: event.target.value })} />
          <div className="atlas-tools">{attachment ? <Button type="button" data-size="sm" onClick={() => setAttachment(undefined)}>{attachment.name} ×</Button> :
            <TextImport key={active.id} label="附加文本" receive={(name, text) => setAttachment({ name, text })} />}
            {stream ? <Button type="button" onClick={() => setStream(undefined)}>停止生成</Button> : <Button type="submit" data-variant="primary" disabled={!input.trim()}>发送</Button>}
          </div>
        </form>
      </section> : <Empty>从列表中选择{ai ? '会话' : '邮件'}</Empty>}
    </div>
    {composing && <Modal title="新邮件 · 本地演示" close={() => compose(false)}>
      <form className="stack" onSubmit={event => { event.preventDefault(); create(); }}>
        <input className="input" type="email" aria-label="收件人" placeholder="收件人" required value={letter.name} onChange={event => setLetter({ ...letter, name: event.target.value })} />
        <input className="input" aria-label="主题" placeholder="主题" required value={letter.title} onChange={event => setLetter({ ...letter, title: event.target.value })} />
        <textarea className="textarea atlas-compose" aria-label="正文" required value={letter.body} onChange={event => setLetter({ ...letter, body: event.target.value })} />
        <Button type="submit" data-variant="primary">发送邮件</Button>
      </form>
    </Modal>}
  </Workspace>;
}
