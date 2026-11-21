import { useState, type FormEvent } from 'react';
import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar';
import { Button } from '@ui-sdk/react/button';
import { ArrowLeft, Bell, CreditCard, Info, LayoutGrid, Shield, UserRound, Users } from 'lucide-react';

const nav = [
  { label: '账户', items: [{ label: '个人资料', icon: UserRound }, { label: '安全', icon: Shield }] },
  { label: '工作区', items: [{ label: '成员', icon: Users }, { label: '通知', icon: Bell, current: true }, { label: '计费', icon: CreditCard }] },
] as const;

export function SettingsTemplate() {
  const [saved, setSaved] = useState(false);

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(true);
  }

  return (
    <div className="tpl tpl-settings">
      <div className="tpl-shell">
        <aside className="tpl-rail">
          <div className="tpl-brand">
            <span className="tpl-brand-mark"><LayoutGrid aria-hidden="true" /></span>
            Atlas
          </div>

          <nav className="tpl-nav" aria-label="设置">
            {nav.map((group) => (
              <div className="tpl-nav-group" key={group.label}>
                <p className="tpl-nav-label">{group.label}</p>
                {group.items.map((item) => (
                  <a
                    key={item.label}
                    href="#templates"
                    aria-current={'current' in item && item.current ? 'page' : undefined}
                    onClick={(event) => event.preventDefault()}
                  >
                    <item.icon aria-hidden="true" />
                    {item.label}
                  </a>
                ))}
              </div>
            ))}
          </nav>

          <div className="tpl-rail-foot">
            <a className="tpl-back" href="#templates" onClick={(event) => event.preventDefault()}>
              <ArrowLeft aria-hidden="true" />
              返回工作台
            </a>
            <div className="tpl-user">
              <Avatar data-size="sm"><AvatarFallback>林</AvatarFallback></Avatar>
              <div className="tpl-user-copy">
                <span className="tpl-user-name">林知</span>
                <span className="tpl-user-meta">Atlas Studio</span>
              </div>
            </div>
          </div>
        </aside>

        <div className="tpl-main">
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

            <form className="tpl-stack" onSubmit={save} onReset={() => setSaved(false)}>
              <section className="panel">
                <div className="panel-head">
                  <div>
                    <h2 className="panel-title">提醒</h2>
                    <p className="panel-description">这些设置只影响你的账号。</p>
                  </div>
                </div>
                <div className="panel-body">
                  <div className="notice" data-tone="info">
                    <Info className="notice-icon" aria-hidden="true" />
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
                      <input className="switch" type="checkbox" role="switch" defaultChecked />
                    </label>
                    <label className="settings-row">
                      <span className="settings-copy">
                        <span className="field-label">每周摘要</span>
                        <span className="field-hint">周一早上发送上周的活动。</span>
                      </span>
                      <input className="switch" type="checkbox" role="switch" />
                    </label>
                    <label className="settings-row">
                      <span className="settings-copy">
                        <span className="field-label">产品更新</span>
                        <span className="field-hint">每月一封，不发促销内容。</span>
                      </span>
                      <input className="switch" type="checkbox" role="switch" defaultChecked />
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
                      <input className="input" name="workspace" defaultValue="Atlas Studio" />
                    </label>
                    <label className="field">
                      <span className="field-label">默认时区</span>
                      <select className="input" name="timezone" defaultValue="asia">
                        <option value="asia">Asia / Shanghai</option>
                        <option value="europe">Europe / London</option>
                        <option value="america">America / New York</option>
                      </select>
                    </label>
                  </div>
                </div>
              </section>

              <div className="tpl-form-actions">
                <span className="tpl-status" data-saved={saved || undefined} role="status">
                  {saved ? '设置已保存。' : '更改会立即应用到所有成员。'}
                </span>
                <Button type="reset" data-size="sm" data-variant="ghost">取消</Button>
                <Button type="submit" data-size="sm" data-variant="primary">保存更改</Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
