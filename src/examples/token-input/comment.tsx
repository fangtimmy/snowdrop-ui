import { TokenInput, TokenInputEditor, TokenInputToken, TokenInputTokenRemove } from '@ui-sdk/react/token-input';
import { X } from 'kubai-icons-react/line';

export const meta = {
  order: 1,
  label: '评审留言',
  note: '在标记后面按退格键，比较删除整块、先选中和还原文本三种行为。',
};

export default function TokenInputComment({
  tokenDeletion = 'whole', readOnly = false, disabled = false,
}: {
  tokenDeletion?: 'whole' | 'select' | 'revert';
  readOnly?: boolean;
  disabled?: boolean;
}) {
  return (
    <TokenInput
      tokenDeletion={tokenDeletion}
      readOnly={readOnly}
      disabled={disabled}
      defaultValue={['请核对 ', { type: 'file', value: 'docs/reference.md', label: 'reference.md' }]}
      getTokenDescription={(token) => token.type === 'file' ? '文件' : token.type}
      renderToken={(token) => (
        <TokenInputToken>
          {token.label}
          <TokenInputTokenRemove><X trigger="auto" /></TokenInputTokenRemove>
        </TokenInputToken>
      )}
    >
      <TokenInputEditor className="textarea" aria-label="评审留言" placeholder="输入留言…" />
    </TokenInput>
  );
}
