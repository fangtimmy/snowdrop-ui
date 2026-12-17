import { Rating, RatingItem } from '@ui-sdk/react/rating';
import { Star } from 'kubai-icons-react/line';
import { useState } from 'react';

export const meta = {
  order: 2,
  label: '打分',
  note: '能改的分是一组单选框：点第四颗星就是 4 分，方向键一档一档地挪。',
};

export default function RatingScore({
  readOnly = false, disabled = false,
}: { readOnly?: boolean; disabled?: boolean }) {
  const [score, setScore] = useState<number | null>(3);
  return (
    <div className="row">
      <Rating readOnly={readOnly} disabled={disabled} aria-label="给计费后台打分" value={score} onValueChange={setScore} name="score">
        <RatingItem><Star trigger="auto" /></RatingItem>
      </Rating>
      <output className="field-hint">{score === null ? '未评分' : score + ' / 5'}</output>
    </div>
  );
}
