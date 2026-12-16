import {
  Listbox,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxSeparator,
} from '@ui-sdk/react/listbox';
import type { CSSProperties } from 'react';

export const meta = {
  order: 3,
  label: '分组与分隔线',
  note: '分组标签和分隔线把长列表切成几段；分组不打断键盘，方向键仍然一路走完。',
};

const frame: CSSProperties = { maxInlineSize: '320px' };

export default function ListboxGroups() {
  return (
    <div className="stack" style={frame}>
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
  );
}
