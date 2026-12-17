import { useState } from 'react';
import { Button } from '@ui-sdk/react/button';
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@ui-sdk/react/dialog';
import { Input } from '@ui-sdk/react/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectTrigger,
  SelectValue,
} from '@ui-sdk/react/select';
import { Switch, SwitchThumb } from '@ui-sdk/react/switch';
import { Bell, Check, Info, Plug, Sliders, TriangleAlert, UserPlus, Users } from 'kubai-icons-react/line';
import type { KubaiIconComponent } from 'kubai-icons-react/line';

/**
 * Settings: a section rail, one column of rows, and a bar that appears when the
 * draft differs from the saved copy.
 *
 * A row is a label, one line about it and one control, so a new setting is an
 * entry in `panels` rather than a new layout. The bar is a grid row, not an
 * overlay, so it can never cover the last setting; `save` is the only place the
 * draft becomes the saved value, which is what makes "放弃" a real undo.
 *
 * The 危险区 is the same row shape with a dialog behind the button: the row says
 * what will happen, the dialog asks again, and only the dialog closes over the
 * workspace. `readOnly` is the same page with every control off — an observer's
 * view, not a second layout.
 */

export type SettingsSection = 'general' | 'members' | 'notifications' | 'integrations' | 'danger';

/** An invitation that has been sent and not accepted. It holds no seat yet. */
export type Invite = {
  email: string;
  role: string;
  /** Who sent it and when, in the workspace's own words. */
  note: string;
};

type Field = { key: string; label: string; note: string } & (
  | { kind: 'switch' }
  | { kind: 'select'; options: string[] }
  | { kind: 'text'; placeholder?: string; readonly?: boolean }
  | {
      kind: 'action';
      action: string;
      disabled?: boolean;
      /** A destructive row wears the outline pill; its dialog holds the solid fill. */
      tone?: 'danger';
      /** Present when the action cannot be undone from the row itself. */
      confirm?: { title: string; description: string; submit: string };
    }
);

type Panel = {
  id: SettingsSection;
  label: string;
  icon: KubaiIconComponent;
  title: string;
  note: string;
  rows: Field[];
  /** Shown instead of the rows. */
  empty?: { title: string; note: string; action: string };
  /** The members panel also lists the invitations still waiting for an answer. */
  invites?: boolean;
};

const initial: Record<string, string | boolean> = {
  name: '设计系统',
  address: 'design-system',
  timezone: 'Asia/Shanghai',
  view: '看板',
  role: '编辑者',
  approval: false,
  desktop: true,
  digest: '工作日',
  quiet: '22:00 – 08:00',
  review: true,
};

const invitations: Invite[] = [
  { email: 'brand-group@designsystem.cn', role: '只读', note: '林知 · 2026-11-11 发出 · 等待品牌组接受' },
  { email: 'audit@designsystem.cn', role: '只读', note: '周野 · 2026-11-12 发出 · 等待接受' },
];

const panels: Panel[] = [
  {
    id: 'general',
    label: '常规',
    icon: Sliders,
    title: '常规',
    note: '工作区的名字、地址和默认视图；改完对所有成员生效。',
    rows: [
      { key: 'name', label: '工作区名称', note: '出现在侧栏、邀请邮件和导出的文件名里。', kind: 'text', placeholder: '设计系统' },
      { key: 'address', label: '工作区地址', note: '创建后不能再改；换地址会断开已有的 webhook。', kind: 'text', readonly: true },
      { key: 'timezone', label: '时区', note: '截止时间和「最近活跃」都按这个时区显示。', kind: 'select', options: ['Asia/Shanghai', 'Asia/Tokyo', 'Asia/Singapore', 'Europe/Berlin'] },
      { key: 'view', label: '默认视图', note: '打开项目时的第一屏，每个人还可以自己再改。', kind: 'select', options: ['看板', '列表', '时间线'] },
    ],
  },
  {
    id: 'members',
    label: '成员',
    icon: Users,
    title: '成员',
    note: '新成员加入工作区时的默认权限，以及还在等待接受的邀请。',
    rows: [
      { key: 'role', label: '默认角色', note: '接受邀请后拿到的权限，之后可以按人单独改。', kind: 'select', options: ['只读', '编辑者', '管理员'] },
      { key: 'approval', label: '邀请需要审批', note: '非所有者发出的邀请要等所有者确认；发布冻结期间建议打开。', kind: 'switch' },
      { key: 'seats', label: '成员上限', note: '团队套餐 25 席，已用 6 席；扩容需要账单联系人确认。', kind: 'action', action: '申请扩容', disabled: true },
    ],
    invites: true,
  },
  {
    id: 'notifications',
    label: '通知',
    icon: Bell,
    title: '通知',
    note: '决定什么会来打扰你；工作区里每个人各自设置。',
    rows: [
      { key: 'desktop', label: '桌面通知', note: '有人在发布面板提到你时弹出；关掉后只有摘要。', kind: 'switch' },
      { key: 'digest', label: '每日摘要', note: '用邮件汇总前一天的变更，按工作日发送。', kind: 'select', options: ['工作日', '每天', '关闭'] },
      { key: 'quiet', label: '静默时段', note: '这段时间的通知延后到 08:00 一起发，@ 你的除外。', kind: 'text', placeholder: '22:00 – 08:00' },
      { key: 'review', label: '评审提醒', note: '评审请求 24 小时没有处理时，再提醒一次。', kind: 'switch' },
    ],
  },
  {
    id: 'integrations',
    label: '集成',
    icon: Plug,
    title: '集成',
    note: '把发布状态接到别的工具上；一个都没接时，这一页就是空的。',
    rows: [],
    empty: {
      title: '还没有连接任何集成',
      note: '接上 Slack 或 Figma 之后，发布冻结和图标变更会同步到对应频道与文件；成员不用再各自转述。',
      action: '浏览集成目录',
    },
  },
  {
    id: 'danger',
    label: '危险区',
    icon: TriangleAlert,
    title: '危险区',
    note: '这一区的操作会改变成员的访问权，或者让项目从工作区里消失。',
    rows: [
      {
        key: 'archive',
        label: '归档「设计系统」',
        note: '成员变成只读，仪表盘不再统计它；30 天内可以在回收站恢复。',
        kind: 'action',
        action: '归档',
        tone: 'danger',
        confirm: {
          title: '归档「设计系统」？',
          description: '2026-11-12 之后不再接受新发布，6 位成员会收到通知，回收站保留到 2026-12-12。',
          submit: '归档项目',
        },
      },
      {
        key: 'remove',
        label: '删除工作区',
        note: '会清掉历史、附件和 6 个席位；发布面板还有一次未完成的发布，所以现在删不掉。',
        kind: 'action',
        action: '删除',
        tone: 'danger',
        disabled: true,
      },
    ],
  },
];

function Control({ field, value, onChange, readOnly, onConfirm }: {
  field: Field;
  value: string | boolean | undefined;
  onChange: (value: string | boolean) => void;
  readOnly: boolean;
  onConfirm?: () => void;
}) {
  if (field.kind === 'switch') {
    return (
      <Switch checked={value === true} onCheckedChange={onChange} disabled={readOnly}>
        <SwitchThumb />
      </Switch>
    );
  }
  if (field.kind === 'select') {
    return (
      <Select value={String(value)} onValueChange={(next) => next && onChange(next)} name={field.key}>
        <SelectTrigger disabled={readOnly}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {field.options.map((option) => (
            <SelectItem key={option} value={option}>
              {option}
              <SelectItemIndicator><Check trigger="auto" /></SelectItemIndicator>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    );
  }
  if (field.kind === 'text') {
    return (
      <Input
        value={String(value ?? '')}
        onValueChange={onChange}
        placeholder={field.placeholder}
        readOnly={field.readonly}
        disabled={readOnly}
        aria-label={field.label}
      />
    );
  }
  /* One look for a row that can destroy something, whether or not it asks
     again: an outline pill in the danger ink, so the two rows in the zone read
     as the same kind of action. */
  const look = field.tone === 'danger' ? { 'data-variant': 'outline', 'data-tone': 'danger' } as const : {};
  if (!field.confirm) {
    return <Button {...look} disabled={field.disabled || readOnly}>{field.action}</Button>;
  }
  return (
    <Dialog>
      <DialogTrigger {...look} disabled={field.disabled || readOnly}>
        {field.action}
      </DialogTrigger>
      <DialogBackdrop />
      <DialogContent>
        <div className="stack">
          <DialogTitle>{field.confirm.title}</DialogTitle>
          <DialogDescription>{field.confirm.description}</DialogDescription>
        </div>
        <div className="dialog-actions">
          <DialogClose>取消</DialogClose>
          <DialogClose data-variant="danger" onClick={onConfirm}>{field.confirm.submit}</DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export interface SettingsBlockProps {
  /** The section open on mount. */
  section?: SettingsSection;
  /** `page` keeps the rail; `panel` drops it for a settings drawer. */
  variant?: 'page' | 'panel';
  /** Every control off and a line at the top: what an observer sees. */
  readOnly?: boolean;
  /** Invitations waiting for an answer; an empty list is the empty state. */
  invites?: Invite[];
  /** A draft that already differs from the saved copy, so the bar is up on mount. */
  unsaved?: Record<string, string | boolean>;
}

export default function SettingsBlock({
  section = 'general',
  variant = 'page',
  readOnly = false,
  invites = invitations,
  unsaved,
}: SettingsBlockProps) {
  const [open, setOpen] = useState<SettingsSection>(section);
  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState({ ...initial, ...unsaved });
  const [email, setEmail] = useState('');
  const [connected, connect] = useState('');
  const [pending, setPending] = useState(invites);
  const [archived, setArchived] = useState(false);
  const panel = panels.find((item) => item.id === open) ?? panels[0]!;
  const changed = Object.keys(draft).filter((key) => draft[key] !== saved[key]);

  const edit = (key: string, value: string | boolean) => setDraft((current) => ({ ...current, [key]: value }));

  /* The archived row keeps its place: the row is what the confirmation changed,
     so it says so instead of disappearing out from under the pointer. */
  const rows = panel.rows.map((row): Field => (
    row.kind === 'action' && row.key === 'archive' && archived
      ? { ...row, action: '已归档', disabled: true, note: '2026-11-12 由林知归档；回收站保留到 2026-12-12。' }
      : row
  ));

  return (
    <div className="settings" data-variant={variant} data-readonly={readOnly || undefined}>
      <div className="settings-shell">
        {variant === 'page' && (
          <nav className="settings-nav" aria-label="设置分类">
            {panels.map((item) => (
              <button
                key={item.id}
                type="button"
                className="settings-link"
                aria-current={item.id === open ? 'page' : undefined}
                onClick={() => setOpen(item.id)}
              >
                <item.icon trigger="auto" />
                {item.label}
              </button>
            ))}
          </nav>
        )}

        <div className="settings-body">
          <header className="settings-head">
            <h3 className="settings-title">{panel.title}</h3>
            <p className="settings-note">{panel.note}</p>
            {readOnly && (
              <div className="notice" data-tone="info">
                <Info className="notice-icon" trigger="auto" />
                <div className="notice-body">
                  <p className="notice-title">只读</p>
                  <p className="notice-description">你在这次评审里是观察者，可以看设置但不能改；需要改动请联系所有者林知。</p>
                </div>
              </div>
            )}
          </header>

          <div className="settings-scroll">
            {archived && (
              <div className="notice" data-tone="warning" role="status">
                <TriangleAlert className="notice-icon" trigger="auto" />
                <div className="notice-body">
                  <p className="notice-title">设计系统已归档</p>
                  <p className="notice-description">成员现在是只读，回收站保留到 2026-12-12。</p>
                </div>
              </div>
            )}

            {panel.empty ? (
              <div className="empty-state settings-empty">
                <span className="empty-state-icon"><Plug trigger="auto" /></span>
                <p className="empty-state-title">{connected ? connected + ' 已连接' : panel.empty.title}</p>
                <p className="empty-state-description">{connected ? '仅模拟授权，不会访问外部服务。' : panel.empty.note}</p>
                <div className="empty-state-actions">
                  {connected ? <Button data-size="sm" disabled={readOnly} onClick={() => connect('')}>断开 {connected}</Button> : <Dialog>
                    <DialogTrigger render={<Button data-size="sm" data-variant="primary" disabled={readOnly} />}>{panel.empty.action}</DialogTrigger>
                    <DialogBackdrop />
                    <DialogContent><DialogTitle>集成目录 · 本地演示</DialogTitle>
                      <div className="dialog-body stack">{['GitHub', 'Figma'].map(name => <DialogClose key={name} onClick={() => connect(name)}>连接 {name}</DialogClose>)}</div>
                      <DialogClose>返回</DialogClose>
                    </DialogContent>
                  </Dialog>}
                </div>
              </div>
            ) : (
              <div className="settings-list">
                {rows.map((row) => {
                  const copy = (
                    <span className="settings-copy">
                      <span className="settings-label">{row.label}</span>
                      <span className="settings-note">{row.note}</span>
                    </span>
                  );
                  const control = (
                    <span className="settings-control">
                      <Control
                        field={row}
                        value={draft[row.key]}
                        onChange={(value) => edit(row.key, value)}
                        readOnly={readOnly}
                        onConfirm={() => setArchived(true)}
                      />
                    </span>
                  );
                  return row.kind === 'switch' ? (
                    <label className="settings-row" key={row.key}>
                      {copy}
                      {control}
                    </label>
                  ) : (
                    <div className="settings-row" key={row.key} data-disabled={row.kind === 'action' && row.disabled ? true : undefined}>
                      {copy}
                      {control}
                    </div>
                  );
                })}
              </div>
            )}

            {panel.invites && (
              <section className="settings-sub" aria-label="待处理的邀请">
                <div className="settings-subhead">
                  <h4 className="settings-subtitle">待处理的邀请</h4>
                  <p className="settings-subnote">接受后才会占席位；发出 72 小时后失效。</p>
                </div>
                <form className="row" onSubmit={event => {
                  event.preventDefault();
                  if (!email.trim() || readOnly || pending.some(item => item.email === email.trim().toLowerCase())) return;
                  setPending([...pending, { email: email.trim().toLowerCase(), role: '编辑者', note: '林知 · 本地邀请 · 等待接受' }]);
                  setEmail('');
                }}>
                  <input type="email" required value={email} disabled={readOnly} aria-label="邀请邮箱" placeholder="成员邮箱" className="input" onChange={event => setEmail(event.target.value)} />
                  <Button type="submit" data-size="sm" data-variant="primary" disabled={readOnly || !email.trim()}>邀请成员</Button>
                  {pending.some(item => item.email === email.trim().toLowerCase()) && <span role="status">邀请已存在</span>}
                </form>
                {pending.length > 0 ? (
                  <ul className="settings-invites">
                    {pending.map((invite) => (
                      <li className="settings-invite" key={invite.email}>
                        <span className="settings-copy">
                          <span className="settings-label">{invite.email}</span>
                          <span className="settings-note">{invite.note}</span>
                        </span>
                        <span className="settings-invite-end">
                          <span className="badge">{invite.role}</span>
                          <Button
                            data-size="sm"
                            data-variant="ghost"
                            disabled={readOnly}
                            aria-label={`撤回发给 ${invite.email} 的邀请`}
                            onClick={() => setPending((current) => current.filter((each) => each.email !== invite.email))}
                          >
                            撤回
                          </Button>
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="empty-state settings-empty">
                    <span className="empty-state-icon"><UserPlus trigger="auto" /></span>
                    <p className="empty-state-title">没有待处理的邀请</p>
                    <p className="empty-state-description">邀请一位成员后，这里会显示邮箱、角色和发出人，直到对方接受或过期。</p>
                    <div className="empty-state-actions">

                    </div>
                  </div>
                )}
              </section>
            )}
          </div>
        </div>

        {changed.length > 0 && (
          <div className="settings-bar">
            <p className="settings-bar-count" role="status">{changed.length} 处未保存</p>
            <div className="settings-bar-actions">
              <Button data-size="sm" onClick={() => setDraft(saved)}>放弃</Button>
              <Button data-size="sm" data-variant="primary" onClick={() => setSaved(draft)}>保存更改</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
