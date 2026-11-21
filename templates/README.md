# 页面模板

两套可直接复制的页面骨架，使用 `design-system` 的样式和 UI SDK 组件。

| 文件 | 内容 |
| --- | --- |
| `workbench.tsx` | 工作台 / 项目列表：侧栏、页头、指标、筛选、搜索、表格、分页 |
| `settings.tsx` | 设置 / 通知：设置导航、提醒开关、工作区字段、保存状态 |
| `templates.css` | `.tpl-*` 页面外壳、侧栏、顶栏和容器查询 |

## 接入

在应用入口导入设计系统样式，再把 `templates.css` 放在应用样式之后：

```tsx
import 'design-system/styles.css';
import './templates.css';

import { WorkbenchTemplate } from './templates/workbench';

export default function App() {
  return (
    <div className="app-shell">
      <WorkbenchTemplate />
    </div>
  );
}
```

```css
.app-shell { block-size: 100dvh; }
```

`.tpl` 会填满父容器；主区自己滚动，侧栏保持不动。把父容器设成 `100dvh` 就是整页应用。

## 替换什么

- 数据：`workbench.tsx` 里的 `projects`、指标数字和分页页数。
- 路由：侧栏的 `href` 目前指向 `#templates` 并阻止跳转，换成你的路由链接。
- 操作：「新建项目」「导入」「通知」是占位按钮，接上对话框、页面或命令面板。
- 设置：`settings.tsx` 的 `onSubmit` 目前只切换保存状态，换成真实请求；字段名已经写在 `name` 上。
- 移动端：窄于 700px 时侧栏隐藏；在顶栏加菜单按钮，接抽屉或移动导航。

## 约定

- 只改 `.tpl-*` 布局，不复制按钮、面板或表格的视觉规则。
- 页面外壳用容器查询响应自身宽度，因此同一份模板可以放在整页、预览框或分栏里。
- 预览高度：工作台 620px，设置 720px；独立页面用 `100dvh`。
