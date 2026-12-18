# 应用模板与预制块

在手册的「模板总览」`/templates` 搜索应用模板和预制块。每个预制块的 `/templates/blocks/:id` 页面包含示例和可复制的单文件源码。

应用详情页 `/templates/apps/:id` 支持桌面、平板、手机预览和源码浏览。「独立打开」进入 `/templates/apps/:id/preview`。「下载 ZIP」获取完整 Atlas 示例工程，含当前样式、动效和手册使用的 SDK 版本。解压后运行 `bun install`、`bun run dev`，构建用 `bun run build`。

| 应用 ID | 可以尝试 |
| --- | --- |
| `projects`、`dashboard`、`settings` | 同一个工作区的三个入口。新增任务、调整阶段、查看到期分布、编辑成员角色和通知偏好。 |
| `inbox`、`chat` | 收藏、归档、保存草稿、附加文本、模拟收发邮件和流式回复。 |
| `files`、`knowledge` | 整理文件和文章、讨论、还原旧版本、导入和导出文本。 |
| `crm`、`finance` | 跟进客户、记录收支、调整预算、筛选和导出 CSV。 |
| `console` | 分环境模拟部署、查看日志和回滚。 |

数据保存在当前站点的 localStorage，使用 `snowdrop:atlas:v1:` 前缀。演示不连接邮件、模型、部署或身份服务。账户菜单的「恢复演示数据」会清空所有 Atlas 场景的本地修改。仅使用演示数据。

`blocks/` 下每个 TSX 可单独复制，依赖已发布的组合样式，不依赖手册或其它块。`apps/` 是多文件应用，保留相对路径。两者都不作为 React 组件从 npm 导出。更新画廊图片时先构建手册，再运行 `bun scripts/template-shots.ts projects dashboard`（参数是场景 ID）。

## 原有页面骨架

两套可直接复制的页面骨架，使用 `snowdrop-ui` 的样式和 UI SDK 组件。

| 文件 | 内容 |
| --- | --- |
| `workbench.tsx` | 工作台 / 项目列表：侧栏、页头、指标、筛选、搜索、表格、分页 |
| `settings.tsx` | 设置 / 通知：设置导航、提醒开关、工作区字段、保存状态 |
| `templates.css` | `.tpl-*` 页面外壳、侧栏、顶栏和容器查询 |

## 接入

在应用入口导入设计系统样式，再把 `templates.css` 放在应用样式之后：

```tsx
import 'snowdrop-ui/styles.css';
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

- 数据：`workbench.tsx` 的本地数据驱动计数、筛选与分页；搜索和筛选会回到第一页。「新建项目」演示把项目加入本次预览，不会持久化。
- 路由：侧栏暂以非交互文本预览，接入时换成路由链接并保留 `aria-current="page"`。未接通的「导入」「通知」明确禁用。
- 设置：`settings.tsx` 区分草稿与本次预览中保存的值；取消恢复上次保存。接入时把保存换成真实请求，仅在成功后更新已保存值。
- 移动端：窄于 700px 时侧栏隐藏；在顶栏加菜单按钮，接抽屉或移动导航。

## 约定

- 只改 `.tpl-*` 布局，不复制按钮、面板或表格的视觉规则。
- 页面外壳用容器查询响应自身宽度，因此同一份模板可以放在整页、预览框或分栏里。
- 预览高度：工作台 620px，设置 720px；独立页面用 `100dvh`。
