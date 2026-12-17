import { Button } from '@ui-sdk/react/button';
import {
  Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerDescription,
  DrawerTitle, DrawerTrigger,
} from '@ui-sdk/react/drawer';
import { UserPlus, X } from 'kubai-icons-react/line';

export const meta = {
  order: 3,
  label: '空态',
  note: '还没有外部协作者时，抽屉里给原因和下一步，不为空列表画一张表。',
};

export default function DrawerEmpty() {
  return (
    <div className="stack">
      <div className="row">
        <Drawer side="end">
          <DrawerTrigger render={<Button data-size="sm" data-variant="ghost" />}>邀请协作者</DrawerTrigger>
          <DrawerBackdrop />
          <DrawerContent>
            <div className="drawer-head">
              <div>
                <DrawerTitle>外部协作者</DrawerTitle>
                <DrawerDescription>设计系统 · 邀请后可以评论和查看预览。</DrawerDescription>
              </div>
              <DrawerClose render={<Button data-size="icon-sm" aria-label="关闭抽屉" />}>
                <X trigger="auto" />
              </DrawerClose>
            </div>
            <div className="drawer-body">
              <div className="empty-state">
                <span className="empty-state-icon"><UserPlus trigger="auto" /></span>
                <p className="empty-state-title">还没有外部协作者</p>
                <p className="empty-state-description">邀请后对方会收到一封邮件，链接 7 天后失效；他们看不到预算和审计日志。</p>
                <div className="empty-state-actions">
                  <DrawerClose render={<Button data-size="sm" data-variant="primary" />}>邀请一位</DrawerClose>
                </div>
              </div>
            </div>
            <div className="drawer-actions">
              <DrawerClose render={<Button />}>取消</DrawerClose>
            </div>
          </DrawerContent>
        </Drawer>
      </div>
      <p className="field-hint">4 位成员都在团队里，外部协作者一个也没有。</p>
    </div>
  );
}
