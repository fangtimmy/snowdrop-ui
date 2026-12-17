import ReleasePanel, { blocked, release } from '../../../templates/blocks/release-panel';

export const meta = {
  order: 1,
  label: '可发布',
  note: '三项检查全绿时，状态是「可发布」，底部「立即发布」才可用；阻塞项一栏空着也要说明它空着。',
};

export default function ReleasePanelReady({
  state = 'ready', hasBlockers = false,
}: {
  state?: 'ready' | 'loading';
  hasBlockers?: boolean;
}) {
  return <ReleasePanel state={state} release={hasBlockers ? blocked : release} />;
}
