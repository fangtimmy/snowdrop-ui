# 重建工作日志

新分支 `react` 从零重建，旧实现留在 `main` 作为视觉与交互参考。

## 批次 A · 视觉基线

- 新建 React 19 + Vite 工程，UI SDK `0.1.0-beta.13` 只作为运行时交互底座；生产样式不导入 `@ui-sdk/core/web.css`。
- 重新定义 token：中性灰结构、单一强调色、30px 控件、6px 圆角、11–14.5px 界面字号；浅深主题共用语义名。
- 按钮直接使用 `@ui-sdk/react/button`，外观用 `[data-slot]`、`data-variant`（`secondary` 默认 / `primary` / `ghost` / `danger`）和 `data-size`（`sm` / 默认 / `lg` / `icon` / `icon-sm`）表达。
- 处理中与禁用来自 SDK/DOM 真实状态（`data-pending`、`aria-busy`、`:disabled`），不新增 `variant="loading"`。
- 标签合并为一个 `.badge`，变体与色调、形状独立组合。
- 手册首批包含基础色板、字号尺度、按钮和标签；浅色、深色和 320px 宽度由浏览器测试覆盖。
- 验证：`bun run typecheck`、`bun run test`（构建后的真实 Chromium）。
