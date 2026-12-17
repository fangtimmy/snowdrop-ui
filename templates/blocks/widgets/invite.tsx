import { useState } from 'react';
import { Button } from '@ui-sdk/react/button';
import { Input } from '@ui-sdk/react/input';
import { UserPlus } from 'kubai-icons-react/line';

export default function Invite() {
  const [invited, setInvited] = useState('');
  return (
    <form className="stack" onSubmit={(e) => {
      e.preventDefault();
      setInvited(String(new FormData(e.currentTarget).get('email')));
      e.currentTarget.reset();
    }}>
      <strong className="row"><UserPlus size={18} trigger="auto" />邀请成员</strong>
      <div className="spread">
        <Input name="email" type="email" required placeholder="name@example.com" aria-label="成员邮箱" />
        <Button data-variant="primary" type="submit">邀请</Button>
      </div>
      <span className="field-hint" role="status" style={{ overflowWrap: 'anywhere' }}>
        {invited ? invited + ' · 待接受' : '新成员默认拥有查看权限。'}
      </span>
    </form>
  );
}
