import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from '@ui-sdk/react/progress';

export const meta = {
  order: 1,
  label: '进行中',
  note: '任务名和百分比同一行：数字靠右、等宽，跳数时标签不会左右晃。',
};

export default function ProgressUploading({
  progress = 64, indeterminate = false, showValue = true,
}: {
  progress?: 0 | 25 | 64 | 100;
  indeterminate?: boolean;
  showValue?: boolean;
}) {
  return (
    <Progress value={indeterminate ? null : progress} max={100}>
      <div className="spread">
        <ProgressLabel>上传设计资源</ProgressLabel>
        {showValue && !indeterminate && <ProgressValue />}
      </div>
      <ProgressTrack><ProgressIndicator /></ProgressTrack>
    </Progress>
  );
}
