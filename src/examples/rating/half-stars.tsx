import { Rating, RatingItem } from '@ui-sdk/react/rating';
import { Star } from 'kubai-icons-react/line';
import { useState } from 'react';

export const meta = {
  order: 3,
  label: '半星',
  note: 'step={0.5} 让每颗星分两半，3.5 分停在第四颗星的一半上。',
};

export default function RatingHalfStars() {
  const [score, setScore] = useState<number | null>(3.5);
  return (
    <div className="row">
      <Rating aria-label="给发布记录打分" step={0.5} value={score} onValueChange={setScore}>
        <RatingItem><Star trigger="auto" /></RatingItem>
      </Rating>
      <output className="field-hint">{score === null ? '未评分' : score + ' / 5'}</output>
    </div>
  );
}
