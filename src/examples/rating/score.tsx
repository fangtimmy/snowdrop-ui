import { Rating, RatingItem } from '@ui-sdk/react/rating';
import { Star } from 'lucide-react';
import type { CSSProperties } from 'react';

export const meta = {
  order: 2,
  label: '打分',
  note: '能改的分是一组单选框：点第四颗星就是 4 分，方向键一档一档地挪。',
};

const caption: CSSProperties = { color: 'var(--color-muted)', fontSize: 'var(--text-xs)' };

export default function RatingScore() {
  return (
    <div className="row">
      <Rating aria-label="给计费后台打分" defaultValue={3} name="score">
        <RatingItem><Star aria-hidden="true" /></RatingItem>
      </Rating>
      <span style={caption}>3 / 5 · 点第四颗星改成 4 分，方向键微调。</span>
    </div>
  );
}
