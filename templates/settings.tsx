import { useState, type FormEvent, type SyntheticEvent } from 'react';
import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar';
import { Button } from '@ui-sdk/react/button';
import {
  ChevronLeft,
  Bell,
  CreditCard,
  Info,
  LayoutGrid,
  Shield,
  UserRound,
  Users,
} from 'kubai-icons-react/line';

const nav = [
  { label: '账户', items: [{ label: '个人资料', icon: UserRound }, { label: '安全', icon: Shield }] },
  { label: '工作区', items: [{ label: '成员', icon: Users }, { label: '通知', icon: Bell, current: true }, { label: '计费', icon: CreditCard }] },
] as const;

const initialSettings = { desktop: true, digest: false, updates: true, workspace: 'Atlas Studio', timezone: 'asia' };
type Settings = typeof initialSettings;

export function SettingsTemplate() {
  const [saved, setSaved] = useState(initialSettings);
  const [draft, setDraft] = useState(initialSettings);
  const [result, setResult] = useState<'saved' | 'discarded' | null>(null);
  const dirty = (Object.keys(draft) as (keyof Settings)[]).some((key) => draft[key] !== saved[key]);

  function edit<K extends keyof Settings>(key: K, value: Settings[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
    setResult(null);
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!dirty) return;
    setSaved(draft);
    setResult('saved');
  }

  function discard(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setDraft(saved);
    setResult('discarded');
  }

  return (
    <div className="tpl tpl-settings">
      <div className="tpl-shell">
        <aside className="tpl-rail">
          <div className="tpl-brand">
            <span className="tpl-brand-mark"><LayoutGrid trigger="auto" /></span>
            Atlas
          </div>

          <nav className="tpl-nav" aria-label="设置">
            {nav.map((group) => (
              <div className="tpl-nav-group" key={group.label}>
                <p className="tpl-nav-label">{group.label}</p>
                {group.items.map((item) => {
                  const current = 'current' in item && item.current;
                  return (
                    <span key={item.label} className="tpl-nav-item" aria-current={current ? 'page' : undefined} data-placeholder={!current || undefined} title={current ? undefined : '预览中未接入'}>
                      <item.icon trigger="auto" />
                      {item.label}
                    </span>
                  );
                })}
              </div>
            ))}
          </nav>

          <div className="tpl-rail-foot">
            <span className="tpl-back" data-placeholder title="预览中未接入">
              <ChevronLeft trigger="auto" />
              返回工作台
            </span>
            <div className="tpl-user">
              <Avatar data-size="sm"><AvatarFallback>林</AvatarFallback></Avatar>
              <div className="tpl-user-copy">
                <span className="tpl-user-name">林知</span>
                <span className="tpl-user-meta">Atlas Studio</span>
              </div>
            </div>
          </div>
        </aside>

        {/* A scroll container is a keyboard surface: without a tab stop the panel is
            unreachable without a pointer, which axe reports as
            scrollable-region-focusable. Chromium's layout did not flag it here, but the
            region scrolls in every engine. */}
        <div className="tpl-main" tabIndex={0}>
          <header className="tpl-topbar">
            <span className="tpl-crumb">设置 / <strong>通知</strong></span>
            <span className="tpl-version">Atlas 2.4</span>
          </header>

          <div className="tpl-content">
            <div className="tpl-page-head">
              <div>
                <p className="tpl-eyebrow">工作区</p>
                <h1>通知</h1>
                <p>选择你希望收到哪些提醒，以及发送到哪里。</p>
              </div>
            </div>

            <form className="tpl-stack" onSubmit={save} onReset={discard}>
              <section className="panel">
                <div className="panel-head">
                  <div>
                    <h2 className="panel-title">提醒</h2>
                    <p className="panel-description">这些设置只影响你的账号。</p>
                  </div>
                </div>
                <div className="panel-body">
                  <div className="notice" data-tone="info">
                    <Info className="notice-icon" trigger="auto" />
                    <div className="notice-body">
                      <p className="notice-title">邮件发送到 lin@atlas.studio</p>
                      <p className="notice-description">可以在个人资料里修改接收地址。</p>
                    </div>
                  </div>

                  <div className="settings-list">
                    <label className="settings-row">
                      <span className="settings-copy">
                        <span className="field-label">桌面通知</span>
                        <span className="field-hint">被提及时在浏览器里提醒。</span>
                      </span>
                      <input className="switch" type="checkbox" role="switch" name="desktop" checked={draft.desktop} onChange={(event) => edit('desktop', event.target.checked)} />
                    </label>
                    <label className="settings-row">
                      <span className="settings-copy">
                        <span className="field-label">每周摘要</span>
                        <span className="field-hint">周一早上发送上周的活动。</span>
                      </span>
                      <input className="switch" type="checkbox" role="switch" name="digest" checked={draft.digest} onChange={(event) => edit('digest', event.target.checked)} />
                    </label>
                    <label className="settings-row">
                      <span className="settings-copy">
                        <span className="field-label">产品更新</span>
                        <span className="field-hint">每月一封，不发促销内容。</span>
                      </span>
                      <input className="switch" type="checkbox" role="switch" name="updates" checked={draft.updates} onChange={(event) => edit('updates', event.target.checked)} />
                    </label>
                  </div>
                </div>
              </section>

              <section className="panel">
                <div className="panel-head">
                  <div>
                    <h2 className="panel-title">工作区</h2>
                    <p className="panel-description">成员共享的名称和时区。</p>
                  </div>
                </div>
                <div className="panel-body">
                  <div className="tpl-field-grid">
                    <label className="field">
                      <span className="field-label">工作区名称</span>
                      <input className="input" name="workspace" value={draft.workspace} onChange={(event) => edit('workspace', event.target.value)} required />
                    </label>
                    <label className="field">
                      <span className="field-label">默认时区</span>
                      <select className="input" name="timezone" value={draft.timezone} onChange={(event) => edit('timezone', event.target.value)}>
                        <option value="asia">Asia / Shanghai</option>
                        <option value="europe">Europe / London</option>
                        <option value="america">America / New York</option>
                      </select>
                    </label>
                  </div>
                </div>
              </section>

              <div className="tpl-form-actions">
                <span className="tpl-status" data-saved={result === 'saved' || undefined} role="status">
                  {dirty ? '有未保存的更改。' : result === 'saved' ? '设置已保存。' : result === 'discarded' ? '已恢复上次保存的设置。' : '更改只保存到当前预览。'}
                </span>
                <Button type="reset" data-size="sm" data-variant="ghost" disabled={!dirty}>取消</Button>
                <Button type="submit" data-size="sm" data-variant="primary" disabled={!dirty}>保存更改</Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
