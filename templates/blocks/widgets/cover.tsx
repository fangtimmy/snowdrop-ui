import { useState } from 'react';
import { Avatar, AvatarImage, AvatarFallback } from '@ui-sdk/react/avatar';
import { Button } from '@ui-sdk/react/button';
import { Toggle } from '@ui-sdk/react/toggle';
import { Bookmark } from 'kubai-icons-react/line';

const portraits = ['1534528741775-53994a69daeb', '1500648767791-00dcc994a43e', '1506794778202-cad84cf45f1d']
  .map((id) => 'https://images.unsplash.com/photo-' + id + '?fit=crop&w=160&h=160&crop=faces');

export default function Cover({
  cover = 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?fit=crop&w=880&h=420',
  people = portraits,
}: { cover?: string; people?: string[] }) {
  const [joined, setJoined] = useState(false);
  return (
    <div className="stack" style={{ gap: 'var(--space-4)' }}>
      <img src={cover} alt="雪山与山谷" draggable={false}
        style={{ width: '100%', aspectRatio: '1.65', objectFit: 'cover', borderRadius: 'var(--radius-control)' }} />
      <div className="spread">
        <div className="stack" style={{ gap: 'var(--space-1)' }}>
          <strong style={{ fontSize: 'var(--text-xl)' }}>设计系统 · 冬季共创</strong>
          <span className="field-hint">11 月 12 日 · 14:00 – 16:00</span>
        </div>
        <Toggle data-size="icon-sm" aria-label="收藏活动"><Bookmark trigger="auto" /></Toggle>
      </div>
      <div className="spread">
        <div className="row">
          <div className="avatar-group">
            {['林知', '陈默', '周野'].map((name, index) => (
              <Avatar data-size="sm" key={name}>
                <AvatarImage src={people[index]} alt={name} />
                <AvatarFallback>{name[0]}</AvatarFallback>
              </Avatar>
            ))}
          </div>
          <span className="field-hint">{joined ? 13 : 12} 人参加</span>
        </div>
        <Button data-variant={joined ? 'secondary' : 'primary'} aria-pressed={joined} onClick={() => setJoined(!joined)}>
          {joined ? '已报名' : '参加活动'}
        </Button>
      </div>
    </div>
  );
}
