import { useState } from 'react';
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTitle, DialogTrigger } from '@ui-sdk/react/dialog';
import { Button } from '@ui-sdk/react/button';
import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from '@ui-sdk/react/meter';
import { Check, Clock, X } from 'kubai-icons-react/line';

/**
 * Release panel: the page a version is signed off on.
 *
 * Copy this file. It needs `styles/compositions/release-panel.css` and nothing
 * else from the handbook.
 *
 * The four regions are the four questions a release asks, in the order it asks
 * them: are the checks green, how far has the grey rollout gone, what changed,
 * and what still blocks it. The blockers are data, not a variant — the status
 * badge, the footer sentence and the disabled primary action all read the same
 * array, so a page cannot say "可发布" while an issue is still open.
 * `state="loading"` keeps the frame and gives each list its own height in
 * placeholder bars.
 */

export type ReleaseCheck = {
  id: string;
  label: string;
  /** What was run or read, in one line. */
  detail: string;
  /** The state word beside the mark: 通过 / 未通过 / 等待. */
  state: 'pass' | 'fail' | 'wait';
};

export type ReleaseChange = {
  id: string;
  kind: 'added' | 'fixed' | 'breaking';
  text: string;
};

export type ReleaseBlocker = {
  id: string;
  title: string;
  /** The tracker id, shown as the link into the issue. */
  issue: string;
  owner: string;
  date: string;
  /** The owner has left; the name stays, faint, and the row's action is disabled. */
  departed?: boolean;
  action?: { label: string; disabled?: boolean; reason?: string };
};

export type Release = {
  version: string;
  project: string;
  window: string;
  checks: ReleaseCheck[];
  changes: ReleaseChange[];
  /** Grey rollout: the share of workspaces on this version, and the count under it. */
  rollout: { percent: number; workspaces: string; note: string; tone?: 'warning' };
  blockers: ReleaseBlocker[];
};

const changes: ReleaseChange[] = [
  { id: 'added', kind: 'added', text: '灰度可以按工作区暂停。' },
  { id: 'fixed', kind: 'fixed', text: '跨月日期区间少算一天。' },
  { id: 'breaking', kind: 'breaking', text: 'Meter 的 value 改为必填。' },
];

/** 2.4.0 as it stands at 13:40 on 2026-11-12: every check green, nothing open. */
export const release: Release = {
  version: '2.4.0',
  project: '发布面板',
  window: '2026-11-12 14:00 发布窗口 · 林知 准备',
  checks: [
    { id: 'tests', label: '测试', detail: '1,284 个用例通过', state: 'pass' },
    { id: 'review', label: '评审', detail: '林知 与 周野 已通过', state: 'pass' },
    { id: 'rollout', label: '灰度', detail: '3 个工作区跑了 6 小时', state: 'pass' },
  ],
  changes,
  rollout: {
    percent: 50,
    workspaces: '3 / 6 工作区',
    note: '12 位成员已经在用 2.4.0，没有报错。',
  },
  blockers: [],
};

/** The same window, with the review sent back: two issues, one owner departed. */
export const blocked: Release = {
  version: '2.4.0',
  project: '发布面板',
  window: '2026-11-12 14:00 发布窗口 · 林知 准备',
  checks: [
    { id: 'tests', label: '测试', detail: '1,284 个用例通过', state: 'pass' },
    { id: 'review', label: '评审', detail: '陈默：空状态缺新建入口', state: 'fail' },
    { id: 'rollout', label: '灰度', detail: '停在 25%，等评审通过', state: 'wait' },
  ],
  changes,
  rollout: {
    percent: 25,
    workspaces: '2 / 6 工作区',
    tone: 'warning',
    note: '评审通过后从 25% 继续，暂停期间不新增工作区。',
  },
  blockers: [
    {
      id: 'empty-state',
      title: '空状态没有新建入口，灰度工作区点到空白页',
      issue: '#482',
      owner: '陈默',
      date: '2026-11-12',
      action: { label: '查看问题' },
    },
    {
      id: 'approver',
      title: '移动端工作台的发布审批人还是吴桐',
      issue: '#471',
      owner: '吴桐',
      date: '2026-11-12',
      departed: true,
      action: { label: '通知审批人', disabled: true, reason: '吴桐 已离职，先在成员目录重新指派审批人。' },
    },
  ],
};

const KIND: Record<ReleaseChange['kind'], { label: string; tone?: 'accent' | 'danger' }> = {
  added: { label: '新增', tone: 'accent' },
  fixed: { label: '修复' },
  breaking: { label: '破坏性', tone: 'danger' },
};

const MARK = { pass: Check, fail: X, wait: Clock } as const;

const STATE_WORD = { pass: '通过', fail: '未通过', wait: '等待' } as const;

export interface ReleasePanelProps {
  /** The version on the page; the default is `release`, ready to ship. */
  release?: Release;
  /** `loading` keeps the frame and replaces every list with placeholder rows. */
  state?: 'ready' | 'loading';
}

export default function ReleasePanel({ release: page = release, state = 'ready' }: ReleasePanelProps) {
  const [result, setResult] = useState('');
  const [schedule, setSchedule] = useState('');
  const [confirm, setConfirm] = useState(false);
  const released = result === '已发布';
  const loading = state === 'loading';
  const passed = page.checks.filter((check) => check.state === 'pass').length;
  const failed = page.checks.filter((check) => check.state === 'fail').length;
  const open = page.blockers.length;

  const status = loading ? '读取中' : open > 0 ? '被阻塞' : result || '可发布';
  const tone = loading ? undefined : open > 0 ? 'danger' : 'success';
  const summary = loading
    ? '正在读取发布检查'
    : open > 0
      ? `${failed} 项检查未通过，${open} 项阻塞`
      : '全部检查通过';
  const footnote = loading
    ? '正在读取 2.4.0 的发布检查…'
    : open > 0
      ? '阻塞项解决后，「立即发布」才会可用。'
      : '发布后 30 分钟内可以回滚到 2.3.7。';

  return (
    <div className="release-panel" aria-busy={loading || undefined}>
      <header className="release-panel-head">
        <div className="release-panel-heading">
          <h3 className="release-panel-title">
            版本 <span className="release-panel-version">{page.version}</span>
          </h3>
          <p className="release-panel-window">{page.project} · {page.window}</p>
        </div>
        <div className="release-panel-status">
          <span className="badge" data-tone={tone} data-variant="outline">{status}</span>
          <span className="release-panel-status-note">{released ? '本地演示已完成' : schedule || summary}</span>
        </div>
      </header>

      <div className="release-panel-body">
        <section className="release-panel-section release-panel-checks" aria-label="发布检查">
          <div className="release-panel-section-head">
            <h4 className="release-panel-section-title">发布检查</h4>
            <span className="release-panel-section-meta">
              {loading ? '——' : `${passed} / ${page.checks.length} 通过`}
            </span>
          </div>
          {loading ? (
            // The placeholder count is the default page's: three checks, three
            // changes, two blockers. Bars are decorative; the panel is `aria-busy`.
            <div aria-hidden="true">
              {[0, 1, 2].map((key) => (
                <div className="release-panel-skeleton" key={key}><span /><span /></div>
              ))}
            </div>
          ) : (
            <ul className="release-panel-list">
              {page.checks.map((check) => {
                const Mark = MARK[check.state];
                return (
                  <li className="release-panel-check" data-state={check.state} key={check.id}>
                    <span className="release-panel-mark" aria-hidden="true"><Mark trigger="auto" /></span>
                    <span className="release-panel-check-copy">
                      <span className="release-panel-check-label">{check.label}</span>
                      <span className="release-panel-check-detail" title={check.detail}>{check.detail}</span>
                    </span>
                    <span className="release-panel-check-meta">{STATE_WORD[check.state]}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className="release-panel-section release-panel-rollout" aria-label="灰度发布">
          <div className="release-panel-section-head">
            <h4 className="release-panel-section-title">灰度发布</h4>
            <span className="release-panel-section-meta">{loading ? '——' : page.rollout.workspaces}</span>
          </div>
          {loading ? (
            <p className="release-panel-quiet">正在读取灰度数据…</p>
          ) : (
            <>
              <Meter
                value={page.rollout.percent}
                data-tone={page.rollout.tone}
                getValueLabel={(value) => `灰度已覆盖 ${value}% 的工作区`}
              >
                <MeterLabel>灰度覆盖</MeterLabel>
                <MeterValue>{page.rollout.percent}%</MeterValue>
                <MeterTrack><MeterIndicator /></MeterTrack>
              </Meter>
              <p className="release-panel-rollout-note">{page.rollout.note}</p>
            </>
          )}
        </section>

        <section className="release-panel-section release-panel-changes" aria-label="变更">
          <div className="release-panel-section-head">
            <h4 className="release-panel-section-title">变更</h4>
            <span className="release-panel-section-meta">
              {loading ? '——' : `${page.changes.length} 条`}
            </span>
          </div>
          {loading ? (
            <div aria-hidden="true">
              {[0, 1, 2].map((key) => (
                <div className="release-panel-skeleton" key={key}><span /><span /></div>
              ))}
            </div>
          ) : (
            <ul className="release-panel-list">
              {page.changes.map((change) => (
                <li className="release-panel-change" key={change.id}>
                  <span className="badge" data-tone={KIND[change.kind].tone} data-variant="outline">
                    {KIND[change.kind].label}
                  </span>
                  <span className="release-panel-change-text">{change.text}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="release-panel-section release-panel-blockers" aria-label="阻塞项">
          <div className="release-panel-section-head">
            <h4 className="release-panel-section-title">阻塞项</h4>
            <span className="release-panel-section-meta">{loading ? '——' : `${open} 项`}</span>
          </div>
          {loading ? (
            <div aria-hidden="true">
              {[0, 1].map((key) => (
                <div className="release-panel-skeleton" key={key}><span /><span /></div>
              ))}
            </div>
          ) : page.blockers.length === 0 ? (
            <p className="release-panel-quiet">没有阻塞项，可以按 14:00 的窗口发布。</p>
          ) : (
            <ul className="release-panel-list">
              {page.blockers.map((blocker) => (
                <li id={blocker.issue.slice(1)} className="release-panel-blocker" key={blocker.id}>
                  <div className="release-panel-blocker-copy">
                    <p className="release-panel-blocker-title">{blocker.title}</p>
                    <p className="release-panel-blocker-meta">
                      <a className="release-panel-issue" href={blocker.issue}>{blocker.issue}</a>
                      <span className="release-panel-blocker-owner" data-left={blocker.departed || undefined}>
                        {blocker.owner}{blocker.departed ? ' · 已离职' : ''}
                      </span>
                      <span className="release-panel-blocker-date">{blocker.date}</span>
                    </p>
                  </div>
                  {blocker.action && (
                    <Button
                      data-size="sm"
                      data-variant="ghost"
                      disabled={blocker.action.disabled}
                      onClick={() => document.getElementById(blocker.issue.slice(1))?.scrollIntoView({ block: 'center' })}
                      title={blocker.action.reason}
                    >
                      {blocker.action.label}
                    </Button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <footer className="release-panel-foot">
        <p className="release-panel-foot-note" role="status">{result ? result + (schedule ? ' · ' + schedule : '') : footnote}</p>
        <div className="release-panel-actions">
          <Button data-size="sm" disabled={loading || released || result === '已取消'} onClick={() => { setResult('已取消'); setSchedule(''); }}>取消发布</Button>
          <Dialog open={confirm} onOpenChange={setConfirm}>
            <DialogTrigger render={<Button data-size="sm" disabled={loading || released} />}>安排发布</DialogTrigger>
            <DialogBackdrop />
            <DialogContent>
              <DialogTitle>安排发布 · 本地演示</DialogTitle>
              <form className="dialog-body stack" onSubmit={event => {
                event.preventDefault();
                setSchedule(String(new FormData(event.currentTarget).get('time')).replace('T', ' '));
                setResult('已安排'); setConfirm(false);
              }}>
                <label className="field">发布时间<input className="input" type="datetime-local" name="time" defaultValue={schedule.replace(' ', 'T')} required /></label>
                {open > 0 && <span>当前仍有阻塞项，排期不会解除阻塞。</span>}
                <Button type="submit" data-variant="primary">保存排期</Button>
                <DialogClose type="button">返回</DialogClose>
              </form>
            </DialogContent>
          </Dialog>
          <Button data-size="sm" data-variant="primary" disabled={loading || open > 0 || released} onClick={() => { setResult('已发布'); setSchedule(''); }}>立即发布</Button>
        </div>
      </footer>
    </div>
  );
}
