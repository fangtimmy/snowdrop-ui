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

## 批次 2 · 公共样式边界

- 显式作用域统一为 `data-ui`；加上独立的组合样式层和 `.button-group`，由设置确认与三栏分页实用验证。Tabs 继续作为独立可选行为，不进入基础运行时。
- Dialog 与侧开面板共享标记；用原生 Popover 加 ghost Button 替代假菜单。表格紧凑度成为表格自己的选择，选中行和业务分类由页面表达。
- 手册和模板各自接回布局尺寸、任务状态、装饰标签、分页、加载与空状态样式。取消无示例的品牌预设和危险 ghost 变体，保留项目原有按压反馈。生产公共 CSS 从约 6.8 kB 降为约 4.9 kB gzip。
- 验证：类型检查、实际打包后的两套独立模板、浏览器回归均通过；新增 tokens-only、无 JS 按钮组、默认和显式 secondary 等价，以及表格密度验证。

## 批次 3 · Blocks 与独立对话模板

- 消息气泡和输入区的 HTML/CSS 作为模板目录下可单独复制的源码。手册展示与剪贴板操作、完整模板引用同一份片段；Blocks 不在 npm tarball 中。
- 对话页支持桌面与窄屏目录、分会话草稿、附件名、发送状态与确认失败后的安全重试。全部是内存演示，明确不上传、不持久化、不依赖后端或 AI SDK。
- 验证：类型检查、剪贴板复制、第三个独立安装后的模板测试通过。Chrome 复核桌面与手机截图；覆盖草稿切换、附件、失败保留、成功提交、移动目录焦点与浅深 axe。

## 批次 4 · 0.2 回归与交付

- 手册导航区分基础组件、组合组件与源码起点，并说明 Button Group 的约束。补上 [0.1 → 0.2 迁移记录](../CHANGELOG.md)；版本号已在仓库更新，未发布到任何注册表。
- 组件布局不再覆盖 HTML 的 `hidden`；Switch 旋钮支持 RTL。修复手册面包屑在 320px、放大文字时造成的整页横向滚动。
- 验证：`bun run typecheck`、实际 Chrome 中的 `bun run test`、`bun pm pack --dry-run`。覆盖无 JS 样式、独立 token、真实 Space 按压、强制颜色中的焦点、320px 与 200% 字号，以及从 tarball 安装后独立构建三个模板。公共 CSS 约 5.0 kB gzip，不含手册、Blocks 或模板。

**0.2 基线**：未做多浏览器或屏幕阅读器实测，不能把 axe 通过等同于完整的可访问性审计；默认控件描边仍沿用原本的低对比观感，可用系统增强对比或部署项目自己的 token。

## 批次 5 · 手册入口与可下载起步项目

- 手册首页先展示三种真实页面的用途、结构预览和入口，保留快速接入、Blocks 与色板章节。视觉仍使用本库 token。
- 三栏、设置和对话都有源码包，包含项目清单、开发和构建命令，以及一份此版本的本地样式包。开发服务器和生产静态构建均提供下载，不新增运行时依赖。
- 验证：类型检查、Chrome 中三个真实下载、解压后各自 `bun install` / `bun run build`，以及在子路径访问独立产物均通过。检查了桌面手册截图，也实测了开发服务器的三个下载端点。

## 批次 6 · 输入组

- 手册两个搜索样式与三栏模板的搜索外壳原来各自维护。抽成 `.input-group`，只组合一个输入框与可选的非交互内容；手册另用金额演示它不依赖搜索。
- 原生输入仍是标签、大小、禁用、错误的唯一来源；给组边界展示悬浮、错误和键盘焦点，不增加状态属性或 JS。
- 验证：新增组边界在悬浮、错误、焦点和禁用下的浏览器回归；三栏仍保持 30px 外高。类型、Chrome、模板和打包检查通过。公共 CSS 约 5.15 kB gzip。
