import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from '@ui-sdk/react/progress';

export const meta = {
  order: 3,
  label: '环形与未知',
  note: '有值时显示进度；未知时保留任务名称，环形呈现为加载圈。',
};

export default function ProgressReleaseRing({ size = 'lg' }: { size?: 'sm' | 'md' | 'lg' }) {
  return (
    <div className="stack">
      <Progress value={72} data-shape="circle" data-size={size}>
        <ProgressTrack><ProgressIndicator /></ProgressTrack>
        <ProgressLabel>预览构建</ProgressLabel>
        <ProgressValue />
      </Progress>

      <Progress value={null} data-shape="circle" data-size={size}>
        <ProgressTrack><ProgressIndicator /></ProgressTrack>
        <ProgressLabel>正在连接运行环境</ProgressLabel>
      </Progress>

      <Progress value={null} aria-label="正在同步成员权限">
        <ProgressTrack><ProgressIndicator /></ProgressTrack>
      </Progress>
    </div>
  );
}
