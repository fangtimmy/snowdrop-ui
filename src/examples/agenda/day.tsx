import Agenda, { focus } from '../../../templates/blocks/agenda';

export const meta = {
  order: 2,
  label: '重叠',
  note: '同一天里 10:00 和 10:30 两场评审压在一起，各占半列并排；90 分钟的时段第二行给出负责人和地点，吴桐的走查已拒绝，压暗并划掉。',
};

export default function AgendaDay() {
  return <Agenda view="day" date="2026-11-12" defaultEvents={focus} blockSize={520} />;
}
