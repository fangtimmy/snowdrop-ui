export const meta = {
  order: 3,
  label: '开关',
  note: '设置项立刻生效，不配保存按钮：标签在左、控件在右，开关本身就是提交。',
};

export default function ChoicesSwitch() {
  return (
    <div className="choice-stack">
      <label className="settings-row">
        <span className="settings-copy">
          <span className="field-label">桌面通知</span>
          <span className="field-hint">只在被提及时提醒。</span>
        </span>
        <input className="switch" type="checkbox" role="switch" defaultChecked />
      </label>
      <label className="settings-row">
        <span className="settings-copy">
          <span className="field-label">自动归档</span>
          <span className="field-hint">完成 30 天后收进归档。</span>
        </span>
        <input className="switch" type="checkbox" role="switch" />
      </label>
    </div>
  );
}
