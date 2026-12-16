import { Toggle, ToggleIcon } from '@ui-sdk/react/toggle';
import { Bell, Star } from 'lucide-react';
import type { CSSProperties } from 'react';

export const meta = {
  order: 1,
  label: '收藏',
  note: '按下就留在按下状态：底色是它的「开」，和键盘焦点不是一回事。',
};

const caption: CSSProperties = { color: 'var(--color-muted)', fontSize: 'var(--text-xs)' };

export default function ToggleFavourite() {
  return (
    <div className="row">
      <Toggle defaultPressed>
        <ToggleIcon><Star /></ToggleIcon>
        收藏
      </Toggle>
      <Toggle>
        <ToggleIcon><Bell /></ToggleIcon>
        有更新时提醒
      </Toggle>
      <span style={caption}>收藏的项目排在侧栏最前。</span>
    </div>
  );
}
