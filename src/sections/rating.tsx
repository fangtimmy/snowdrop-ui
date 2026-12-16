import { Rating, RatingItem } from '@ui-sdk/react/rating';
import { Star } from 'lucide-react';
import type { CSSProperties } from 'react';
import { Demo, Snippet } from './parts';

/** The `rating` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'rating',
  group: '反馈与数据',
  order: 42,
  title: '评分',
  note: '星星是单选组：一颗实心星代表一分，能读也能改；只读时它把平均分画成一张图，带小数也照实填。',
};

const score: CSSProperties = { fontSize: 'var(--text-sm)', fontWeight: 500, fontVariantNumeric: 'tabular-nums' };
const hint: CSSProperties = { color: 'var(--color-muted)', fontSize: 'var(--text-xs)' };

export default function Demo_rating() {
  return (
    <>
          <Demo label="只读平均分">
            <div className="row">
              <Rating value={4.2} readOnly getValueLabel={(value, max) => `平均 ${value} 分，满分 ${max} 分`}>
                <RatingItem><Star aria-hidden="true" /></RatingItem>
              </Rating>
              <span style={score}>4.2</span>
              <span style={hint}>128 条评价</span>
            </div>
          </Demo>
          <Demo label="打分">
            <div className="row">
              <Rating aria-label="给计费后台打分" defaultValue={3} name="score">
                <RatingItem><Star aria-hidden="true" /></RatingItem>
              </Rating>
              <span style={hint}>3 / 5 · 点第四颗星改成 4 分，方向键微调。</span>
            </div>
          </Demo>
          <Demo label="半星">
            <div className="row">
              <Rating aria-label="给发布记录打分" step={0.5} defaultValue={3.5}>
                <RatingItem><Star aria-hidden="true" /></RatingItem>
              </Rating>
              <span style={hint}>3.5 / 5 · 每颗星分两半。</span>
            </div>
          </Demo>
          <Snippet code={`import { Rating, RatingItem } from "@ui-sdk/react/rating";

const Star = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 3l2.8 5.9 6.2.9-4.5 4.4 1.1 6.4L12 17.6 6.4 20.6l1.1-6.4L3 9.8l6.2-.9z" />
  </svg>
);

export const ServiceScore = () => (
  <Rating aria-label="给计费后台打分" defaultValue={4} name="score">
    <RatingItem><Star /></RatingItem>
  </Rating>
);`} />
        
    </>
  );
}
