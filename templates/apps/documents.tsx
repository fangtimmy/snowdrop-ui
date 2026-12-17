import { useState } from 'react';
import { Button } from '@ui-sdk/react/button';
import { Folder, Star, Trash } from 'kubai-icons-react/duotone';
import { FileText, Plus } from 'kubai-icons-react/line';
import { Empty, Entry, SearchBox, Sheet, TextImport, Workspace, useSaved, type Navigation } from './workspace';
import { download } from './grid';

const notes = [
  ['组件交付规范', '设计系统', '每个组件需要覆盖默认、空态与边界状态，提供键盘操作说明。'],
  ['发布检查清单', '发布面板', '核对构建产物、版本号、变更日志和回滚方案。'],
  ['视觉评审纪要', '设计系统', '保留中性画布，重点检查深色和窄屏的对比度。'],
  ['灰度策略', '发布面板', '先覆盖团队工作区，观察错误率，再逐步扩大范围。'],
  ['侧栏动效', '设计系统', '折叠时固定内容宽度，减少动态效果时直接切换。'],
  ['十一月计划', '发布面板', '林知整理设计稿，陈默跟进发布流程，周野负责验收。'],
].map(([name, folder, body], index) => ({ id: String(index), name: name!, folder: folder!, body: body!, starred: index === 0,
  deleted: false, history: [] as string[], comments: [] as string[] }));

export default function Documents({ wiki }: { wiki: boolean }) {
  const [docs, save] = useSaved(wiki ? 'wiki' : 'files', notes);
  const [folders, setFolders] = useSaved(wiki ? 'topics' : 'folders', ['设计系统', '发布面板']);
  const all = wiki ? '所有文章' : '所有文件';
  const [page, navigate] = useState(all);
  const [query, search] = useState('');
  const [list, setList] = useState(wiki);
  const [id, open] = useState('');
  const [newFolder, createFolder] = useState(false);
  const [draft, setDraft] = useState(notes[0]!);
  const items: Navigation = [[all, Folder], ['收藏', Star], ...folders.map((name): Navigation[number] => [name, Folder]), ['回收站', Trash]];
  const visible = docs.filter(item => (page === '回收站' ? item.deleted : !item.deleted && (page === all || (page === '收藏' ? item.starred : item.folder === page))) &&
    (item.name + item.body).toLowerCase().includes(query.toLowerCase()));
  function edit(item?: typeof draft) {
    const next = item ?? { ...notes[1]!, id: crypto.randomUUID(), name: '', body: '', folder: folders.includes(page) ? page : folders[0]! };
    setDraft(next); open(next.id);
  }
  const original = docs.find(item => item.id === id);
  return <Workspace name={wiki ? '知识库' : '团队云盘'} page={page} items={items} navigate={name => { navigate(name); search(''); }} actions={<>
    <Button data-size="sm" onClick={() => createFolder(true)}>{wiki ? '新建主题' : '新建文件夹'}</Button>
    <Button data-size="sm" data-variant="primary" onClick={() => edit()}><Plus trigger="auto" />{wiki ? '写文章' : '新建文件'}</Button>
  </>}>
    <div className="atlas-tools">
      <Button onClick={() => setList(!list)}>{list ? '切换网格' : '切换列表'}</Button>
      {!wiki && <TextImport label="导入文本" receive={(name, body) => {
        edit({ ...notes[1]!, body, name, id: crypto.randomUUID(), folder: folders.includes(page) ? page : folders[0]! });
      }} />}
      <SearchBox label="搜索标题或正文" value={query} change={search} />
    </div>

    {!visible.length && <Empty>这里还没有内容</Empty>}
    <div className={list ? 'stack' : 'atlas-cards'}>{visible.map(item => <button key={item.id} className={'atlas-card atlas-tile ' + (list ? 'atlas-tools' : 'stack')} onClick={() => edit(item)}>
      <FileText trigger="auto" /><strong>{item.name}</strong><span className="atlas-muted">{item.folder}</span>
      {item.starred && <Star trigger="auto" />}<span>{item.body.slice(0, 48)}</span>
    </button>)}</div>
    {newFolder && <Entry title="新建分组" label="名称" close={() => createFolder(false)} save={name => {
      if (items.some(([label]) => name === label)) return '名称已使用';
      setFolders([...folders, name]); navigate(name); search('');
    }} />}
    {id && <Sheet title={original ? original.name : '新建文档'} close={() => open('')}>
      <form className="stack" onSubmit={event => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const comment = String(form.get('comment') ?? '').trim();
        const next = { ...draft, history: original && original.body !== draft.body ? [original.body, ...draft.history] : draft.history,
          comments: comment ? [...draft.comments, comment] : draft.comments };
        save([next, ...docs.filter(item => item.id !== id)]); open(''); navigate(next.deleted ? '回收站' : next.folder); search('');
      }}>
        <label className="field">名称<input className="input" required value={draft.name} onChange={event => setDraft({ ...draft, name: event.target.value })} /></label>
        <label className="field">位置<select className="input" value={draft.folder} onChange={event => setDraft({ ...draft, folder: event.target.value })}>
          {folders.map(folder => <option key={folder}>{folder}</option>)}</select></label>
        <textarea className="textarea atlas-compose" aria-label="正文" value={draft.body} onChange={event => setDraft({ ...draft, body: event.target.value })} />
        <label className="row"><input type="checkbox" className="checkbox" checked={draft.starred} onChange={() => setDraft({ ...draft, starred: !draft.starred })} />收藏</label>
        {draft.history.map((body, index) => <Button type="button" key={index} onClick={() => setDraft({ ...draft, body })}>恢复版本 {draft.history.length - index} · {body.slice(0, 12)}</Button>)}
        {draft.comments.map((comment, index) => <span key={index}>林知：{comment}</span>)}
        <input className="input" name="comment" aria-label="添加评论" placeholder="添加评论…" />
        <div className="row"><Button type="submit" data-variant="primary">保存</Button>
          <Button type="button" onClick={() => download(draft.name + '.txt', draft.body)}>下载</Button>
          {original && <Button type="button" onClick={() => { save(docs.map(item => item === original ? { ...item, deleted: !item.deleted } : item)); open(''); }}>{draft.deleted ? '还原' : '移入回收站'}</Button>}
        </div>
      </form>
    </Sheet>}
  </Workspace>;
}
