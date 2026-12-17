import { Rating, RatingItem } from '@ui-sdk/react/rating';
import { Star } from 'kubai-icons-react/line';
import type { CSSProperties } from 'react';

export const meta = {
  order: 4,
  label: '空态与锁定',
  note: '没打过分就是五颗空星，不填默认值；分数锁定后整组降透明度，仍可用读屏读到 3.5。',
};

const caption: CSSProperties = { color: 'var(--color-muted)', fontSize: 'var(--text-xs)' };

export default function RatingEmpty() {
  return (
    <div className="stack">
      <div className="row">
        <Rating aria-label="给发布评审打分">
          <RatingItem><Star trigger="auto" /></RatingItem>
        </Rating>
        <span style={caption}>还没打分。</span>
      </div>
      <div className="row">
        <Rating aria-label="发布评审得分" step={0.5} defaultValue={3.5} disabled>
          <RatingItem><Star trigger="auto" /></RatingItem>
        </Rating>
        <span style={caption}>3.5 / 5 · 评审已归档，分数锁定。</span>
      </div>
    </div>
  );
}
