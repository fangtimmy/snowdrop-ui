import ChatBlock from '../../../templates/blocks/chat';

export const meta = {
  order: 4,
  label: '侧栏会话',
  note: '320 宽时引用按钮先让位，日期和未读线仍在；昨天的消息归上一天的线。',
};

export default function ChatSidebar() {
  return <ChatBlock variant="compact" history unread="m4" />;
}
