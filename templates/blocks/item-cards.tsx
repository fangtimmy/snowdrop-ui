import { useState } from 'react';
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTitle, DialogTrigger } from '@ui-sdk/react/dialog';
import { Button } from '@ui-sdk/react/button';
import { CreditCard, FolderOpen, LayoutGrid, Rocket, Users } from 'kubai-icons-react/line';
import type { KubaiIconComponent } from 'kubai-icons-react/line';

export type ItemCard = {
  id: string;
  title: string;
  description: string;
  project: string;
  icon: KubaiIconComponent;
  /** The colour of the card's media strip: one tone per project. */
  tone: 'accent' | 'info' | 'success' | 'warning';
  updated: string;
};

export const cards: ItemCard[] = [
  {
    id: 'c1',
    title: '组件卡片墙',
    description: '3:2 截图，按分组排，第一张自动出图',
    project: '设计系统',
    icon: LayoutGrid,
    tone: 'accent',
    updated: '11月12日',
  },
  {
    id: 'c2',
    title: '灰度发布',
    description: '按项目设置放量比例，进度面板同步',
    project: '发布面板',
    icon: Rocket,
    tone: 'info',
    updated: '11月18日',
  },
  {
    id: 'c3',
    title: '订阅变更',
    description: '升级与降级共用一个确认弹窗',
    project: '计费后台',
    icon: CreditCard,
    tone: 'success',
    updated: '11月20日',
  },
  {
    id: 'c4',
    title: '成员目录',
    description: '按项目筛选，并记住上次的选择',
    project: '设计系统',
    icon: Users,
    tone: 'warning',
    updated: '11月16日',
  },
];

export default function ItemCards({ items = cards }: { items?: ItemCard[] }) {
  const [reset, clear] = useState(false);
  const visible = reset && !items.length ? cards : items;
  return (
    <div className="item-cards">
      {visible.length === 0 ? (
        <div className="item-cards-empty">
          <FolderOpen size={20} trigger="auto" />
          <p className="item-cards-empty-title">没有符合条件的卡片</p>
          <p className="item-cards-empty-note">换个关键词，或清除筛选后重试。</p>
          <Button data-size="sm" onClick={() => clear(true)}>清除筛选</Button>
        </div>
      ) : (
        <ul className="item-cards-grid">
          {visible.map((item) => {
            const Icon = item.icon;
            return (
              <li className="item-card" key={item.id}>
                <p className="item-card-media" data-tone={item.tone}>
                  <Icon size={16} trigger="auto" />
                </p>
                <div className="item-card-body">
                  <h3 className="item-card-title">{item.title}</h3>
                  <p className="item-card-note">{item.description}</p>
                </div>
                <footer className="item-card-foot">
                  <span className="item-card-meta">{item.project} · {item.updated}</span>
                  <Dialog>
                    <DialogTrigger render={<Button data-size="sm" data-variant="ghost" />}>打开</DialogTrigger>
                    <DialogBackdrop />
                    <DialogContent>
                      <DialogTitle>{item.title}</DialogTitle>
                      <div className="dialog-body stack"><span>{item.project} · {item.updated}</span><p>{item.description}</p></div>
                      <DialogClose>关闭</DialogClose>
                    </DialogContent>
                  </Dialog>
                </footer>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
