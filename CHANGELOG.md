# 变更记录

## 0.3.0 · React 重建

从零重写为 React 19 的样式层，旧的 HTML/Vue 兼容实现留在 Git 历史中。

- 只交付 CSS 和使用约定；交互、状态、定位与表单几何由 `@ui-sdk/react` / `@ui-sdk/core` 提供。
- 不导入 `@ui-sdk/core/web.css`；样式匹配 `data-slot`、状态属性与 `--segmented-control-indicator-*`、`--active-tab-*` 等公开变量。
- 新 token：中性灰结构、单一强调色、30px 控件、6px 圆角、11–14.5px 界面字号；浅深主题共用语义名。
- 按钮：默认 `secondary`，另有 `primary`、`ghost`、`danger`；`sm` / `lg` / `icon` / `icon-sm`。处理中与禁用沿用 SDK 的 `data-pending` 与原生禁用状态。
- 标签合并为 `.badge`，`secondary` / `outline` / `ghost` / `solid`、四种色调与 `data-shape="pill"` 独立组合。
- 新增 Tooltip、Popover、Segmented Control、Toolbar、原生表单控件、Dialog、Tabs、Calendar 与 Date Picker 样式。
- Popover 触发按钮按下缩放时，用 `.popover-anchor` 与 `anchor="#id"` 保持面板不位移。
- 移除旧版的 0.2.0 行为模块、模板下载与纯 HTML 入口。

已验证 `@ui-sdk/react` / `@ui-sdk/core` `0.1.0-beta.13`。beta 版本的 API 可能变化，升级前请重跑浏览器测试。
