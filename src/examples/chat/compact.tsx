import ChatBlock from '../../../templates/blocks/chat';

export const meta = {
  order: 2,
  label: '紧凑',
  note: '侧栏里的同一段对话：去掉头像、收紧行距，正文降到 12px。',
};

export default function ChatCompact() {
  return <ChatBlock variant="compact" />;
}
