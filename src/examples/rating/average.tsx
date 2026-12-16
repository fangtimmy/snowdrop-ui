import { Rating, RatingItem } from '@ui-sdk/react/rating';
import { Star } from 'lucide-react';
import type { CSSProperties } from 'react';

export const meta = {
  order: 1,
  label: '只读平均分',
  note: 'readOnly 时星星是一张图：4.2 分就填到 4.2，这张图对读屏的名字由 getValueLabel 给出。',
};

const score: CSSProperties = { fontSize: 'var(--text-sm)', fontWeight: 500, fontVariantNumeric: 'tabular-nums' };
const caption: CSSProperties = { color: 'var(--color-muted)', fontSize: 'var(--text-xs)' };

export default function RatingAverage() {
  return (
    <div className="row">
      <Rating value={4.2} readOnly getValueLabel={(value, max) => `平均 ${value} 分，满分 ${max} 分`}>
        <RatingItem><Star aria-hidden="true" /></RatingItem>
      </Rating>
      <span style={score}>4.2</span>
      <span style={caption}>128 条评价</span>
    </div>
  );
}
