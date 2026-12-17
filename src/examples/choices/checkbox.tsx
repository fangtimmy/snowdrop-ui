import { useEffect, useRef } from 'react';

export const meta = {
  order: 4,
  label: '复选',
  note: '勾选、半选、未选和禁用四个状态；半选表示“选了一部分”。',
};

export default function ChoicesCheckbox({
  indeterminate = true, disabled = false,
}: {
  indeterminate?: boolean;
  disabled?: boolean;
}) {
  const mixed = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (mixed.current) mixed.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <div className="choice-stack">
      <label className="choice">
        <input className="checkbox" type="checkbox" disabled={disabled} defaultChecked />
        <span>在列表中显示图标</span>
      </label>
      <label className="choice">
        <input className="checkbox" type="checkbox" disabled={disabled} ref={mixed} />
        <span>选择全部成员</span>
      </label>
      <label className="choice">
        <input className="checkbox" type="checkbox" disabled={disabled} />
        <span>在卡片中显示摘要</span>
      </label>
      <label className="choice">
        <input className="checkbox" type="checkbox" disabled />
        <span>同步到团队（需要管理员）</span>
      </label>
    </div>
  );
}
