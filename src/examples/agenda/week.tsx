import Agenda from '../../../templates/blocks/agenda';

export const meta = {
  order: 1,
  label: '一周',
  note: '2026-11-12 所在的一周：时间槽按开始和时长安放日程，全天的进顶部条，10:24 的当前时间线落在周四；周二 15:00 的 1:1 已拒绝，压暗并划掉。',
};

export default function AgendaWeek() {
  return <Agenda blockSize={400} />;
}
