import { Button } from '@ui-sdk/react/button';
import { Plus, SlidersHorizontal } from 'lucide-react';

export const meta = {
  order: 2,
  label: '尺寸',
  note: '工具栏用 28px 的小号，正文用默认 32px，图标按钮与同排文字按钮等高。',
};

export default function ButtonSizes() {
  return (
    <div className="row">
      <Button data-size="sm">小号</Button>
      <Button>默认</Button>
      <Button data-size="lg">大号</Button>
      <Button data-size="icon" data-variant="ghost" aria-label="新建项目">
        <Plus size={16} aria-hidden="true" />
      </Button>
      <Button data-size="icon-sm" data-variant="ghost" aria-label="筛选">
        <SlidersHorizontal size={14} aria-hidden="true" />
      </Button>
    </div>
  );
}
