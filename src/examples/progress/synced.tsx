import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from '@ui-sdk/react/progress';

export const meta = {
  order: 2,
  label: '已完成',
  note: '到值之后轨道自己换成成功色，不需要另加一个“完成”状态类。',
};

export default function ProgressSynced() {
  return (
    <Progress value={100} max={100}>
      <div className="spread">
        <ProgressLabel>同步成员</ProgressLabel>
        <ProgressValue />
      </div>
      <ProgressTrack><ProgressIndicator /></ProgressTrack>
    </Progress>
  );
}
