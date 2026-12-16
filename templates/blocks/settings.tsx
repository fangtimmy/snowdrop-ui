import { useState } from 'react';
import { Button } from '@ui-sdk/react/button';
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
import { Bell, Check, CreditCard, Plug, Users } from 'lucide-react';

/**
 * Settings: a section rail, one column of rows, and a bar that appears when the
 * draft differs from the saved copy.
 *
 * A row is a label, one line about it and one control, so a new setting is an
 * entry in `panels` rather than a new layout. The bar is a grid row, not an
 * overlay, so it can never cover the last setting; `save` is the only place the
 * draft becomes the saved value, which is what makes "放弃" a real undo.
 */

export type SettingsSection = 'notifications' | 'members' | 'billing' | 'integrations';

type Row = { key: string; label: string; note: string; disabled?: boolean } & (
  | { kind: 'switch' }
  | { kind: 'select'; options: string[] }
  | { kind: 'text'; placeholder: string }
  | { kind: 'action'; action: string }
);

type Panel = {
  id: SettingsSection;
  label: string;
  icon: typeof Bell;
  title: string;
  note: string;
  rows: Row[];
  /** Shown instead of the rows. */
  empty?: { title: string; note: string; action: string };
};

const initial: Record<string, string | boolean> = {
  desktop: true,
  digest: '工作日',
  quiet: '22:00 – 08:00',
  role: '编辑者',
  approval: false,
  plan: '团队套餐',
  renew: true,
  invoice: '设计系统工作室',
};

const panels: Panel[] = [
  {
    id: 'notifications',
    label: '通知',
    icon: Bell,
    title: '通知',
    note: '决定什么会来打扰你；工作区里每个人各自设置。',
    rows: [
      { key: 'desktop', label: '桌面通知', note: '有人在发布面板提到你时弹出。', kind: 'switch' },
      { key: 'digest', label: '每日摘要', note: '用邮件汇总前一天变更。', kind: 'select', options: ['工作日', '每天', '关闭'] },
      { key: 'quiet', label: '静默时段', note: '这段时间不发送通知。', kind: 'text', placeholder: '22:00 – 08:00' },
    ],
  },
  {
    id: 'members',
    label: '成员',
    icon: Users,
    title: '成员',
    note: '新成员加入工作区时的默认权限。',
    rows: [
      { key: 'role', label: '默认角色', note: '可以被改成只读或管理员。', kind: 'select', options: ['只读', '编辑者', '管理员'] },
      { key: 'approval', label: '邀请需要审批', note: '非所有者发的邀请要所有者确认。', kind: 'switch' },
      { key: 'seats', label: '成员上限', note: '已用 25 个席位，团队套餐到此为止。', kind: 'action', action: '申请扩容', disabled: true },
    ],
  },
  {
    id: 'billing',
    label: '计费',
    icon: CreditCard,
    title: '计费',
    note: '套餐、发票和本月的用量。',
    rows: [
      { key: 'plan', label: '套餐', note: '降级会在下个账期生效。', kind: 'select', options: ['团队套餐', '标准套餐', '按量付费'] },
      { key: 'renew', label: '自动续费', note: '余额不足时提前三天通知林知。', kind: 'switch' },
      { key: 'invoice', label: '发票抬头', note: '开票后不能再改；10 月账单 ¥1,284.00 已开。', kind: 'text', placeholder: '公司全称' },
    ],
  },
  {
    id: 'integrations',
    label: '集成',
    icon: Plug,
    title: '集成',
    note: '连接其它工具，把发布状态同步过去。',
    rows: [],
    empty: {
      title: '还没有连接任何集成',
      note: '连接 Slack 或 Figma 后，发布冻结和图标变更会同步到对应频道与文件。',
      action: '浏览集成目录',
    },
  },
];

function Control({ row, value, onChange }: {
  row: Row;
  value: string | boolean | undefined;
  onChange: (value: string | boolean) => void;
}) {
  if (row.kind === 'switch') {
    return (
      <Switch checked={value === true} onCheckedChange={onChange} disabled={row.disabled}>
        <SwitchThumb />
      </Switch>
    );
  }
  if (row.kind === 'select') {
    return (
      <Select value={String(value)} onValueChange={(next) => next && onChange(next)} name={row.key}>
        <SelectTrigger disabled={row.disabled}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {row.options.map((option) => (
            <SelectItem key={option} value={option}>
              {option}
              <SelectItemIndicator><Check aria-hidden="true" /></SelectItemIndicator>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    );
  }
  if (row.kind === 'text') {
    return (
      <Input
        value={String(value ?? '')}
        onValueChange={onChange}
        placeholder={row.placeholder}
        disabled={row.disabled}
        aria-label={row.label}
      />
    );
  }
  return <Button data-size="sm" disabled={row.disabled}>{row.action}</Button>;
}

export interface SettingsBlockProps {
  /** The section open on mount. */
  section?: SettingsSection;
  /** `page` keeps the rail; `panel` drops it for a settings drawer. */
  variant?: 'page' | 'panel';
}

export default function SettingsBlock({ section = 'notifications', variant = 'page' }: SettingsBlockProps) {
  const [open, setOpen] = useState<SettingsSection>(section);
  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState(initial);
  const panel = panels.find((item) => item.id === open) ?? panels[0]!;
  const changed = Object.keys(draft).filter((key) => draft[key] !== saved[key]);

  const edit = (key: string, value: string | boolean) => setDraft((current) => ({ ...current, [key]: value }));

  return (
    <div className="settings" data-variant={variant}>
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
                <item.icon aria-hidden="true" />
                {item.label}
              </button>
            ))}
          </nav>
        )}

        <div className="settings-body">
          <header className="settings-head">
            <h3 className="settings-title">{panel.title}</h3>
            <p className="settings-note">{panel.note}</p>
          </header>

          {panel.empty ? (
            <div className="empty-state">
              <span className="empty-state-icon"><Plug aria-hidden="true" /></span>
              <p className="empty-state-title">{panel.empty.title}</p>
              <p className="empty-state-description">{panel.empty.note}</p>
              <div className="empty-state-actions">
                <Button data-size="sm" data-variant="primary">{panel.empty.action}</Button>
              </div>
            </div>
          ) : (
            <div className="settings-list">
              {panel.rows.map((row) => {
                const copy = (
                  <span className="settings-copy">
                    <span className="settings-label">{row.label}</span>
                    <span className="settings-note">{row.note}</span>
                  </span>
                );
                const control = (
                  <span className="settings-control">
                    <Control row={row} value={draft[row.key]} onChange={(value) => edit(row.key, value)} />
                  </span>
                );
                return row.kind === 'switch' ? (
                  <label className="settings-row" key={row.key} data-disabled={row.disabled || undefined}>
                    {copy}
                    {control}
                  </label>
                ) : (
                  <div className="settings-row" key={row.key} data-disabled={row.disabled || undefined}>
                    {copy}
                    {control}
                  </div>
                );
              })}
            </div>
          )}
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
