import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from '@ui-sdk/react/dialog';
import { Archive, X } from 'kubai-icons-react/line';

export const meta = {
  order: 4,
  label: '长内容',
  note: '正文长过一屏时只滚中间，标题和回答不跟着走；归档要等一会儿，按钮显示进行中。',
};

const projects = [
  { name: '设计系统', owner: '林知', budget: '48,000' },
  { name: '发布面板', owner: '陈默', budget: '96,000' },
  { name: '手册改版', owner: '周野', budget: '12,500' },
  { name: '移动端工作台', owner: '林知', budget: '48,000' },
  { name: '计费后台', owner: '陈默', budget: '96,000' },
  { name: '成员目录', owner: '吴桐', budget: '12,500' },
];

const carried = [
  { name: '分支 18 个', value: '最近提交 2026-11-12' },
  { name: '发布记录 42 条', value: '最近一次 2026-11-02' },
  { name: '审计日志 2,180 条', value: '保留 180 天' },
  { name: '评审截图 96 张', value: '1.2 GB' },
  { name: '外部邀请链接 4 个', value: '立即失效' },
  { name: '定时任务 2 个', value: '自动停用' },
  { name: '组件 128 个', value: '随项目归档' },
  { name: '主题 3 套', value: '随项目归档' },
];

const members = [
  { name: '林知 · 所有者', value: '保留只读' },
  { name: '陈默 · 可以发布', value: '保留只读' },
  { name: '周野 · 可以编辑', value: '保留只读' },
  { name: '吴桐 · 只读', value: '已离开，链接失效' },
];

export default function DialogLong() {
  return (
    <div className="stack">
      <div className="row">
        <Dialog pendingAnnouncement="正在归档">
          <DialogTrigger data-size="sm" data-variant="ghost">
            <Archive trigger="auto" />
            归档项目
          </DialogTrigger>
          <DialogBackdrop />
          <DialogContent>
            <DialogTitle>归档「发布面板」</DialogTitle>
            <div className="dialog-body" tabIndex={0}>
              <div className="stack">
                <p>归档会把「发布面板」写进只读快照。成员还能查看历史版本，但不能再提交改动，也不能发起新的发布。</p>
                <div className="stack">
                  {projects.map((project) => (
                    <div className="spread" key={project.name}>
                      <span>{project.name} · {project.owner}</span>
                      <span>{project.budget}</span>
                    </div>
                  ))}
                </div>
                <p>这 6 个项目会一起归档，其中 2 个还有没走完的评审。</p>
                <div className="stack">
                  {carried.map((item) => (
                    <div className="spread" key={item.name}>
                      <span>{item.name}</span>
                      <span>{item.value}</span>
                    </div>
                  ))}
                </div>
                <div className="stack">
                  {members.map((member) => (
                    <div className="spread" key={member.name}>
                      <span>{member.name}</span>
                      <span>{member.value}</span>
                    </div>
                  ))}
                </div>
                <p>归档后 30 天内可以从回收站恢复；超过 30 天，只有所有者能申请找回。</p>
              </div>
            </div>
            <div className="dialog-actions">
              <DialogClose>取消</DialogClose>
              <DialogClose
                data-variant="primary"
                value="archive"
                action={() => new Promise((done) => setTimeout(done, 1200))}
              >
                开始归档
              </DialogClose>
            </div>
            <DialogClose data-size="icon-sm" aria-label="关闭对话框">
              <X trigger="auto" />
            </DialogClose>
          </DialogContent>
        </Dialog>
      </div>
      <p className="field-hint">正文 16 行长过一屏：只滚动中间那一段，标题和两个回答留在原处。</p>
    </div>
  );
}
