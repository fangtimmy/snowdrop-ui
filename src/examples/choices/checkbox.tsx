import { useEffect, useRef } from 'react';

export const meta = {
  order: 1,
  label: '复选',
  note: '勾选、半选、未选和禁用四个状态；半选表示“选了一部分”。',
};

export default function ChoicesCheckbox() {
  const indeterminate = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (indeterminate.current) indeterminate.current.indeterminate = true;
  }, []);

  return (
    <div className="choice-stack">
      <label className="choice">
        <input className="checkbox" type="checkbox" defaultChecked />
        <span>在列表中显示图标</span>
      </label>
      <label className="choice">
        <input className="checkbox" type="checkbox" ref={indeterminate} />
        <span>选择全部成员</span>
      </label>
      <label className="choice">
        <input className="checkbox" type="checkbox" />
        <span>在卡片中显示摘要</span>
      </label>
      <label className="choice">
        <input className="checkbox" type="checkbox" disabled />
        <span>同步到团队（需要管理员）</span>
      </label>
    </div>
  );
}
