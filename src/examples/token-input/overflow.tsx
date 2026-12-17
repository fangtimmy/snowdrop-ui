import { TokenInput, TokenInputEditor, TokenInputToken, TokenInputTokenRemove } from '@ui-sdk/react/token-input';
import { X } from 'kubai-icons-react/line';

export const meta = {
  order: 2,
  label: '满屏标记',
  note: '12 个标记排不下一行就换行，字段跟着长高，每个标记仍留在文字基线上。',
};

const marked = [
  { type: 'mention', value: 'lin', label: '林知' },
  { type: 'mention', value: 'chen', label: '陈默' },
  { type: 'mention', value: 'zhou', label: '周野' },
  { type: 'mention', value: 'wu', label: '吴桐' },
  { type: 'project', value: 'design-system', label: '设计系统' },
  { type: 'project', value: 'release-panel', label: '发布面板' },
  { type: 'project', value: 'handbook', label: '手册改版' },
  { type: 'project', value: 'mobile-console', label: '移动端工作台' },
  { type: 'project', value: 'billing', label: '计费后台' },
  { type: 'project', value: 'member-directory', label: '成员目录' },
  { type: 'project', value: 'audit-log', label: '审计日志' },
  { type: 'file', value: 'docs/reference.md', label: 'reference.md' },
];

export default function TokenInputOverflow() {
  return (
    <TokenInput
      defaultValue={['2026-11-12 发布通知：', ...marked]}
      getTokenDescription={(token) => token.type === 'mention' ? '成员' : token.type === 'project' ? '项目' : '文件'}
      renderToken={(token) => (
        <TokenInputToken>
          {token.label}
          <TokenInputTokenRemove><X trigger="auto" /></TokenInputTokenRemove>
        </TokenInputToken>
      )}
    >
      <TokenInputEditor className="textarea" aria-label="通知范围" placeholder="添加成员、项目或文件…" />
    </TokenInput>
  );
}
