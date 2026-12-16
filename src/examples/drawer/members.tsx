import { Button } from '@ui-sdk/react/button';
import {
  Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerDescription,
  DrawerTitle, DrawerTrigger,
} from '@ui-sdk/react/drawer';
import { X } from 'lucide-react';

export const meta = {
  order: 2,
  label: '侧边抽屉',
  note: '从右侧推出，Esc 或点遮罩关回去；列表和页面都留在原地，只在边上多出一层。',
};

const members = [
  { name: '林知', role: '所有者' },
  { name: '陈默', role: '可以发布' },
  { name: '周野', role: '可以编辑' },
  { name: '吴桐', role: '只读' },
];

export default function DrawerMembers() {
  return (
    <Drawer side="end">
      <DrawerTrigger render={<Button data-size="sm" data-variant="ghost" />}>查看成员</DrawerTrigger>
      <DrawerBackdrop />
      <DrawerContent>
        <div className="drawer-head">
          <div>
            <DrawerTitle>项目成员</DrawerTitle>
            <DrawerDescription>4 位成员 · 2 位可以发布</DrawerDescription>
          </div>
          <DrawerClose render={<Button data-size="icon-sm" data-variant="ghost" aria-label="关闭抽屉" />}>
            <X aria-hidden="true" />
          </DrawerClose>
        </div>
        <div className="settings-list">
          {members.map((member) => (
            <div className="settings-row" key={member.name}>
              <span>{member.name}</span>
              <span>{member.role}</span>
            </div>
          ))}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
