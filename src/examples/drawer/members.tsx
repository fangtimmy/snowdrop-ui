import { Button } from '@ui-sdk/react/button';
import {
  Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerDescription,
  DrawerTitle, DrawerTrigger,
} from '@ui-sdk/react/drawer';
import { X } from 'kubai-icons-react/line';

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
    <div className="stack">
      <div className="row">
        <Drawer side="end">
          <DrawerTrigger render={<Button data-size="sm" data-variant="ghost" />}>查看成员</DrawerTrigger>
          <DrawerBackdrop />
          <DrawerContent>
            <div className="drawer-head">
              <div>
                <DrawerTitle>项目成员</DrawerTitle>
                <DrawerDescription>4 位成员 · 2 位可以发布</DrawerDescription>
              </div>
              <DrawerClose render={<Button data-size="icon-sm" aria-label="关闭抽屉" />}>
                <X trigger="auto" />
              </DrawerClose>
            </div>
            <div className="drawer-body">
              <div className="settings-list">
                {members.map((member) => (
                  <div className="settings-row" key={member.name}>
                    <span>{member.name}</span>
                    <span>{member.role}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="drawer-actions">
              <DrawerClose render={<Button />}>关闭</DrawerClose>
              <DrawerClose render={<Button data-variant="primary" />}>邀请成员</DrawerClose>
            </div>
          </DrawerContent>
        </Drawer>
      </div>
      <p className="field-hint">4 位成员，其中 2 位有发布权；邀请会把邮件发到工作区。</p>
    </div>
  );
}
