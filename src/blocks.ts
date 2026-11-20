import '../templates/chat/blocks/message-bubble.css';
import '../templates/chat/blocks/composer.css';
import bubble from '../templates/chat/blocks/message-bubble.html?raw';
import bubbleStyles from '../templates/chat/blocks/message-bubble.css?raw';
import composer from '../templates/chat/blocks/composer.html?raw';
import composerStyles from '../templates/chat/blocks/composer.css?raw';

// Both previews and copy actions consume the same files the dialogue template uses.
const blocks = {
  bubble: { html: bubble, css: bubbleStyles },
  composer: { html: composer, css: composerStyles },
};

export function mountBlocks() {
  for (const [name, block] of Object.entries(blocks)) {
    const section = document.querySelector<HTMLElement>(`[data-block="${name}"]`)!;
    const preview = section.querySelector<HTMLElement>('[data-block-preview]')!;
    preview.innerHTML = block.html;
    if (name === 'bubble') {
      const outgoing = preview.firstElementChild!.cloneNode(true) as HTMLLIElement;
      outgoing.dataset.author = 'user';
      outgoing.querySelector('[data-message-author]')!.textContent = '你';
      outgoing.querySelector('[data-message-text]')!.textContent = '我先发一段关于设置页的草稿。';
      preview.append(outgoing);
    }
    const status = section.querySelector<HTMLElement>('[role="status"]')!;
    for (const format of ['html', 'css'] as const) {
      const snippet = section.querySelector<HTMLElement>(`[data-code="${format}"]`)!;
      snippet.textContent = block[format].trimEnd();
      section.querySelector(`[data-copy="${format}"]`)!.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(block[format]);
          status.textContent = `已复制 ${format.toUpperCase()}。`;
        } catch {
          const range = new Range();
          range.selectNodeContents(snippet);
          window.getSelection()?.removeAllRanges();
          window.getSelection()?.addRange(range);
          status.textContent = `已选中 ${format.toUpperCase()}，请使用系统复制。`;
        }
      });
    }
  }
}
