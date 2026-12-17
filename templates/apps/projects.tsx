import { useState } from 'react';
import { Button } from '@ui-sdk/react/button';
import { Kanban as BoardIcon, CalendarDays, List, Users, Settings, LayoutDashboard, Folder, Bell } from 'kubai-icons-react/duotone';
import { Plus } from 'kubai-icons-react/line';
import Kanban, { board, TaskEditor, putCard, type TaskDraft, type KanbanCard } from '../blocks/kanban';
import { Entry, Workspace, SearchBox, useSaved, type Navigation } from './workspace';
import { Grid } from './grid';

const tasks = board.map(column => ({ ...column, cards: column.cards.map(card => ({ ...card, due: '2026-' + card.due.replace('月', '-').replace('日', '') })) }));
const initial = ['林知', '陈默', '周野'].map((name, index) => ({ name, role: index ? '编辑者' : '管理员' }));

export default function Projects({ start }: { start: string }) {
  const [page, setPage] = useState(start);
  const [columns, update] = useSaved('tasks', tasks);
  const [projects, setProjects] = useSaved('projects', ['设计系统', '发布面板', '计费后台']);
  const [people, setPeople] = useSaved('members', initial);
  const [workspace, setWorkspace] = useSaved('workspace', '设计系统');
  const [notify, setNotify] = useSaved('notifications', ['任务指派', '评论与提及']);
  const [modal, setModal] = useState('');
  const [project, setProject] = useState('');
  const [owner, setOwner] = useState('');
  const [query, setQuery] = useState('');
  const [stage, setStage] = useState('');
  const [draft, setDraft] = useState<TaskDraft>();
  const members = people.map(item => item.name);
  const cards = columns.flatMap(column => column.cards.map(card => ({ card, stage: column.id, status: column.title })));
  const visible = (card: KanbanCard) => (!project || card.project === project) && (!owner || card.owner === owner);
  const filtered = cards.filter(item => visible(item.card) && (!stage || stage === item.stage));
  const items: Navigation = [['概览', LayoutDashboard], ['项目', Folder, projects.length], ['看板', BoardIcon], ['任务列表', List, cards.length],
    ['日程', CalendarDays], ['成员', Users, people.length], ['常规设置', Settings], ['通知偏好', Bell]];
  const taskPage = ['看板', '任务列表', '日程', '概览'].includes(page);
  function navigate(next: string) {
    setPage(next); setStage(''); setQuery(''); setProject(''); setOwner('');
  }
  const add = (target: string) => setDraft({ stage: target });
  const groups = columns.map(column => ({ ...column, cards: column.cards.filter(visible) }));
  const dates = [...new Set(filtered.map(item => item.card.due))].sort();
  const counters = page === '概览' && <div className="atlas-cards">
    {groups.map(column => <button key={column.id} className="atlas-card atlas-tile" onClick={() => { setStage(column.id); setPage('任务列表'); }}>
      <span className="atlas-muted">{column.title}</span><strong className="atlas-value">{column.cards.length}</strong>
      <span className="atlas-muted">{column.cards.filter(card => card.priority === '紧急').length} 项紧急</span>
    </button>)}
  </div>;
  return <Workspace name={workspace} items={items} page={page} navigate={navigate} actions={<>
    {page === '看板' && <Button data-size="sm" onClick={() => setModal('管理阶段')}>管理阶段</Button>}
    {taskPage && <Button data-variant="primary" data-size="sm" onClick={() => add('todo')}><Plus trigger="auto" />新建任务</Button>}
    {page === '项目' && <Button data-variant="primary" onClick={() => setModal('新建项目')}>新建项目</Button>}
    {page === '成员' && <Button data-variant="primary" onClick={() => setModal('邀请成员')}>邀请成员</Button>}
  </>} footer={close => <><div className="atlas-group">项目</div>{projects.map(name => <button key={name} className="atlas-link" onClick={() => {
    navigate('看板'); setProject(name); close();
  }}><Folder trigger="auto" /><span>{name}</span><small>{cards.filter(item => item.card.project === name).length}</small></button>)}</>}>
    {taskPage && <div className="atlas-tools">
      <select className="input" aria-label="按项目筛选" value={project} onChange={event => setProject(event.target.value)}>
        <option value="">全部项目</option>{projects.map(name => <option key={name}>{name}</option>)}
      </select>
      <select className="input" aria-label="按负责人筛选" value={owner} onChange={event => setOwner(event.target.value)}>
        <option value="">所有负责人</option>{members.map(name => <option key={name}>{name}</option>)}
      </select>
      {stage && <Button onClick={() => setStage('')}>{columns.find(column => column.id === stage)?.title} ×</Button>}
      {page === '看板' && <SearchBox label="搜索标题或标签" value={query} change={setQuery} />}
    </div>}
    {counters}
    {page === '概览' && <div className="atlas-cards">
      <section className="atlas-card stack"><h2>到期任务累计</h2><div className="atlas-bars">
        {!dates.some(Boolean) && <span>暂无排期</span>}
        {dates.filter(Boolean).slice(0, 7).map(date => {
          const count = filtered.filter(item => item.card.due && item.card.due <= date).length;
          return <div key={date}>{count}<span style={{ height: 8 * count / filtered.length + 'rem' }} />{date.slice(5)}</div>;
        })}
      </div></section>
      <section className="atlas-card stack"><h2>成员负载</h2>{members.map(member => {
        const active = filtered.filter(item => item.card.owner === member && item.stage !== 'done').length;
        return <button key={member} className="atlas-link" onClick={() => { setOwner(member); setPage('任务列表'); }}>
          <strong className="atlas-initial">{member[0]}</strong><span>{member}</span><small>{active} 项未完成</small>
        </button>;
      })}</section>
    </div>}
    {page === '看板' && <Kanban columns={columns} onChange={update} onAdd={add} onEdit={setDraft}
      visible={card => visible(card) && [card.title, ...card.tags].join(' ').includes(query.trim())} />}
    {['概览', '任务列表'].includes(page) && <Grid name="任务" headers={['任务', '项目', '阶段', '负责人', '优先级', '截止日期']}
      rows={filtered.map(({ card, status }) => ({ id: card.id, cells: [card.title, card.project, status, card.owner, card.priority, card.due] }))}
      edit={id => setDraft(cards.find(item => item.card.id === id))}
      bulk={(ids, clear) => <Button data-size="sm" data-variant="primary" onClick={() => {
        update(filtered.filter(item => ids.includes(item.card.id)).reduce((all, item) => putCard(all, { ...item.card, late: false }, 'done'), columns)); clear();
      }}>标为完成</Button>} />}
    {page === '项目' && <div className="atlas-cards">{projects.map(name => <button className="atlas-card atlas-tile stack" key={name} onClick={() => { navigate('看板'); setProject(name); }}>
      <Folder trigger="auto" /><strong>{name}</strong><span className="atlas-muted">{cards.filter(item => item.card.project === name).length} 项任务</span>
    </button>)}</div>}
    {page === '日程' && <>{dates.length === 0 && '还没有任务'}{dates.map(date => <section key={date} className="atlas-card stack">
      <h2>{date || '未排期'}</h2>{filtered.filter(item => item.card.due === date).map(item => <button className="atlas-link" key={item.card.id} onClick={() => setDraft(item)}>
        <span>{item.card.title}</span><small>{item.card.owner} · {item.status}</small></button>)}
    </section>)}</>}
    {page === '成员' && <section className="atlas-card stack"><h2>工作区成员</h2>
      {people.map(person => <div key={person.name} className="atlas-tools"><span className="atlas-initial">{person.name[0]}</span>{person.name}
        <select aria-label={person.name + '的角色'} className="input" disabled={person.name === '林知'} value={person.role} onChange={event => setPeople(people.map(item => item === person ? { ...item, role: event.target.value } : item))}>
          <option>管理员</option><option>编辑者</option><option>只读</option>
        </select></div>)}
    </section>}
    {page === '常规设置' && <Preferences workspace={workspace} members={members.length} notify={notify}
      navigate={navigate} save={(name, next) => { setWorkspace(name); setNotify(next); }} />}
    {page === '通知偏好' && <section className="atlas-card stack"><h2>工作区提醒</h2>{['任务指派', '评论与提及', '截止日期', '每周概览'].map(name => <label className="row" key={name}>
      <input className="checkbox" type="checkbox" checked={notify.includes(name)} onChange={event => setNotify(event.target.checked ? [...notify, name] : notify.filter(item => item !== name))} />{name}</label>)}</section>}
    {draft && <TaskEditor draft={draft} columns={columns} projects={project ? [project, ...projects] : projects} members={owner ? [owner, ...members] : members}
      onChange={update} onClose={() => setDraft(undefined)} />}
    {modal && <Entry title={modal} close={() => setModal('')} label={modal === '邀请成员' ? '成员姓名' : '名称'}
      choices={modal === '管理阶段' ? ['新增阶段', ...columns.map(column => column.title)] : []}
      save={(name, choice) => {
        if (modal === '管理阶段') {
          if (columns.some(column => column.title === name)) return '阶段已存在';
          update(choice === '新增阶段' ? [...columns, { id: crypto.randomUUID(), title: name, cards: [] }] : columns.map(column => column.title === choice ? { ...column, title: name } : column));
        }
        if (modal === '新建项目') {
          if (projects.includes(name)) return '项目已存在';
          setProjects([...projects, name]); navigate('看板'); setProject(name);
        }
        if (modal === '邀请成员') {
          if (members.includes(name)) return '成员已存在';
          setPeople([...people, { name, role: '编辑者' }]);
        }
      }} />}
  </Workspace>;
}

function Preferences({ workspace, members, notify, save, navigate }: {
  workspace: string; members: number; notify: string[]; save: (name: string, next: string[]) => void; navigate: (page: string) => void;
}) {
  const [name, rename] = useState(workspace);
  const [choices, change] = useState(notify);
  const [saved, confirm] = useState(false);
  const dirty = name !== workspace || choices !== notify;
  return <form className="stack atlas-preferences" onSubmit={event => {
    event.preventDefault();
    if (!name.trim()) return;
    rename(name.trim()); save(name.trim(), choices); confirm(true);
  }}>
    <section className="atlas-card stack">
      <h2>工作区资料</h2><span className="atlas-muted">名称会显示在项目导航栏中，所有成员共用。</span>
      <label className="field">显示名称<input className="input" value={name} required maxLength={40} onChange={event => rename(event.target.value)} /></label>
      <div className="spread"><span>林知 · 管理员　{members} 位成员</span><Button type="button" data-size="sm" onClick={() => navigate('成员')}>管理成员</Button></div>
    </section>
    <section className="atlas-card stack"><h2>通知偏好</h2>
      {['任务指派', '评论与提及', '截止日期', '每周概览'].map((label, index) => <label key={label} className="spread">
        <span className="stack">{label}<small className="atlas-muted">{['有新任务分配给我时', '有人回复或在讨论中提到我时', '任务截止前一天', '周一汇总本周的待办事项'][index]}</small></span>
        <input className="checkbox" type="checkbox" checked={choices.includes(label)} onChange={event => change(event.target.checked ? [...choices, label] : choices.filter(item => item !== label))} />
      </label>)}
    </section>
    <div className="atlas-tools"><span role="status">{dirty ? '有未保存的更改' : saved ? '已保存' : ''}</span>
      <Button type="button" disabled={!dirty} onClick={() => { rename(workspace); change(notify); confirm(false); }}>放弃</Button>
      <Button type="submit" data-variant="primary" disabled={!dirty || !name.trim()}>保存更改</Button>
    </div>
  </form>;
}
