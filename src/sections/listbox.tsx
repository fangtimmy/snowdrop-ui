import {
  Listbox,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxItemIcon,
  ListboxItemIndicator,
  ListboxSeparator,
} from '@ui-sdk/react/listbox';
import { AtSign, Check, MessageSquare, Receipt, ShieldCheck } from 'lucide-react';
import { Demo, Snippet } from './parts';

/** The `listbox` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'listbox',
  group: '输入',
  order: 15,
  title: '列表框',
  note: '选项一直摊开时用它；和选择器是同一行外观，只是不会收起来。',
};

const frame = { maxInlineSize: '320px' } as const;

export default function Demo_listbox() {
  return (
    <>
          <Demo label="单选">
            <div style={frame}>
              <span className="field-label" id="listbox-frequency-label">通知频率</span>
              <Listbox aria-labelledby="listbox-frequency-label" defaultValue="hourly" style={{ marginBlockStart: 'var(--space-2)' }}>
                <ListboxItem value="realtime">
                  实时推送
                  <ListboxItemIndicator><Check /></ListboxItemIndicator>
                </ListboxItem>
                <ListboxItem value="hourly">
                  每小时汇总
                  <ListboxItemIndicator><Check /></ListboxItemIndicator>
                </ListboxItem>
                <ListboxItem value="daily">
                  每天汇总
                  <ListboxItemIndicator><Check /></ListboxItemIndicator>
                </ListboxItem>
                <ListboxItem value="off" disabled>
                  不通知
                  <ListboxItemIndicator><Check /></ListboxItemIndicator>
                </ListboxItem>
              </Listbox>
            </div>
          </Demo>
          <Demo label="多选与勾选">
            <div style={frame}>
              <span className="field-label" id="listbox-email-label">邮件通知范围</span>
              <Listbox
                multiple
                activation="automatic"
                aria-labelledby="listbox-email-label"
                defaultValue={['comments', 'mentions']}
                style={{ marginBlockStart: 'var(--space-2)' }}
              >
                <ListboxItem value="comments">
                  <ListboxItemIcon><MessageSquare /></ListboxItemIcon>
                  评论与回复
                  <ListboxItemIndicator><Check /></ListboxItemIndicator>
                </ListboxItem>
                <ListboxItem value="mentions">
                  <ListboxItemIcon><AtSign /></ListboxItemIcon>
                  被 @ 提及
                  <ListboxItemIndicator><Check /></ListboxItemIndicator>
                </ListboxItem>
                <ListboxItem value="signins">
                  <ListboxItemIcon><ShieldCheck /></ListboxItemIcon>
                  新设备登录
                  <ListboxItemIndicator><Check /></ListboxItemIndicator>
                </ListboxItem>
                <ListboxItem value="billing">
                  <ListboxItemIcon><Receipt /></ListboxItemIcon>
                  账单与发票
                  <ListboxItemIndicator><Check /></ListboxItemIndicator>
                </ListboxItem>
              </Listbox>
              <span className="hint" style={{ marginBlockStart: 'var(--space-2)' }}>按住 Shift 选一段，按住 Ctrl 或 ⌘ 加一个。</span>
            </div>
          </Demo>
          <Demo label="分组与分隔线">
            <div style={frame}>
              <Listbox aria-label="工作区" defaultValue="handbook">
                <ListboxGroup>
                  <ListboxGroupLabel>最近打开</ListboxGroupLabel>
                  <ListboxItem value="sdk">设计系统</ListboxItem>
                  <ListboxItem value="handbook">手册改版</ListboxItem>
                </ListboxGroup>
                <ListboxSeparator />
                <ListboxGroup>
                  <ListboxGroupLabel>全部工作区</ListboxGroupLabel>
                  <ListboxItem value="mobile">移动端工作台</ListboxItem>
                  <ListboxItem value="billing">计费后台</ListboxItem>
                  <ListboxItem value="directory">成员目录</ListboxItem>
                </ListboxGroup>
              </Listbox>
            </div>
          </Demo>
          <Snippet code={`import { Listbox, ListboxItem, ListboxItemIndicator } from "@ui-sdk/react/listbox";

export const NotifyFrequency = () => (
  <Listbox aria-label="通知频率" defaultValue="hourly">
    <ListboxItem value="realtime">
      实时推送<ListboxItemIndicator aria-hidden="true">✓</ListboxItemIndicator>
    </ListboxItem>
    <ListboxItem value="hourly">
      每小时汇总<ListboxItemIndicator aria-hidden="true">✓</ListboxItemIndicator>
    </ListboxItem>
    <ListboxItem value="daily">
      每天汇总<ListboxItemIndicator aria-hidden="true">✓</ListboxItemIndicator>
    </ListboxItem>
  </Listbox>
);`} />
        
    </>
  );
}
