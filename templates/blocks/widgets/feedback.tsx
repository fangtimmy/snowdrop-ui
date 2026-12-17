import { Rating, RatingItem } from '@ui-sdk/react/rating';
import { Star } from 'kubai-icons-react/line';
import { useState } from 'react';

export default function Feedback() {
  const [value, setValue] = useState<number | null>(4);
  return (
    <div className="stack" style={{ justifyItems: 'center' }}>
      <strong>使用体验</strong>
      <Rating aria-label="使用体验" value={value} onValueChange={setValue}>
        <RatingItem><Star trigger="auto" /></RatingItem>
      </Rating>
      <output className="field-hint">{['点击评分', '很差', '较差', '一般', '满意', '非常满意'][value ?? 0]}</output>
    </div>
  );
}
