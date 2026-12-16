import { createRoot } from 'react-dom/client';
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@ui-sdk/react/dialog';
import { X } from 'lucide-react';

// The same copy as `scripts/compare/hero/dialog.jsx`. The view picks the short
// question or the long body; the long one is the scrollable `.dialog-body`.
const view = location.pathname.slice(1);

const projects = [
  ['设计系统', '林知', '48,000'],
  ['发布面板', '陈默', '96,000'],
  ['手册改版', '周野', '12,500'],
  ['移动端工作台', '林知', '48,000'],
  ['计费后台', '陈默', '96,000'],
  ['成员目录', '吴桐', '12,500'],
];

const copy = {
  short: {
    trigger: '删除项目',
    title: '删除「设计系统」？',
    heading: '项目会移入回收站，30 天后永久删除。此操作无法撤销。',
    cancel: '取消',
    confirm: '确认删除',
  },
  long: {
    trigger: '归档项目',
    title: '归档「发布面板」',
    cancel: '取消',
    confirm: '开始归档',
  },
};

const paragraph = { margin: 0 };
const list = { margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: 6 };
const row = { display: 'flex', justifyContent: 'space-between', gap: 12 };

function LongBody() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <p style={paragraph}>
        归档会把「发布面板」写进只读快照。成员还能查看历史版本，但不能再提交改动、也不能发起新的发布。
      </p>
      <ul style={list}>
        {projects.map(([name, owner, budget]) => (
          <li key={name} style={row}>
            <span>{name} · {owner}</span>
            <span>{budget}</span>
          </li>
        ))}
      </ul>
      <p style={paragraph}>这 6 个项目会一起归档，其中 2 个还有没走完的评审。</p>
      <ul style={list}>
        <li style={row}><span>分支、发布记录和审计日志</span><span>一起归档</span></li>
        <li style={row}><span>48 位成员</span><span>保留只读</span></li>
        <li style={row}><span>外部协作者的邀请链接</span><span>立即失效</span></li>
        <li style={row}><span>2026-11-12 之后的新评论</span><span>一并冻结</span></li>
      </ul>
      <p style={paragraph}>归档后 30 天内可以从回收站恢复；超过 30 天，只有所有者能申请找回。</p>
    </div>
  );
}

const text = copy[view];

createRoot(document.querySelector('main')).render(
  <div>
  <Dialog>
    <DialogTrigger>{text.trigger}</DialogTrigger>
    <DialogBackdrop />
    <DialogContent>
      <DialogTitle>{text.title}</DialogTitle>
      {view === 'long' ? <div className="dialog-body" tabIndex={0}><LongBody /></div> : <DialogDescription>{text.heading}</DialogDescription>}
      <div className="dialog-actions">
        <DialogClose>{text.cancel}</DialogClose>
        <DialogClose data-variant={view === 'long' ? 'primary' : 'danger'}>{text.confirm}</DialogClose>
      </div>
      <DialogClose data-size="icon-sm" aria-label="关闭对话框">
        <X aria-hidden="true" />
      </DialogClose>
    </DialogContent>
  </Dialog>
  </div>,
);
