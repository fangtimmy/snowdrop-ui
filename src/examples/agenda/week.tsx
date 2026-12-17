import { useState } from 'react';
import Agenda, { week } from '../../../templates/blocks/agenda';

export const meta = {
  order: 1,
  label: '一周',
  note: '拖动会议可按 15 分钟调整时间，也可以点开日程编辑日期和时段。',
};

export default function AgendaWeek({
  view = 'week', blockSize = 400,
}: {
  view?: 'week' | 'day';
  blockSize?: 400 | 520 | 640;
}) {
  const [events, setEvents] = useState(week);
  return <Agenda key={view} view={view} blockSize={blockSize} events={events} onEventsChange={setEvents} />;
}
