import { Button } from '@ui-sdk/react/button';

export const meta = {
  order: 1,
  label: '上传抽屉',
  note: '打开后停在底部的一张表：标题、两个字段、一行动作。抽屉是窗口层，这里把它的内容平铺出来。',
};

export default function DrawerUpload() {
  return (
    <div className="panel">
      <div className="panel-head">
        <div>
          <p className="panel-title">上传设计交付</p>
          <p className="panel-description">拖住手柄可以把它收起；单个文件不超过 25 MB。</p>
        </div>
      </div>
      <div className="panel-body">
        <div className="grid">
          <label className="field">
            <span className="field-label">文件名</span>
            <input className="input" defaultValue="设计交付-v3" />
          </label>
          <label className="field">
            <span className="field-label">上传到</span>
            <input className="input" defaultValue="设计系统 / 交付" />
          </label>
        </div>
      </div>
      <div className="panel-footer">
        <Button data-variant="ghost">取消</Button>
        <Button data-variant="primary">开始上传</Button>
      </div>
    </div>
  );
}
