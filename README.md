# Design System

一套用于桌面工作台的设计规范。手册直接复现参考设计系统页的视觉规格：252px 侧栏、46px 顶栏、14 色格、13.5px 正文、30px 默认控件；保留原始浅深配色、边界、阴影和控件状态。命名、文案、导航内容和演示数据独立于参考应用。**CSS 是复用入口**；没有 React 封装，静态组件和原生控件不需要运行时。标签页方向键与面板切换提供独立的可选模块。

> 下一版的分层、公开 API 边界与实施顺序见 [设计架构与实施计划](docs/design-architecture.md)。下文描述当前版本。

## 查看手册

```sh
bun install --frozen-lockfile
bun run dev
```

打开 Vite 输出的地址。`bun run build` 生成可部署到静态站点的 `dist/handbook/`；`bun run preview` 预览构建结果。手册含设计变量、组件变体和 HTML 片段；生产构建也包含两个独立的页面模板，不访问后端。

## 在项目里复用

使用打包器时，从同级项目 `bun add ../design-system` 后导入：

```js
import 'design-system/styles.css';
```

纯 HTML 可以把整个 `styles/` 目录放在静态资源里（保留其中的相对路径）：

```html
<link rel="stylesheet" href="./styles/index.css">
<main class="design-system">
  <button type="button" class="button" data-variant="primary">保存</button>
  <button type="button" class="button">取消</button>
</main>
```

React 使用同一结构，把 HTML 的 `class` 改成 `className` 即可。不使用组件样式时，可只引入 `design-system/tokens.css`。包的运行时没有依赖；手册的字体不随 CSS 库发布，宿主可以使用系统字体或自行加载自托管字体。使用 `@scope`、`light-dark()` 和级联层，面向当前主流浏览器，不为旧 WebView 自动回退。

### 作用域、主题与密度

- 把 `.design-system` 挂在 `<html>` 上全站启用，或用在单个区域中渐进接入。作用域外的同名类不会获得库的组件样式；作用域内使用通用类名时，仍要检查宿主 CSS 冲突。库不做全局 reset。
- 作用域根节点提供基础字体、文字颜色与画布背景。作用域内的原生控件继承字体和文字颜色，并获得焦点样式；裸 `button` 不获得 `.button` 的外观。
- `data-theme="light"` / `"dark"` 固定明暗；省略或用 `system` 跟随系统。标准按钮高 30px，小号 26px，大号 36px。`data-density="compact"` 将列表行高从 40px 收紧至 34px、看板卡内距从 10px 收紧至 8px，不改变按钮和字号；`data-sidebar="compact"` 单独将侧栏行高从 30px 收紧至 26px。
- `data-contrast="more"` 或系统提高对比度偏好会增强控件边界，并增强信息标签文字和深色主题危险按钮前景的对比度。默认保留原稿的低对比度边界和危险按钮白字；有无障碍合规要求时应启用增强并验证实际页面。可用 `data-contrast="regular"` 显式查看原始配色。
- 覆盖变量时在自己的作用域根节点写规则。例如更换主题强调色时同时校验 `--color-accent` 与 `--color-on-accent`。文本要能读清，键盘焦点必须仍然可辨。

### 设计变量

| 用途 | 变量 |
| --- | --- |
| 页面和内容层 | `--color-canvas`、`--color-sidebar`、`--color-surface`、`--color-subtle`、`--color-hover`、`--color-sunken` |
| 边界 | `--color-line` 用于分隔和卡片；`--color-control-line` 用于必须可识别的控件边界 |
| 文字与强调 | `--color-text`、`--color-muted`、`--color-accent`、`--color-on-accent`、`--color-focus` |
| 反馈 | `--color-success`、`--color-warning`、`--color-danger` / `--color-on-danger`、`--color-info` |
| 排版与节奏 | `--font-sans` / `--font-mono`、`--text-2xs` 到 `--text-2xl`、`--leading`、`--space-*`（4px 基准） |
| 控件与层次 | `--control-sm` / `--control-md` / `--control-lg`、`--radius-*`、`--shadow-small` / `--shadow-overlay` |
| 动效 | `--motion-fast`、`--motion-ease`；系统减少动态效果时停用非必要过渡及旋转 |

别让业务页面重写同一种按钮的内边距或焦点；页面负责布局，组件负责自己的视觉。`--_` 开头的组件变量属于实现细节，不是定制入口。

### 标记约定

| 组件 | 外观和结构 | 行为和语义 |
| --- | --- | --- |
| `.button` | 默认次要；`data-variant="primary"` / `ghost` / `danger` / `danger-ghost`；`data-size="small"` / `large`；`data-icon-only` | 动作用 `<button>`，跳转用有 `href` 的 `<a>`；图标按钮提供可访问名称。禁用优先用 `disabled`；`aria-busy` 只呈现处理中，不阻止重复提交。使用 `aria-disabled` 保留焦点时，调用方必须拦截激活。 |
| `.field` | `.field-label` + `.input` / `.select` / `.textarea` + 可选 `.field-description`、`.field-error` | `label[for]` 关联唯一 `id`；`aria-describedby` 指向说明与当前可见错误；错误出现时设置 `aria-invalid`。只读和禁用使用原生属性。`.input`、`.select` 支持 `data-size`。 |
| `.choice` | 包住原生 `.checkbox` / `.radio` / `.toggle` 和标签文字 | 同组单选使用同一 `name`，并用 `fieldset` / `legend` 提供组名。 |
| `.badge`、`.notice` | 默认中性；`data-tone="success"` / `warning` / `danger` / `info`；提示标题用 `.notice-title` | 用文字表达状态。静态提示不必使用 live region；异步更新按需要使用 `role="status"` 等语义。 |
| `.card`、`.dialog` | 卡片组织内容；原生 `<dialog>` 内可用 `.dialog-title`、`.dialog-description`、`.dialog-actions` | 用 `showModal()` 打开，提供 dialog 的可访问名称，关闭后回到触发处。危险确认优先聚焦取消；不要靠样式假装是模态框。 |
| `.navigation-item` | 带文字的导航行，可选装饰图标 | 用真实链接导航；当前页面用 `aria-current="page"`，页内位置用 `aria-current="location"`。不换页的筛选可用原生按钮和 `aria-current="true"` 标记当前分类。 |
| `.segmented` / `.segment`、`.tabs` / `.tab` | 选中态分别使用 `aria-pressed="true"`、`aria-selected="true"` | 标签页可用 `mountTabs` 处理方向键、焦点与面板切换；CSS 本身不接管交互。 |
| `.tag`、`.pill`、`.chip`、`.avatar`、`.progress` | 展示标记、筛选条件、头像和进度 | 状态配文字；进度使用原生 `<progress>`。 |
| `.search-field` + `.input` | 带搜索图标的输入框 | 使用 `<input type="search">` 并关联标签；查什么、何时发请求由项目决定。 |
| `.dropdown` / `.dropdown-item` | 用 `popover` 显示操作列表，破坏性操作用 `data-variant="danger"` | 用 `popovertarget` 连接触发器。Tab 浏览原生按钮或链接，Esc 或点击外部关闭；不是 ARIA 菜单，不应加 `role="menu"`。 |
| `.table-wrap` / `.table` | 表格容器；`data-variant="grid"` 加列分隔，`striped` 加交替底色 | 用原生表头；`data-align="end"` 可对齐数字。`.table-wrap` 管窄屏滚动；排序和取数由项目处理。 |
| `.pagination` | 分页按钮和 `.pagination-label` | 用有名称的 `<nav>`，原生 `disabled` 表示无上一页或下一页；数字页用 `aria-current="page"`。 |
| `.empty-state` / `.skeleton` | 空状态支持 `data-size="small"`、错误时 `data-tone="danger"`；占位支持 `title`、`short`、`avatar` | 空状态给出文字与下一步；占位本身 `aria-hidden="true"`，加载区域用 `aria-busy`。 |
| `.drawer` | 抽屉，`data-side="start"` 改为行首侧，`data-size="small"` 变窄 | 用原生 `<dialog>`，按需用 `commandfor` 或 `showModal()` 打开；结构用 `.drawer-header`、`.drawer-title`、`.drawer-body`、`.drawer-footer`。 |
| `.accordion` | 折叠区 | 用原生 `<details>` 和 `<summary class="accordion-summary">`。 |

`.task-card`、`.task-row`、`.task-table` 保留现有工作台示例兼容；做通用页面优先用 `.card` 与 `.table`。

### 按需挂载标签页

```js
import { mountTabs } from 'design-system/tabs';

const unmount = mountTabs(document.querySelector('[role="tablist"]'));
// 框架卸载或替换标签页节点前：unmount();
```

每个 `button[role="tab"]` 有唯一 `id`，用 `aria-controls` 指向 `role="tabpanel"`，面板再用 `aria-labelledby` 指回按钮。初始选中项用 `aria-selected="true"`，非当前面板标 `hidden`。模块只操作传入的这一组，不扫描页面、不依赖框架。

## 复制页面模板

- [`templates/three-column`](templates/three-column)：可筛选和分页的三栏列表详情；窄屏按需打开目录与详情。
- [`templates/settings`](templates/settings)：分组设置、校验、开关、保存反馈与危险确认。

模板不是库的布局接口。栏宽、断点、示例数据和保存逻辑都留在模板目录，组件库安装包不包含这些页面。复制方法见 [`templates/README.md`](templates/README.md)。

组合示例不是新组件 API。设置表单把字段错误放在该字段旁，把操作结果放在保存键旁；输入区让附件和阻塞原因独立于正文，结果待确认时保留草稿，不默认提示立即重试。

## 校验

```sh
bun run typecheck
bun x --bun playwright install chromium
bun run test
bun pm pack --dry-run
```

已有 Chromium 或 Chrome 时，也可以运行 `CHROMIUM_PATH=/path/to/chrome bun run test`，无需另外下载。

浏览器测试覆盖构建版手册、主题、移动布局、键盘焦点与对话框、两个组合示例、axe 检查（浅色及深色增强对比），以及禁用 JS 时的 CSS 作用域。还会在临时目录安装实际打包后的组件库，独立构建并运行两个模板，确保它们不依赖手册 CSS 或脚本。安装包只包含样式、可选标签页模块和说明，不含模板页面或其依赖。

手册启动后，可用 `REFERENCE_HTML=/absolute/path/to/reference.html bun run tests/reference.ts` 逐项比较原稿与手册的浏览器计算样式。测试覆盖 1440px 下的顶栏、侧栏、14 张色卡位置和颜色，以及按钮、字段、分段控件、标签和提示的明暗主题样式。`SCREENSHOT_DIR` 可选，用于输出对照截图。原稿不打包进项目。
