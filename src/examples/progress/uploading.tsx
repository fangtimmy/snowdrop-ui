import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from '@ui-sdk/react/progress';

export const meta = {
  order: 1,
  label: '进行中',
  note: '任务名和百分比同一行：数字靠右、等宽，跳数时标签不会左右晃。',
};

export default function ProgressUploading() {
  return (
    <Progress value={64} max={100}>
      <div className="spread">
        <ProgressLabel>上传设计资源</ProgressLabel>
        <ProgressValue />
      </div>
      <ProgressTrack><ProgressIndicator /></ProgressTrack>
    </Progress>
  );
}
