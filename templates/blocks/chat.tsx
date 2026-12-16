import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar';
import { Button } from '@ui-sdk/react/button';
import { Textarea } from '@ui-sdk/react/textarea';
import { FileText, MessageSquare, Paperclip } from 'lucide-react';

/**
 * A conversation around a release: the log, who is typing, and the composer.
 *
 * The messages are state, not markup, because sending is real — the typed text
 * becomes the next message and clears the field. Everything else here is layout:
 * the log hugs its bottom edge and starts at the newest message, the composer
 * keeps the control ladder, and the typing line disappears while the
 * conversation is empty.
 */

interface Message {
  id: string;
  author: string;
  initials: string;
  time: string;
  body: string;
  /** Written by the person looking at the page. */
  mine?: boolean;
  attachment?: { name: string; meta: string };
}

const thread: Message[] = [
  {
    id: 'm1',
    author: '林知',
    initials: '林',
    time: '10:02',
    body: '发布面板今晚 22:00 冻结，明天 09:30 上线。冻结前只剩两件事：token 用量报表的空态，和图标尺寸的复核。',
  },
  {
    id: 'm2',
    author: '陈默',
    initials: '陈',
    time: '10:04',
    body: '图标尺寸我下午补。--icon-sm 从 14 换到 16 的话所有列表都要重排，我倾向只在侧栏用 16。',
  },
  {
    id: 'm3',
    author: '周野',
    initials: '周',
    time: '10:11',
    body: '用量报表加好了：配额过 80% 走 warning，过 100% 直接拦住发送。附件是昨天导出的数据。',
    attachment: { name: '发布面板-用量导出-2026-11-12.csv', meta: 'CSV · 48 KB · 33,120 次调用' },
  },
  {
    id: 'm4',
    author: '林知',
    initials: '林',
    time: '10:26',
    body: '好。冻结窗口内只合 bugfix，设计评审挪到 21:00 之前，吴桐今天在发布面板那边。',
  },
];

export interface ChatBlockProps {
  /** `thread` keeps an avatar and a name per message; `compact` is the same thread in a side panel. */
  variant?: 'thread' | 'compact';
  /** A conversation with nothing in it yet. */
  empty?: boolean;
  /** Who is typing. `null` hides the line. */
  typing?: string | null;
}

export default function ChatBlock({
  variant = 'thread',
  empty = false,
  typing = '陈默',
}: ChatBlockProps) {
  const [messages, setMessages] = useState(thread);
  const [draft, setDraft] = useState('');
  const composer = useRef<HTMLFormElement>(null);
  const log = useRef<HTMLOListElement>(null);

  // A conversation is read from its newest line: it opens scrolled all the way
  // down, and a message the reader just sent is what scrolls it next.
  useEffect(() => {
    const element = log.current;
    if (element) element.scrollTop = element.scrollHeight;
  }, [messages.length]);

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = draft.trim();
    if (!body) return;
    setMessages((current) => [
      ...current,
      { id: `sent-${current.length}`, author: '你', initials: '你', time: '现在', body, mine: true },
    ]);
    setDraft('');
  }

  return (
    <div className="chat" data-variant={variant}>
      {empty ? (
        <div className="empty-state">
          <span className="empty-state-icon"><MessageSquare aria-hidden="true" /></span>
          <p className="empty-state-title">还没有消息</p>
          <p className="empty-state-description">这是发布面板的会话。发布冻结、用量和图标变更都在这里对齐。</p>
          <div className="empty-state-actions">
            <Button
              data-size="sm"
              data-variant="primary"
              onClick={() => composer.current?.querySelector('textarea')?.focus()}
            >
              写第一条消息
            </Button>
          </div>
        </div>
      ) : (
        <ol className="chat-log" aria-label="会话消息" ref={log}>
          {messages.map((message) => (
            <li className="chat-message" key={message.id} data-mine={message.mine || undefined}>
              <Avatar data-size="sm" className="chat-avatar">
                <AvatarFallback>{message.initials}</AvatarFallback>
              </Avatar>
              <div className="chat-body">
                <p className="chat-meta">
                  <span className="chat-author">{message.author}</span>
                  <span className="chat-time">{message.time}</span>
                </p>
                <p className="chat-text">{message.body}</p>
                {message.attachment && (
                  <figure className="chat-attachment">
                    <span className="chat-attachment-icon"><FileText aria-hidden="true" /></span>
                    <figcaption className="chat-attachment-copy">
                      <span className="chat-attachment-name">{message.attachment.name}</span>
                      <span className="chat-attachment-meta">{message.attachment.meta}</span>
                    </figcaption>
                  </figure>
                )}
              </div>
            </li>
          ))}
        </ol>
      )}

      {!empty && typing && (
        <p className="chat-typing" aria-live="polite">
          <span className="chat-dots" aria-hidden="true"><span /><span /><span /></span>
          {typing}正在输入
        </p>
      )}

      <form className="chat-composer" ref={composer} onSubmit={send}>
        <Button type="button" data-variant="ghost" data-size="icon-sm" aria-label="添加附件">
          <Paperclip aria-hidden="true" />
        </Button>
        <Textarea
          className="chat-input"
          aria-label="发送消息"
          placeholder="回复陈默…"
          autoResize
          value={draft}
          onValueChange={setDraft}
        />
        <Button type="submit" data-size="sm" data-variant="primary" disabled={!draft.trim()}>
          发送
        </Button>
      </form>
    </div>
  );
}
