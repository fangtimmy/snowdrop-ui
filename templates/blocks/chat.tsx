import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar';
import { Button } from '@ui-sdk/react/button';
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu';
import { Textarea } from '@ui-sdk/react/textarea';
import {
  Copy,
  Download,
  FileText,
  MessageSquare,
  MoreHorizontal,
  Paperclip,
  Pin,
  Quote,
  Trash,
  X,
} from 'kubai-icons-react/line';

/**
 * A conversation around a release: the log, who is typing, and the composer.
 *
 * The messages are state, not markup, because sending is real — the typed text
 * becomes the next message, quoting carries the line it answers, and both clear
 * the field. The log reads like a work thread rather than a chat app: one avatar
 * per run of messages from the same person, days divided by a rule, and quiet
 * about who wrote what until you hover a line.
 */

interface Message {
  id: string;
  author: string;
  initials: string;
  time: string;
  day: string;
  body: string;
  /** Written by the person looking at the page. */
  mine?: boolean;
  quote?: { author: string; body: string };
  attachment?: { name: string; meta: string; file?: File };
}

interface Run {
  author: string;
  initials: string;
  mine?: boolean;
  /** A run always has a first message; that is what makes it a run. */
  messages: [Message, ...Message[]];
}

type Row = { kind: 'day'; day: string } | { kind: 'run'; run: Run };

const yesterday: Message[] = [
  {
    id: 'h1',
    author: '吴桐',
    initials: '吴',
    time: '17:40',
    day: '2026-11-11',
    body: '灰度名单我按工作区排好了，设置页那边等图标定稿再动。',
  },
];

const thread: Message[] = [
  {
    id: 'm1',
    author: '林知',
    initials: '林',
    time: '10:02',
    day: '2026-11-12',
    body: '发布面板今晚 22:00 冻结，明天 09:30 上线。冻结前只剩两件事：token 用量报表的空态，和图标尺寸的复核。',
  },
  {
    id: 'm2',
    author: '林知',
    initials: '林',
    time: '10:03',
    day: '2026-11-12',
    body: '冻结窗口内只合 bugfix，别顺手把报表的样式动到列表里。',
  },
  {
    id: 'm3',
    author: '陈默',
    initials: '陈',
    time: '10:04',
    day: '2026-11-12',
    body: '图标尺寸我下午补。--icon-sm 从 14 换到 16 的话所有列表都要重排，我倾向只在侧栏用 16。',
    quote: { author: '林知', body: '冻结前只剩两件事：token 用量报表的空态，和图标尺寸的复核。' },
  },
  {
    id: 'm4',
    author: '周野',
    initials: '周',
    time: '10:11',
    day: '2026-11-12',
    body: '用量报表加好了：配额过 80% 走 warning，过 100% 直接拦住发送。',
    attachment: { name: '发布面板-用量导出-2026-11-12.csv', meta: 'CSV · 48 KB · 33,120 次调用' },
  },
];

const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

/** 2026-11-12 周四 — a day rule names the day once, above its first message. */
function dayLabel(day: string) {
  const [year = 2026, month = 1, date = 1] = day.split('-').map(Number);
  return `${day} ${weekdays[new Date(Date.UTC(year, month - 1, date)).getUTCDay()]}`;
}

/**
 * One pass over the log: a rule where the day changes, and a new run only when
 * the author changes — two lines from the same person share one avatar, except
 * across midnight, where the rule already says who is speaking again.
 */
function rows(messages: Message[]): Row[] {
  const list: Row[] = [];
  let day = '';
  for (const message of messages) {
    if (message.day !== day) {
      list.push({ kind: 'day', day: message.day });
      day = message.day;
    }
    const tail = list.at(-1);
    if (tail?.kind === 'run' && tail.run.author === message.author) tail.run.messages.push(message);
    else
      list.push({
        kind: 'run',
        run: { author: message.author, initials: message.initials, mine: message.mine, messages: [message] },
      });
  }
  return list;
}

export interface ChatBlockProps {
  /** `thread` keeps the panel at its column width; `compact` is the same thread in a side panel. */
  variant?: 'thread' | 'compact';
  /** A conversation with nothing in it yet. */
  empty?: boolean;
  /** Who is typing. `null` hides the line. */
  typing?: string | null;
  /** The first message the reader has not seen; a rule is drawn above it. */
  unread?: string;
  /** A day of history above the thread, so the day rule has something to divide. */
  history?: boolean;
}

export default function ChatBlock({
  variant = 'thread',
  empty = false,
  typing = '陈默',
  unread,
  history = false,
}: ChatBlockProps) {
  const [messages, setMessages] = useState(empty ? [] : history ? [...yesterday, ...thread] : thread);
  const [attachment, attach] = useState<File>();
  const [pinned, pinMessage] = useState('');
  const picker = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState('');
  const [replyTo, setReplyTo] = useState<{ author: string; body: string } | null>(null);
  const composer = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLOListElement>(null);

  // A conversation is read from its newest line: it opens scrolled all the way
  // down, and a message the reader just sent is what scrolls it next. A one-shot
  // scroll on mount is not enough — the webfont lands after the first paint and
  // an attachment can grow a row, both of which leave the log a few pixels short
  // of its own end — so the log follows its content as long as the reader is
  // already at the bottom. Scrolling up is a decision; a font arriving is not a
  // reason to undo it.
  useEffect(() => {
    const element = log.current;
    if (!element) return;

    let follow = true;
    const pin = () => {
      if (follow) element.scrollTop = element.scrollHeight;
    };
    const onScroll = () => {
      follow = element.scrollHeight - element.scrollTop - element.clientHeight < 24;
    };

    element.addEventListener('scroll', onScroll, { passive: true });
    const content = new ResizeObserver(pin);
    for (const child of element.children) content.observe(child);
    document.fonts?.ready.then(pin).catch(() => {});
    pin();

    return () => {
      element.removeEventListener('scroll', onScroll);
      content.disconnect();
    };
  }, [messages.length]);

  function send() {
    const body = draft.trim();
    if (!body && !attachment) return;
    setMessages((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        author: '你',
        initials: '你',
        time: '现在',
        day: current.at(-1)?.day ?? '2026-11-12',
        body,
        attachment: attachment && { name: attachment.name, meta: Math.ceil(attachment.size / 1024) + ' KB', file: attachment },
        mine: true,
        quote: replyTo ?? undefined,
      },
    ]);
    attach(undefined);
    setDraft('');
    setReplyTo(null);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    send();
  }

  // The composer sends on ⌘↵ and leaves plain ↵ to the textarea, so a long
  // answer can still have paragraphs.
  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      send();
    }
  }

  const all = messages;
  const fixed = messages.find(item => item.id === pinned);

  return (
    <div className="chat" data-variant={variant}>
      {fixed && <button className="chat-reply-chip" type="button" onClick={() => document.getElementById(fixed.id)?.scrollIntoView({ block: 'nearest' })}>已固定 · {fixed.body || fixed.attachment?.name}</button>}
      {!messages.length ? (
        <div className="empty-state">
          <span className="empty-state-icon"><MessageSquare trigger="auto" /></span>
          <p className="empty-state-title">还没有消息</p>
          <p className="empty-state-description">这是发布面板的会话。发布冻结、用量和图标变更都在这里对齐。</p>
          <div className="empty-state-actions">
            <Button
              data-size="sm"
              data-variant="primary"
              onClick={() => composer.current?.focus()}
            >
              写第一条消息
            </Button>
          </div>
        </div>
      ) : (
        <ol className="chat-log" aria-label="会话消息" ref={log}>
          {rows(all).map((row) =>
            row.kind === 'day' ? (
              <li className="chat-day" key={`day-${row.day}`}>
                <span>{dayLabel(row.day)}</span>
              </li>
            ) : (
              <li className="chat-run" key={row.run.messages[0].id} data-mine={row.run.mine || undefined}>
                {unread === row.run.messages[0].id && (
                  <p className="chat-unread"><span aria-hidden="true" />新消息</p>
                )}
                <div className="chat-row">
                  <Avatar data-size="xs" className="chat-avatar">
                    <AvatarFallback>{row.run.initials}</AvatarFallback>
                  </Avatar>

                  <div className="chat-body">
                    <div className="chat-meta">
                      <span className="chat-author">{row.run.author}</span>
                      <time className="chat-time">{row.run.messages[0].time}</time>
                      <span className="chat-actions">
                        <Button
                          type="button"
                          data-variant="ghost"
                          data-size="icon-sm"
                          className="chat-reply"
                          aria-label={`引用 ${row.run.author} 的消息`}
                          onClick={() =>
                            setReplyTo({ author: row.run.author, body: row.run.messages[0].body })
                          }
                        >
                          <Quote trigger="auto" />
                        </Button>
                        <Menu>
                          <MenuTrigger
                            data-variant="ghost"
                            data-size="icon-sm"
                            aria-label={`${row.run.author} 的消息操作`}
                          >
                            <MoreHorizontal trigger="auto" />
                          </MenuTrigger>
                          <MenuContent side="bottom" align="end" sideOffset={4}>
                            <MenuItem
                              value="link"
                              onSelect={() =>
                                navigator.clipboard?.writeText(
                                  `${location.origin}${location.pathname}#${row.run.messages[0].id}`,
                                )
                              }
                            >
                              <Copy trigger="auto" />
                              复制消息链接
                            </MenuItem>
                            <MenuItem value="pin" onSelect={() => pinMessage(row.run.messages[0].id === pinned ? '' : row.run.messages[0].id)}>
                              <Pin trigger="auto" />
                              {row.run.messages[0].id === pinned ? '取消固定' : '固定消息'}
                            </MenuItem>
                            <MenuSeparator />
                            <MenuItem value="delete" destructive onSelect={() => setMessages(current => current.filter(item => item.id !== row.run.messages[0].id))}>
                              <Trash trigger="auto" />
                              删除消息
                            </MenuItem>
                          </MenuContent>
                        </Menu>
                      </span>
                    </div>

                    <div className="chat-lines">
                      {row.run.messages.map((message) => (
                        <div className="chat-line" key={message.id} id={message.id}>
                          {message.quote && (
                            <blockquote className="chat-quote">
                              <span className="chat-quote-author">{message.quote.author}：</span>
                              <span className="chat-quote-body">{message.quote.body}</span>
                            </blockquote>
                          )}
                          <p className="chat-text">{message.body}</p>
                          {message.attachment && (
                            <figure className="chat-attachment">
                              <span className="chat-attachment-icon"><FileText trigger="auto" /></span>
                              <figcaption className="chat-attachment-copy">
                                <span className="chat-attachment-name">{message.attachment.name}</span>
                                <span className="chat-attachment-meta">{message.attachment.meta}</span>
                              </figcaption>
                              <Button
                                type="button"
                                data-variant="ghost"
                                data-size="icon-sm"
                                onClick={() => {
                                  const link = document.createElement('a');
                                  link.download = message.attachment!.name;
                                  link.href = URL.createObjectURL(message.attachment!.file ?? new Blob(['日期,调用次数\n2026-11-12,33120'], { type: 'text/csv' }));
                                  link.click();
                                  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
                                }}
                                aria-label={`下载 ${message.attachment.name}`}
                              >
                                <Download trigger="auto" />
                              </Button>
                            </figure>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </li>
            ),
          )}
        </ol>
      )}

      {!!messages.length && typing && (
        <p className="chat-typing" aria-live="polite">
          <span className="chat-dots" aria-hidden="true"><span /><span /><span /></span>
          {typing}正在输入
        </p>
      )}

      <form className="chat-composer" onSubmit={submit}>
        {replyTo && (
          <p className="chat-reply-chip">
            <span className="chat-reply-author">回复 {replyTo.author}</span>
            <span className="chat-reply-body">{replyTo.body}</span>
            <Button
              type="button"
              data-variant="ghost"
              data-size="icon-sm"
              aria-label="取消引用"
              onClick={() => setReplyTo(null)}
            >
              <X trigger="auto" />
            </Button>
          </p>
        )}
        <input type="file" ref={picker} hidden onChange={event => { attach(event.target.files?.[0]); event.target.value = ''; }} />
        {attachment && <Button type="button" data-size="sm" onClick={() => attach(undefined)}>{attachment.name} ×</Button>}
        <div className="chat-composer-row">
          <Button type="button" data-variant="ghost" data-size="icon-sm" aria-label="添加附件" onClick={() => picker.current?.click()}>
            <Paperclip trigger="auto" />
          </Button>
          <Textarea
            ref={composer}
            className="chat-input"
            aria-label="发送消息"
            placeholder={replyTo ? `回复 ${replyTo.author}…` : '写点什么，⌘↵ 发送'}
            autoResize
            value={draft}
            onValueChange={setDraft}
            onKeyDown={onKeyDown}
          />
          <Button type="submit" data-size="sm" data-variant="primary" disabled={!draft.trim() && !attachment}>
            发送
          </Button>
        </div>
      </form>
    </div>
  );
}
