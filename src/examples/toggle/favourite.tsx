import { Toggle, ToggleIcon } from '@ui-sdk/react/toggle';
import { Bell, Star } from 'kubai-icons-react/line';

export const meta = {
  order: 1,
  label: '收藏',
  note: '收藏的项目排在侧栏最前，提醒可以单独开启。',
};

export default function ToggleFavourite({
  size = 'md', showIcon = true, disabled = false,
}: {
  size?: 'md' | 'sm' | 'lg';
  showIcon?: boolean;
  disabled?: boolean;
}) {
  return (
    <div className="row">
      <Toggle data-size={size} disabled={disabled} defaultPressed>
        {showIcon && <ToggleIcon><Star trigger="auto" /></ToggleIcon>}
        收藏
      </Toggle>
      <Toggle data-size={size} disabled={disabled}>
        {showIcon && <ToggleIcon><Bell trigger="auto" /></ToggleIcon>}
        有更新时提醒
      </Toggle>
    </div>
  );
}
