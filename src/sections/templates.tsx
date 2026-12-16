import { SettingsTemplate } from '../../templates/settings';
import { WorkbenchTemplate } from '../../templates/workbench';
import { Demo, Snippet } from './parts';

/** The `templates` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'templates',
  group: '模板',
  order: 46,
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
          <Snippet code={`export const SettingsPage = () => (
  <main style={{ minBlockSize: "100dvh" }}>
    <h1>工作区设置</h1>
    <section className="panel">
      <div className="panel-head"><h2 className="panel-title">通知</h2></div>
      <div className="panel-body">
        <label className="settings-row">
          每周摘要
          <input className="switch" type="checkbox" role="switch" defaultChecked />
        </label>
      </div>
    </section>
  </main>
);`} />
        
    </>
  );
}
