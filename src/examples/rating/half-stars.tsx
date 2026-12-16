import { Rating, RatingItem } from '@ui-sdk/react/rating';
import { Star } from 'lucide-react';
import type { CSSProperties } from 'react';

export const meta = {
  order: 3,
  label: '半星',
  note: 'step={0.5} 让每颗星分两半，3.5 分停在第四颗星的一半上。',
};

const caption: CSSProperties = { color: 'var(--color-muted)', fontSize: 'var(--text-xs)' };

export default function RatingHalfStars() {
  return (
    <div className="row">
      <Rating aria-label="给发布记录打分" step={0.5} defaultValue={3.5}>
        <RatingItem><Star aria-hidden="true" /></RatingItem>
      </Rating>
      <span style={caption}>3.5 / 5 · 每颗星分两半。</span>
    </div>
  );
}
