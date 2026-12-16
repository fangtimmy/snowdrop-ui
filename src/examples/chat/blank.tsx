import ChatBlock from '../../../templates/blocks/chat';

export const meta = {
  order: 3,
  label: '空会话',
  note: '还没有消息时不留空列表，空状态把焦点交回输入区。',
};

export default function ChatBlank() {
  return <ChatBlock empty />;
}
