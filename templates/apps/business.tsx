import { useState } from 'react';
import { Button } from '@ui-sdk/react/button';
import { Briefcase, Wallet, Terminal, Archive } from 'kubai-icons-react/duotone';
import { Grid } from './grid';
import { Entry, Modal, Sheet, Workspace, useSaved, type Navigation } from './workspace';

const clients = [
  ['微光设计', '林知', '方案评审', '32000', '2026-11-19'], ['映山科技', '陈默', '签约', '86000', '2026-11-21'],
  ['云杉工作室', '周野', '初次沟通', '18000', '2026-11-22'], ['北辰互联', '林知', '商务谈判', '64000', '2026-11-24'],
  ['晴川软件', '陈默', '方案评审', '48000', '2026-11-25'], ['星河网络', '周野', '签约', '59000', '2026-11-27'],
];
const ledger = [
  ['设计系统授权', '收入', '授权', '32000', '2026-11-16'], ['图标采购', '支出', '设计', '1200', '2026-11-15'],
  ['部署服务', '支出', '基础设施', '480', '2026-11-14'], ['顾问服务', '收入', '服务', '8900', '2026-11-13'],
  ['字体授权', '支出', '设计', '2600', '2026-11-12'], ['测试设备', '支出', '设备', '4200', '2026-11-10'],
];
const money = (amount: number) => '¥' + amount.toLocaleString('zh-CN', { maximumFractionDigits: 2 });

export function Records({ finance }: { finance: boolean }) {
  const name = finance ? '财务管理' : '客户管理';
  const headings = finance ? ['摘要', '类型', '类别', '金额（元）', '交易日期'] : ['客户', '负责人', '销售阶段', '预计金额（元）', '下次联系'];
  const categories = finance ? ['收入', '支出'] : ['初次沟通', '方案评审', '商务谈判', '签约'];
  const group = finance ? 1 : 2;
  const home = finance ? '全部流水' : '全部客户';
  const [page, change] = useState(home);
  const [records, setRecords] = useSaved(name, (finance ? ledger : clients).map((cells, index) => ({ id: String(index), cells, notes: [] as string[] })));
  const [budget, setBudget] = useSaved('budget', 18000);
  const [editor, edit] = useState('');
  const current = records.find(item => item.id === editor);
  const visible = records.filter(item => page === home || item.cells[group] === page);
  const total = (category: string) => records.reduce((sum, item) => sum + (item.cells[group] === category ? Math.round(Number(item.cells[3]) * 100) : 0), 0) / 100;
  const Icon = finance ? Wallet : Briefcase;
  const navigation: Navigation = [[home, Icon, records.length], ...categories.map((category): Navigation[number] => [category, Icon, records.filter(item => item.cells[group] === category).length])];
  const close = () => edit('');
  const create = finance ? '登记收支' : '新增客户';
  return <Workspace name={name} items={navigation} page={page} navigate={change} actions={<>
    {finance && <Button onClick={() => edit('budget')}>调整预算</Button>}
    <Button data-variant="primary" onClick={() => edit('new')}>{create}</Button></>}>
    <div className="atlas-cards">{categories.map(category => <button className="atlas-card atlas-tile" key={category} onClick={() => change(category)}>
      <span className="atlas-muted">{category}</span><strong className="atlas-value">{money(total(category))}</strong>
    </button>)}
      {finance && <div className="atlas-card"><span className="atlas-muted">可用预算 · 总额 {money(budget)}</span><strong className="atlas-value">{money(budget - total('支出'))}</strong>
        <progress aria-label="预算使用" value={Math.min(budget, total('支出'))} max={budget} /></div>}
    </div>
    <Grid key={page} name={name} headers={headings} rows={visible} edit={edit} />
    {editor === 'budget' ? <Entry title="调整预算" label="预算总额（元）" value={String(budget)} close={close} save={text => {
      if (!Number.isFinite(Number(text)) || Number(text) <= 0) return '请输入正数';
      setBudget(Number(text));
    }} /> : editor && <Sheet title={current?.cells[0] ?? create} close={close}>
      <form className="stack" onSubmit={event => {
        event.preventDefault();
        const values = new FormData(event.currentTarget);
        const cells = headings.map(label => String(values.get(label)).trim());
        const notes = [...(current?.notes ?? []), String(values.get('note')).trim()].filter(Boolean);
        setRecords([{ id: current?.id ?? crypto.randomUUID(), cells, notes }, ...records.filter(item => item.id !== editor)]);
        close(); change(home);
      }}>
        {headings.map((label, index) => <label className="field" key={label}>{label}
          {index === group ? <select className="input" name={label} defaultValue={current?.cells[index] ?? (page === home ? categories[0] : page)}>
            {categories.map(category => <option key={category}>{category}</option>)}
          </select> : <input className="input" name={label} required min={index === 3 ? 0.01 : undefined} step={index === 3 ? '0.01' : undefined}
            type={index === 4 ? 'date' : index === 3 ? 'number' : 'text'} defaultValue={current?.cells[index]} />}
        </label>)}
        {current?.notes.map((note, index) => <p key={index}>{note}</p>)}
        <label className="field">{finance ? '备注' : '跟进记录'}<textarea className="textarea" name="note" /></label>
        <Button type="submit" data-variant="primary">保存</Button>
      </form>
    </Sheet>}
  </Workspace>;
}

const deployments = ['2.4.0', '2.3.7', '2.3.6'].map((version, index) => ({ id: String(index), version, environment: index ? '生产环境' : '预览环境', action: '部署', time: '2026-11-' + (16 - index) + ' 14:00' }));

export function Console() {
  const [page, navigate] = useState('全部部署');
  const [history, save] = useSaved('deployments', deployments);
  const [panel, setPanel] = useState('');
  const selected = history.find(item => item.id === panel);
  const visible = history.filter(item => page === '全部部署' || item.environment === page);
  const close = () => setPanel('');
  function deploy(version: string, environment: string, action: string) {
    save([{ id: crypto.randomUUID(), version, environment, action, time: new Date().toLocaleString('zh-CN') }, ...history]);
    navigate(environment); close();
  }
  return <Workspace name="开发者控制台" items={[[ '全部部署', Terminal ], ['生产环境', Archive], ['预览环境', Archive]]} page={page} navigate={navigate}
    actions={<Button data-variant="primary" onClick={() => setPanel('new')}>新建部署</Button>}>
    <div className="atlas-cards">{['生产环境', '预览环境'].map(environment => {
      const latest = history.find(item => item.environment === environment)!;
      return <button key={environment} className="atlas-card atlas-tile stack" onClick={() => setPanel(latest.id)}>
        <span className="spread">{environment}<span className="badge" data-tone="success">运行中</span></span>
        <strong className="atlas-value">v{latest.version}</strong><span className="atlas-muted">{latest.time} · 林知</span>
      </button>;
    })}</div>
    <h2>发布记录 · 本地模拟</h2>
    <Grid name="部署" key={page} headers={['版本', '环境', '操作', '时间']} rows={visible.map(item => ({ id: item.id, cells: [item.version, item.environment, item.action, item.time] }))} edit={setPanel} />
    {panel === 'new' && <Entry title="模拟部署" label="版本号" choices={['预览环境', '生产环境']} close={close} save={(version, environment) => deploy(version, environment, '部署')} />}
    {selected && <Modal title={selected.environment + ' · ' + selected.version} close={close}>
      <p>{selected.time} · {selected.action}</p>
      <code>01 版本检查通过<br />02 构建完成<br />03 健康检查通过</code>
      {history.find(item => item.environment === selected.environment) !== selected && <Button onClick={() => deploy(selected.version, selected.environment, '回滚')}>模拟回滚到此版本</Button>}
    </Modal>}
  </Workspace>;
}
