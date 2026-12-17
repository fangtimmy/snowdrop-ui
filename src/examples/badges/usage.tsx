export const meta = {
  order: 0,
  label: '用法',
  note: '用外观控制强调程度，用语义色区分项目状态。',
};

const status = {
  neutral: '草稿', accent: '进行中', success: '已发布', warning: '有风险', danger: '已失败', info: '待审核',
};

export default function StatusBadge({
  variant = 'soft', tone = 'success',
}: {
  variant?: 'soft' | 'solid' | 'outline' | 'ghost';
  tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info';
}) {
  return (
    <span className="badge" data-variant={variant} data-tone={tone === 'neutral' ? undefined : tone}>
      {status[tone]}
    </span>
  );
}
