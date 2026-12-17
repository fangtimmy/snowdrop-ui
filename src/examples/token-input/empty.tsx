import { TokenInput, TokenInputEditor, TokenInputToken, TokenInputTokenRemove } from '@ui-sdk/react/token-input';
import { X } from 'lucide-react';

export const meta = {
  order: 4,
  label: '空字段',
  note: '一个标记都没有时，占位提示是框里唯一的一行字；填进去以后才轮到标记。',
};

export default function TokenInputEmpty() {
  return (
    <TokenInput
      getTokenDescription={(token) => token.type === 'mention' ? '成员' : token.type === 'project' ? '项目' : '文件'}
      renderToken={(token) => (
        <TokenInputToken>
          {token.label}
          <TokenInputTokenRemove><X aria-hidden="true" /></TokenInputTokenRemove>
        </TokenInputToken>
      )}
    >
      <TokenInputEditor className="textarea" aria-label="通知范围" placeholder="输入姓名、项目或文件名…" />
    </TokenInput>
  );
}
