import ChatBlock from '../../../templates/blocks/chat';

export const meta = {
  order: 1,
  label: '发布',
  note: '同一人多条合成一段，日期一条线，引用带出处；发送把草稿变成下一条消息。',
};

export default function ChatRelease() {
  return <ChatBlock />;
}
