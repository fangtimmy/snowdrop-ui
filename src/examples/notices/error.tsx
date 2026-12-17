import { Button } from '@ui-sdk/react/button';
import { CircleX, X } from 'kubai-icons-react/line';

export const meta = {
  order: 3,
  label: '阻塞',
  note: '拦下继续操作的错误条停在内容顶部：说明可以换行，主操作和关闭始终贴在行尾。',
};

export default function NoticeError() {
  return (
    <div className="notice" data-tone="danger" role="alert">
      <CircleX className="notice-icon" trigger="auto" />
      <div className="notice-body">
        <p className="notice-title">「发布面板」的构建被拒绝</p>
        <p className="notice-description">
          2026-11-12 12:40 的发布检查没有通过：审计日志里有 4 条阻断项，改完之前这个版本不会进灰度，陈默也需要重新审批。
        </p>
      </div>
      <Button data-size="sm" data-variant="primary">查看日志</Button>
      <Button data-size="icon-sm" data-variant="ghost" aria-label="关闭提示">
        <X trigger="auto" />
      </Button>
    </div>
  );
}
