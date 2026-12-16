import { TokenInput, TokenInputEditor, TokenInputToken, TokenInputTokenRemove } from '@ui-sdk/react/token-input';
import { X } from 'lucide-react';

export const meta = {
  order: 1,
  label: '评审留言',
  note: '一句留言里嵌一个文件引用：光标可以接在标记后面继续输入，Backspace 删掉整块。',
};

export default function TokenInputComment() {
  return (
    <TokenInput
      defaultValue={['请核对 ', { type: 'file', value: 'docs/reference.md', label: 'reference.md' }]}
      getTokenDescription={(token) => token.type === 'file' ? '文件' : token.type}
      renderToken={(token) => (
        <TokenInputToken>
          {token.label}
          <TokenInputTokenRemove><X aria-hidden="true" /></TokenInputTokenRemove>
        </TokenInputToken>
      )}
    >
      <TokenInputEditor className="textarea" aria-label="评审留言" placeholder="输入留言…" />
    </TokenInput>
  );
}
