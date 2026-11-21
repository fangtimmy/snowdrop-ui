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

## 批次 B · 浮层与分段控制

- Tooltip、Popover、Segmented Control 直接使用 SDK 部件，样式只匹配 `data-slot` 和公开变量。
- 浮层外观：提示用反色小胶囊；面板为白/深表面、浅描边和浮层阴影，进出场用 `data-starting-style` / `data-ending-style`。
- **锚点与缩放分离**：`PopoverTrigger` 外层加 `.popover-anchor`，`PopoverContent` 用 `anchor="#id"` 定位。按钮按下缩到 `.97` 时，面板和 `--anchor-width` 都不再变化；有真实浏览器测试覆盖。
- 分段控制：滑块由 SDK 测量并写入 `--segmented-control-indicator-*`；选中悬停只加深滑块，未选中悬停只加深文字；按下 `scale: .96`。
- 侧栏主题切换改用同一个分段控制，去掉临时按钮组样式。
- 工具栏组合（`.toolbar` + `.toolbar-separator`）把图标按钮、分段控制、Popover 和 Tooltip 放在一条操作带里。
- 验证：typecheck 与 16 项浏览器测试通过，覆盖悬停/键盘提示、面板关闭与焦点返回、按下时面板不位移、分段滑块与方向键、隐藏原生 radio。
