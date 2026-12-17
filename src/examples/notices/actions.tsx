import { Button } from '@ui-sdk/react/button';
import { TriangleAlert } from 'kubai-icons-react/line';

export const meta = {
  order: 2,
  label: '带操作',
  note: '提示条右端可以带一个动作：按钮跟着内容对齐，说明再长也不会把它挤到下一行。',
};

export default function NoticeAction() {
  return (
    <div className="notice" data-tone="warning">
      <TriangleAlert className="notice-icon" trigger="auto" />
      <div className="notice-body">
        <p className="notice-title">上传被暂停</p>
        <p className="notice-description">一次最多上传 20 个文件。</p>
      </div>
      <Button data-size="sm" data-variant="ghost">查看限制</Button>
    </div>
  );
}
