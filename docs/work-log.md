# 迭代工作日志

当前目标见 [设计架构与实施计划](design-architecture.md)。每批次以独立提交保存；状态和验证随提交更新。

## 批次 0 · 设计约定与参照调研

- 已确定：原生 HTML、无前缀组件类、语义变体、显式通用作用域；组合组件共享稳定规则，Blocks / Templates 以源码交付。
- [shadcn/ui](https://ui.shadcn.com/docs) 的 Open Code 启发 Blocks 的交付方式；[Button Group](https://ui.shadcn.com/docs/components/base/button-group) 区分操作组与选择组。这里不引入 registry、CLI、React，也不预设 joined、嵌套分隔或统一 ARIA 角色。
- [HeroUI](https://heroui.com/en/docs/react/getting-started/design-principles) 的渐进披露、可预测行为与样式/逻辑分离适用于本项目。保留基本 HTML 默认写法，不复制 BEM 变体、状态镜像或组件规模。
- Vercel 的 [AI SDK UI](https://ai-sdk.dev/docs/ai-sdk-ui/chatbot) 区分提交、响应与失败；[AI Elements（shadcn/ui）](https://ui.shadcn.com/docs/ai-elements) 则将消息、输入区等作为源码组合。模板借鉴可区分的状态和独立的界面区域，不引入 SDK、协议或模型依赖。
- 验证：文档改动通过 `git diff --check`。开始时仓库只有 0.1 基线提交，实际安装与浏览器测试已在本机 Chrome 验证。

下一批：中和浅深主题的中性表面，修复三处已复现的交互问题。
