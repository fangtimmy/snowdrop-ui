import { TokenInput, TokenInputEditor, TokenInputToken, TokenInputTokenRemove } from '@ui-sdk/react/token-input';
import { X } from 'lucide-react';
import { Demo, Snippet } from './parts';

export const meta = {
  id: 'token-input',
  group: '输入',
  order: 11.5,
  title: '行内标记输入',
  note: '把光标放在文件名末尾，继续输入文字，或按 Backspace 移除整个引用。按 Ctrl+Z 或 ⌘Z 撤销。',
};

export default function Demo_token_input() {
  return (
    <>
      <Demo label="评审留言">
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
      </Demo>
      <Snippet code={`import {
  TokenInput, TokenInputEditor, TokenInputToken, TokenInputTokenRemove,
} from "@ui-sdk/react/token-input";
import { X } from "lucide-react";

export const ReviewComment = () => (
  <TokenInput
    defaultValue={["请核对 ", { type: "file", value: "docs/reference.md", label: "reference.md" }]}
    getTokenDescription={(token) => token.type === "file" ? "文件" : token.type}
    renderToken={(token) => (
      <TokenInputToken>
        {token.label}
        <TokenInputTokenRemove><X aria-hidden="true" /></TokenInputTokenRemove>
      </TokenInputToken>
    )}
  >
    <TokenInputEditor className="textarea" aria-label="评审留言" placeholder="输入留言…" />
  </TokenInput>
);`} />
    </>
  );
}
