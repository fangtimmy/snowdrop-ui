import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTitle, DialogTrigger } from '@ui-sdk/react/dialog';
import { Button } from '@ui-sdk/react/button';
import { Check } from 'kubai-icons-react/line';

export type StepperStatus = 'done' | 'current' | 'upcoming' | 'error';

export type StepperStep = {
  id: string;
  title: string;
  note?: string;
  status: StepperStatus;
  /** A step can offer one way forward, e.g. open the review that blocks it. */
  action?: string;
  detail?: string;
};

export const release: StepperStep[] = [
  { id: 's1', title: '需求确认', note: '11月10日 与林知确认范围', status: 'done' },
  { id: 's2', title: '设计评审', note: '还差两条无障碍意见', status: 'current', action: '查看评审', detail: '林知：补齐键盘操作说明。陈默：检查深色模式下禁用状态的对比度。' },
  { id: 's3', title: '灰度发布', note: '11月20日 放到 50%', status: 'upcoming' },
];

export const migration: StepperStep[] = [
  { id: 'm1', title: '数据导出', note: '11月10日 导出 4.2 万条账单', status: 'done' },
  { id: 'm2', title: '校验规则', note: '金额与币种逐条比对，差异 12 条', status: 'current', action: '查看差异', detail: '9 条记录缺少币种，3 条记录的小数位与原账单不一致。' },
  { id: 'm3', title: '切换读写', note: '3 个账单写入失败，检查连接串后重试。', status: 'error', action: '查看日志', detail: '11月12日 14:35 · 写入超时，已保留原始账单。重新连接后可重试。' },
  { id: 'm4', title: '回滚预案', note: '旧库保留只读 7 天', status: 'upcoming' },
];

const stateLabel: Record<StepperStatus, string> = {
  done: '已完成',
  current: '进行中',
  upcoming: '未开始',
  error: '出错',
};

/** The state is colour and a tick, neither of which a screen reader reads, so
    every step says its state in text before the title. */
function Mark({ status, index }: { status: StepperStatus; index: number }) {
  return (
    <span className="stepper-mark" aria-hidden="true">
      {status === 'done' ? <Check size={12} trigger="auto" /> : index + 1}
    </span>
  );
}

function Step({ step, index, last }: { step: StepperStep; index: number; last: boolean }) {
  return (
    <li
      className="stepper-step"
      data-status={step.status}
      aria-current={step.status === 'current' ? 'step' : undefined}
    >
      <Mark status={step.status} index={index} />
      {!last && <span className="stepper-line" aria-hidden="true" />}
      <div className="stepper-copy">
        <p className="stepper-title">
          <span className="visually-hidden">{stateLabel[step.status]}：</span>
          {step.title}
        </p>
        {step.note && <p className="stepper-note">{step.note}</p>}
        {step.action && (
          <Dialog>
            <DialogTrigger render={<Button className="stepper-action" data-size="sm" data-variant="ghost" />}>{step.action}</DialogTrigger>
            <DialogBackdrop />
            <DialogContent>
              <DialogTitle>{step.title}</DialogTitle>
              <p className="dialog-body">{step.detail ?? step.note}</p>
              <DialogClose>关闭</DialogClose>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </li>
  );
}

export default function Stepper({ steps = release, orientation = 'horizontal', label = '流程步骤' }: {
  steps?: StepperStep[];
  orientation?: 'horizontal' | 'vertical';
  /** The list's name: one page can describe two flows. */
  label?: string;
}) {
  return (
    <ol className="stepper" data-orientation={orientation} aria-label={label}>
      {steps.map((step, index) => (
        <Step key={step.id} step={step} index={index} last={index === steps.length - 1} />
      ))}
    </ol>
  );
}
