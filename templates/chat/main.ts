import 'design-system/styles.css';
import './page.css';
import './blocks/message-bubble.css';
import './blocks/composer.css';
import bubbleMarkup from './blocks/message-bubble.html?raw';
import composerMarkup from './blocks/composer.html?raw';

type Message = { author: 'user' | 'assistant'; text: string; at: string; attachment?: string };
type Thread = {
  title: string;
  messages: Message[];
  draft: string;
  attachment: string;
  status: 'idle' | 'sending' | 'sent' | 'error';
};

function thread(title: string, messages: Message[] = []): Thread {
  return { title, messages, draft: '', attachment: '', status: 'idle' };
}

const threads = [
  thread('排版方案', [
    { author: 'user', text: '设置页有好几个分组，怎样能更容易扫读？', at: '2026-11-20T09:40:00' },
    { author: 'assistant', text: '先让每个分组只回答一个问题。把标题和一句说明放在一起，让字段标签与控件保持对齐。\n\n相邻分组之间留更大的间距，只有确实需要区分两行时才用边线。', at: '2026-11-20T09:41:00' },
  ]),
  thread('发布清单', [
    { author: 'assistant', text: '发布前先确认三个起步页都能独立运行，再试一次键盘和窄屏流程。你想先检查哪一项？', at: '2026-11-20T10:20:00' },
  ]),
];
let active = threads[0]!;
let newCount = 0;

const get = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const history = get('history');
const messages = get('messages');
const title = get('conversation-title');
const directory = get('thread-directory');
const choiceList = get('thread-list');
const drawer = get<HTMLDialogElement>('thread-dialog');
const mobile = matchMedia('(width <= 680px)');
const clock = new Intl.DateTimeFormat('zh-CN', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });

// Only repository-owned HTML enters the templates. All message data is written as text.
function fragment(markup: string) {
  const template = document.createElement('template');
  template.innerHTML = markup;
  return template;
}
const bubble = fragment(bubbleMarkup);
const composer = fragment(composerMarkup).content.querySelector('form')!;
get('composer-slot').append(composer);
const draft = composer.querySelector('textarea')!;
const file = composer.querySelector<HTMLInputElement>('input[type="file"]')!;
const pick = composer.querySelector<HTMLButtonElement>('[data-pick-attachment]')!;
const remove = composer.querySelector<HTMLButtonElement>('[data-remove-attachment]')!;
const attachment = composer.querySelector<HTMLElement>('.composer-attachment')!;
const attachmentName = composer.querySelector<HTMLElement>('[data-attachment-name]')!;
const send = composer.querySelector<HTMLButtonElement>('button[type="submit"]')!;
const status = composer.querySelector<HTMLElement>('[role="status"]')!;

function makeMessage(message: Message) {
  const item = bubble.content.firstElementChild!.cloneNode(true) as HTMLLIElement;
  const text = item.querySelector<HTMLElement>('[data-message-text]')!;
  const time = item.querySelector<HTMLTimeElement>('[data-message-time]')!;
  const fileName = item.querySelector<HTMLElement>('[data-message-attachment]')!;
  item.dataset.author = message.author;
  item.querySelector('[data-message-author]')!.textContent = message.author === 'user' ? '你' : '助手';
  time.dateTime = message.at;
  time.textContent = clock.format(new Date(message.at));
  text.hidden = !message.text;
  text.textContent = message.text;
  fileName.hidden = !message.attachment;
  fileName.textContent = message.attachment ? `附件：${message.attachment}` : '';
  return item;
}

function updateComposer() {
  const pending = active.status === 'sending';
  draft.readOnly = pending;
  pick.disabled = remove.disabled = pending;
  // A busy focused button keeps focus, so the submit listener also guards repeat activation.
  if (pending) {
    send.setAttribute('aria-busy', 'true');
    send.setAttribute('aria-disabled', 'true');
  } else {
    send.removeAttribute('aria-busy');
    send.removeAttribute('aria-disabled');
  }
  attachment.hidden = !active.attachment;
  attachmentName.textContent = active.attachment;
  attachmentName.title = active.attachment;
  if (active.status === 'error') status.dataset.tone = 'danger';
  else delete status.dataset.tone;
  status.textContent = {
    idle: '', sending: '正在模拟发送…', sent: '已发送，收到一条本地回复。', error: '未发送，草稿已保留。可以再次发送。',
  }[active.status];
}

const choices = new Map<Thread, HTMLButtonElement>();
function selectThread(next: Thread, focusTitle = false) {
  active = next;
  title.textContent = next.title;
  get('empty-thread').hidden = !!next.messages.length;
  messages.replaceChildren(...next.messages.map(makeMessage));
  history.scrollTop = history.scrollHeight;
  for (const [entry, choice] of choices) {
    if (entry === next) choice.setAttribute('aria-current', 'true');
    else choice.removeAttribute('aria-current');
  }
  file.value = '';
  draft.value = next.draft;
  updateComposer();
  if (focusTitle) {
    if (drawer.open) drawer.close();
    title.focus({ preventScroll: true });
  }
}
function addChoice(entry: Thread, newest = false) {
  const choice = document.createElement('button');
  choice.type = 'button';
  choice.className = 'navigation-item';
  choice.textContent = entry.title;
  choice.addEventListener('click', () => selectThread(entry, drawer.open));
  choices.set(entry, choice);
  if (newest) choiceList.prepend(choice);
  else choiceList.append(choice);
}
function placeDirectory() {
  if (!mobile.matches && drawer.open) {
    drawer.close();
    title.focus({ preventScroll: true });
  }
  get(mobile.matches ? 'mobile-threads' : 'desktop-threads').append(directory);
}
for (const entry of threads) addChoice(entry);
get('new-thread').addEventListener('click', () => {
  const entry = thread(`新会话 ${++newCount}`);
  addChoice(entry, true);
  selectThread(entry, drawer.open);
  draft.focus();
});
mobile.addEventListener('change', placeDirectory);
placeDirectory();
selectThread(active);

pick.addEventListener('click', () => file.click());
file.addEventListener('change', () => {
  if (!file.files?.length) return;
  active.attachment = file.files[0]!.name;
  file.value = '';
  active.status = 'idle';
  updateComposer();
});
remove.addEventListener('click', () => {
  active.attachment = '';
  active.status = 'idle';
  updateComposer();
  pick.focus();
});
draft.addEventListener('input', () => {
  active.draft = draft.value;
  if (active.status !== 'idle') {
    active.status = 'idle';
    updateComposer();
  } else if (status.textContent) status.textContent = '';
});

// Replace this local demo boundary with your own transport. There is no upload or backend.
let failNext = new URLSearchParams(location.search).get('demo') === 'fail';
async function reply(text: string) {
  const fail = failNext;
  failNext = false;
  await new Promise((resolve) => setTimeout(resolve, 450));
  if (fail) throw new Error('Demo send failed');
  return text ? '收到。可以先把这条消息拆成「要解决的问题」和「下一步」两部分。' : '收到附件名。这个演示不会读取或上传附件内容。';
}
composer.addEventListener('submit', async (event) => {
  event.preventDefault();
  const entry = active;
  if (entry.status === 'sending') return;
  const text = entry.draft.trim();
  if (!text && !entry.attachment) {
    status.textContent = '请先输入消息或选择附件。';
    draft.focus();
    return;
  }
  const outgoing: Message = { author: 'user', text, at: new Date().toISOString(), attachment: entry.attachment };
  entry.status = 'sending';
  updateComposer();
  try {
    const response = await reply(text);
    const incoming: Message = { author: 'assistant', text: response, at: new Date().toISOString() };
    entry.messages.push(outgoing, incoming);
    entry.draft = entry.attachment = '';
    entry.status = 'sent';
    if (entry === active) {
      const nearEnd = history.scrollHeight - history.scrollTop - history.clientHeight < 36;
      get('empty-thread').hidden = true;
      messages.append(makeMessage(outgoing), makeMessage(incoming));
      if (nearEnd) history.scrollTop = history.scrollHeight;
      draft.value = '';
    }
  } catch {
    entry.status = 'error';
  }
  if (entry === active) updateComposer();
});
