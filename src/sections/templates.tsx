import { SettingsTemplate } from '../../templates/settings';
import { WorkbenchTemplate } from '../../templates/workbench';
import { Demo, Snippet } from './parts';

/** The `templates` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'templates',
  group: '模板',
  order: 27,
  title: '页面模板',
  note: '两套可直接复制的页面骨架：导航、页头、数据区和设置面板都由现有类和 SDK 组件组成。',
};

export default function Demo_templates() {
  return (
    <>
          <Demo label="工作台 · 项目列表">
            <div className="template-frame"><WorkbenchTemplate /></div>
          </Demo>
          <Demo label="设置 · 通知">
            <div className="template-frame template-frame-tall"><SettingsTemplate /></div>
          </Demo>
          <Snippet code={'// templates/workbench.tsx\n// templates/settings.tsx\n// templates/templates.css\n\n// 替换数据、路由和主操作，保留 .tpl-* 布局与设计系统类名。\n// 预览容器需要固定高度；独立页面用 block-size: 100dvh。'} />
        
    </>
  );
}
