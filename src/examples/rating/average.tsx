import { Rating, RatingItem } from '@ui-sdk/react/rating';
import { Star } from 'kubai-icons-react/line';
import type { CSSProperties } from 'react';

export const meta = {
  order: 1,
  label: '只读平均分',
  note: '只读评分按实际分数填充星星，同时向屏幕阅读器提供读数。',
};

const score: CSSProperties = { fontSize: 'var(--text-sm)', fontWeight: 500, fontVariantNumeric: 'tabular-nums' };
const caption: CSSProperties = { color: 'var(--color-muted)', fontSize: 'var(--text-xs)' };

export default function RatingAverage({
  value = 4.2, showCount = true,
}: {
  value?: 0 | 2.5 | 4.2 | 5;
  showCount?: boolean;
}) {
  return (
    <div className="row">
      <Rating value={value} readOnly getValueLabel={(value, max) => `平均 ${value} 分，满分 ${max} 分`}>
        <RatingItem><Star trigger="auto" /></RatingItem>
      </Rating>
      <span style={score}>{value}</span>
      {showCount && <span style={caption}>128 条评价</span>}
    </div>
  );
}
