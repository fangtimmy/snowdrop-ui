import { TokenInput, TokenInputEditor, TokenInputToken, TokenInputTokenRemove } from '@ui-sdk/react/token-input';
import { X } from 'kubai-icons-react/line';

export const meta = {
  order: 3,
  label: '无效成员',
  note: '吴桐已离开团队：标记留在输入里但画上红色虚线，退格删掉整块，或点 × 重选。',
};

export default function TokenInputInvalid() {
  return (
    <div className="field">
      <span className="field-label">评审人</span>
      <TokenInput
        defaultValue={[
          { type: 'mention', value: 'lin', label: '林知' },
          { type: 'mention', value: 'wu', label: '吴桐', status: 'unresolved' },
          ' ',
        ]}
        getTokenDescription={(token) => token.status === 'unresolved' ? '成员，已不在团队' : '成员'}
        renderToken={(token) => (
          <TokenInputToken>
            {token.label}
            <TokenInputTokenRemove><X trigger="auto" /></TokenInputTokenRemove>
          </TokenInputToken>
        )}
      >
        <TokenInputEditor aria-label="评审人" aria-invalid="true" placeholder="添加成员…" />
      </TokenInput>
      <p className="field-error">吴桐已离开「设计系统」团队，请换成在场成员再提交。</p>
      <p className="field-hint">输入框仍然可用；提交之前把无效的标记去掉即可。</p>
    </div>
  );
}
