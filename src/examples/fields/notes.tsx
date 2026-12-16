import { Textarea } from '@ui-sdk/react/textarea';

export const meta = {
  order: 2,
  label: '备注与地址',
  note: '多行文本自己撑高；输入框里的前后缀只说明格式，不进入取值。',
};

export default function FieldsNotes() {
  return (
    <div className="grid">
      <label className="field">
        <span className="field-label">备注</span>
        <Textarea placeholder="补充上下文，方便团队接手。" rows={3} />
        <span className="field-hint">只有成员能看到这段说明。</span>
      </label>
      <label className="field">
        <span className="field-label">项目地址</span>
        <span className="input-group">
          <span className="input-addon">app.example.com/</span>
          <input className="input" defaultValue="snowdrop-ui" aria-label="项目路径" />
          <span className="input-addon">.json</span>
        </span>
        <span className="field-hint">前后缀只说明格式，不进入输入值。</span>
      </label>
    </div>
  );
}
