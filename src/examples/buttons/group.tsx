import { useState } from 'react';
import { Button } from '@ui-sdk/react/button';
import { ChevronLeft, ChevronRight } from 'kubai-icons-react/line';

export const meta = {
  order: 4,
  label: '连续操作',
  note: '上周、今天、下周是三个独立动作；到达排期边界后，仅禁用对应方向。',
};

const weeks = ['11 月 2 日 — 8 日', '11 月 9 日 — 15 日', '11 月 16 日 — 22 日'];

export default function ButtonGroup() {
  const [week, setWeek] = useState(1);
  return (
    <div className="row">
      <div className="button-group" role="group" aria-label="发布排期">
        <Button data-size="icon" aria-label="上周" disabled={week === 0} onClick={() => setWeek(week - 1)}>
          <ChevronLeft trigger="auto" />
        </Button>
        <Button onClick={() => setWeek(1)}>今天</Button>
        <Button data-size="icon" aria-label="下周" disabled={week === weeks.length - 1} onClick={() => setWeek(week + 1)}>
          <ChevronRight trigger="auto" />
        </Button>
      </div>
      <output className="field-hint">{weeks[week]}</output>
    </div>
  );
}
