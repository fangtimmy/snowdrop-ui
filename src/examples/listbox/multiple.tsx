import {
  Listbox,
  ListboxItem,
  ListboxItemIcon,
  ListboxItemIndicator,
} from '@ui-sdk/react/listbox';
import { AtSign, Check, MessageSquare, Receipt, ShieldCheck } from 'kubai-icons-react/line';
import type { CSSProperties } from 'react';

export const meta = {
  order: 2,
  label: '多选与勾选',
  note: 'multiple + activation="automatic" 让一次点击就切换；按住 Shift 选一段，Ctrl 或 ⌘ 加一个。',
};

const frame: CSSProperties = { maxInlineSize: '320px' };
const caption: CSSProperties = { color: 'var(--color-muted)', fontSize: 'var(--text-xs)' };

export default function ListboxMultiple() {
  return (
    <div className="stack" style={frame}>
      <span className="listbox-label" id="listbox-email-label">邮件通知范围</span>
      <Listbox
        multiple
        activation="automatic"
        aria-labelledby="listbox-email-label"
        defaultValue={['comments', 'mentions']}
      >
        <ListboxItem value="comments">
          <ListboxItemIcon><MessageSquare trigger="auto" /></ListboxItemIcon>
          评论与回复
          <ListboxItemIndicator><Check trigger="auto" /></ListboxItemIndicator>
        </ListboxItem>
        <ListboxItem value="mentions">
          <ListboxItemIcon><AtSign trigger="auto" /></ListboxItemIcon>
          被 @ 提及
          <ListboxItemIndicator><Check trigger="auto" /></ListboxItemIndicator>
        </ListboxItem>
        <ListboxItem value="signins">
          <ListboxItemIcon><ShieldCheck trigger="auto" /></ListboxItemIcon>
          新设备登录
          <ListboxItemIndicator><Check trigger="auto" /></ListboxItemIndicator>
        </ListboxItem>
        <ListboxItem value="billing">
          <ListboxItemIcon><Receipt trigger="auto" /></ListboxItemIcon>
          账单与发票
          <ListboxItemIndicator><Check trigger="auto" /></ListboxItemIndicator>
        </ListboxItem>
      </Listbox>
      <span style={caption}>按住 Shift 选一段，按住 Ctrl 或 ⌘ 加一个。</span>
    </div>
  );
}
