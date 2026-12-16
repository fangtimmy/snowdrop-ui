import { Input } from '@ui-sdk/react/input';

export const meta = {
  order: 4,
  label: '表面层级',
  note: '同一输入框落在浅色或深色的次级表面时，自动与容器区分，不需要给字段加变体。',
};

export default function ProjectSurfaces() {
  return (
    <div className="grid">
      <div className="surface panel-body">
        <label className="field">
          <span className="field-label">项目名称</span>
          <Input defaultValue="设计系统" />
        </label>
      </div>
      <div className="surface panel-body" data-variant="secondary">
        <label className="field">
          <span className="field-label">发布标题</span>
          <Input defaultValue="设计系统 2.0 · 组件体验与无障碍改进" />
        </label>
      </div>
    </div>
  );
}
