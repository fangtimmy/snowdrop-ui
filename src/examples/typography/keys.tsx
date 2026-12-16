export const meta = {
  order: 3,
  label: '快捷键',
  note: '单个键帽用原生 kbd，组合键保留各自的按键名称；样式不注册快捷键。',
};

export default function TypographyKeys() {
  return (
    <div className="stack">
      <div className="spread">
        打开搜索
        <span className="row"><kbd className="kbd">Ctrl</kbd> + <kbd className="kbd">K</kbd></span>
      </div>
      <div className="spread">打开选中项 <kbd className="kbd">Enter</kbd></div>
      <div className="spread">取消操作 <kbd className="kbd">Esc</kbd></div>
    </div>
  );
}
