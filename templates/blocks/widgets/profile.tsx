import { Avatar, AvatarFallback, AvatarImage } from '@ui-sdk/react/avatar';
import { Toggle } from '@ui-sdk/react/toggle';
import { useState } from 'react';

export default function Profile({ people }: { people?: string[] }) {
  const [following, setFollowing] = useState(false);
  return (
    <div className="stack" style={{ justifyItems: 'center', gap: 'var(--space-2)' }}>
      <Avatar data-size="lg">
        <AvatarImage src={people?.[0] ?? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&h=160&fit=crop'} alt="" />
        <AvatarFallback>林</AvatarFallback>
      </Avatar>
      <div style={{ textAlign: 'center' }}>
        <strong>林知</strong>
        <div className="field-hint">产品设计师</div>
      </div>
      <Toggle data-size="sm" pressed={following} onPressedChange={setFollowing}>{following ? '已关注' : '关注'}</Toggle>
    </div>
  );
}
