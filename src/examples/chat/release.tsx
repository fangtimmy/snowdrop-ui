import ChatBlock from '../../../templates/blocks/chat';

export const meta = {
  order: 1,
  label: '发布',
  note: '贴底滚动的消息、附件卡和正在输入；发送把草稿变成下一条消息。',
};

export default function ChatRelease() {
  return <ChatBlock />;
}
