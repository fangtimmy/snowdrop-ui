# 迭代工作日志

当前目标见 [设计架构与实施计划](design-architecture.md)。每批次以独立提交保存；状态和验证随提交更新。

## 批次 0 · 设计约定与参照调研

- 已确定：原生 HTML、无前缀组件类、语义变体、显式通用作用域；组合组件共享稳定规则，Blocks / Templates 以源码交付。
- [shadcn/ui](https://ui.shadcn.com/docs) 的 Open Code 启发 Blocks 的交付方式；[Button Group](https://ui.shadcn.com/docs/components/base/button-group) 区分操作组与选择组。这里不引入 registry、CLI、React，也不预设 joined、嵌套分隔或统一 ARIA 角色。
- [HeroUI](https://heroui.com/en/docs/react/getting-started/design-principles) 的渐进披露、可预测行为与样式/逻辑分离适用于本项目。保留基本 HTML 默认写法，不复制 BEM 变体、状态镜像或组件规模。
- Vercel 的 [AI SDK UI](https://ai-sdk.dev/docs/ai-sdk-ui/chatbot) 区分提交、响应与失败；[AI Elements（shadcn/ui）](https://ui.shadcn.com/docs/ai-elements) 则将消息、输入区等作为源码组合。模板借鉴可区分的状态和独立的界面区域，不引入 SDK、协议或模型依赖。
- 验证：文档改动通过 `git diff --check`。开始时仓库只有 0.1 基线提交，实际安装与浏览器测试已在本机 Chrome 验证。

## 批次 1 · 中性表面与控件状态

- 浅深主题的六个中性背景角色改为灰阶；保持现有强调色、尺寸和按压手感。
- 危险按钮在默认深色下使用高对比前景，各按钮变体从内部变量取得悬浮和按下背景；错误输入仍显示独立的键盘焦点轮廓。
- 验证：`bun run typecheck` 和 `CHROMIUM_PATH=/opt/google/chrome/chrome bun run test` 均通过。新增浅深灰阶断言、默认深色危险对话框 axe、Space 实际按下与错误字段的 Tab 焦点回归。

下一批：改为通用作用域，补上 Button Group，并将业务与演示样式移回其所有者。外部组件库作为思路和组件覆盖的参照，不作为视觉或交互手感的标准。
