import Agenda from '../../../templates/blocks/agenda';

export const meta = {
  order: 3,
  label: '空日',
  note: '11 月 15 日没有任何安排：网格、时间槽和全天条都留在原位，中间给一句为什么空着和一个新建入口。',
};

export default function AgendaEmpty() {
  return <Agenda view="day" date="2026-11-15" defaultEvents={[]} blockSize={400} />;
}
