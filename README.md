# Design System

一套用于桌面工作台的设计规范。手册沿用参考设计的紧凑规格：252px 侧栏、46px 顶栏、13.5px 正文、30px 默认控件；浅深主题使用中性灰背景。命名、文案、导航内容和演示数据独立于参考应用。**CSS 是复用入口**；静态组件和原生控件不需要运行时。Tabs、分段滑动和 Calendar 可按组件加载行为模块。

> 当前实现见 [设计架构](docs/design-architecture.md)，迁移记录见 [变更记录](CHANGELOG.md)。下一阶段见 [React + UI SDK 重建计划](docs/react-rebuild.md)；工作经验见 [复盘](docs/lessons-learned.md)。

## 仓库结构

- `styles/` 是公开样式。`tokens.css` 定义主题和尺度，`components/` 放独立组件，`compositions/` 放组合布局；`index.css` 统一维护级联层顺序，`platform.css` 集中处理原生状态约定。消费端继续用 `styles.css` 或 `tokens.css`，不导入内部文件。
- `behaviors/` 是可选的 DOM 行为。只有显式挂载才会读写页面；没有框架依赖或全局初始化。
- `index.html`、`src/` 和 `public/` 是手册；`templates/` 是独立的页面示例。手册的布局、图标和示例代码不进入样式包。

## 查看手册

```sh
bun install --frozen-lockfile
bun run dev
```

打开 Vite 输出的地址。`bun run build` 生成可部署到静态站点的 `dist/handbook/`；`bun run preview` 预览构建结果。手册含设计变量、组件变体、可复制 HTML/CSS 和三个独立页面模板，不访问后端。

## 在项目里复用

使用打包器时，从同级项目 `bun add ../design-system` 后导入：

```js
import 'design-system/styles.css';
```

纯 HTML 可以把整个 `styles/` 目录放在静态资源里（保留其中的相对路径）：

```html
<link rel="stylesheet" href="./styles/index.css">
<main data-ui>
  <button type="button" class="button" data-variant="primary">保存</button>
  <button type="button" class="button">取消</button>
</main>
```

React 用 `className`，Vue 用 `class`，都消费同一套 CSS 和 HTML 结构。可选行为的生命周期、受控日期和浮层作用域见 [React / Vue 接入](docs/framework-integration.md)。不使用组件样式时，可只引入 `design-system/tokens.css`。包的运行时没有依赖；手册的字体不随 CSS 库发布，宿主可以使用系统字体或自行加载自托管字体。使用 `@scope`、`light-dark()` 和级联层，面向当前主流浏览器，不为旧 WebView 自动回退。

### 作用域、主题与密度

- 在 `<html>` 上添加 `data-ui` 启用全站样式，也可以只在单个区域添加。作用域外的同名类不会获得库的组件样式；作用域内使用通用类名时，仍要检查宿主 CSS 冲突。库不做全局 reset。
- 作用域根节点提供基础字体、文字颜色与画布背景。作用域内的原生控件继承字体和文字颜色；裸 `button` 不获得 `.button` 的外观。
- `data-theme="light"` / `"dark"` 固定明暗；省略或用 `system` 跟随系统。标准按钮高 30px，小号 26px，大号 36px。在 `.table` 上使用 `data-density="compact"` 收紧表格行，不改变外部控件。手册的布局和侧栏密度是手册本地偏好。
- `data-contrast="more"` 或系统提高对比度偏好会增强控件边界和信息标签文字。深色危险按钮默认使用深色前景以保持对比度。可用 `data-contrast="regular"` 明确使用一般对比度。
- 覆盖变量时在自己的作用域根节点写规则。例如更换主题强调色时同时校验 `--color-accent` 与 `--color-on-accent`。

### 设计变量

| 用途 | 变量 |
| --- | --- |
| 页面和内容层 | `--color-canvas`、`--color-sidebar`、`--color-surface`、`--color-subtle`、`--color-hover`、`--color-sunken` |
| 边界 | `--color-line` 用于分隔和卡片；`--color-control-line` 用于必须可识别的控件边界 |
| 文字与强调 | `--color-text`、`--color-muted`、`--color-accent`、`--color-on-accent` |
| 反馈 | `--color-success`、`--color-warning`、`--color-danger` / `--color-on-danger`、`--color-info` |
| 排版与节奏 | `--font-sans` / `--font-mono`、`--text-2xs` 到 `--text-2xl`、`--leading`、`--space-*`（4px 基准） |
| 控件与层次 | `--control-sm` / `--control-md` / `--control-lg`、`--radius-*`、`--shadow-small` / `--shadow-overlay` |
| 动效 | `--motion-fast`、`--motion-ease`；系统减少动态效果时停用非必要过渡及旋转 |

组件不绘制焦点状态；原生聚焦、键盘操作、选中态与错误态仍按各自的语义工作。

手册里的展示图标统一使用 [Lucide](https://lucide.dev/)；组件本身不规定使用者的图标库，也不需要加载 Lucide。[手册图标许可证](public/lucide-license.txt)。

### 标记约定

| 组件 | 外观和结构 | 行为和语义 |
| --- | --- | --- |
| `.button` | 默认次要；`data-variant="primary"` / `secondary` / `ghost` / `danger`；`data-size="small"` / `large`；`data-icon-only` | 动作用 `<button>`，跳转用有 `href` 的 `<a>`；图标按钮提供可访问名称。禁用优先用 `disabled`；`aria-busy` 只呈现处理中，不阻止重复提交。使用 `aria-disabled` 保留焦点时，调用方必须拦截激活。 |
| `.field` | `.field-label` + `.input` / `.select` / `.textarea` + 可选 `.field-description`、`.field-error` | `label[for]` 关联唯一 `id`；`aria-describedby` 指向说明与当前可见错误；错误出现时设置 `aria-invalid`。只读和禁用使用原生属性。`.input`、`.select` 支持 `data-size`。 |
| `.choice` | 包住原生 `.checkbox` / `.radio` / `.toggle` 和标签文字 | 同组单选使用同一 `name`，并用 `fieldset` / `legend` 提供组名。 |
| `.badge` | 状态、分类和胶囊标签共用一个类。`data-variant="secondary"`（默认）/ `outline` / `ghost` / `solid`；`data-shape="pill"`（可选）；`data-tone="success"` / `warning` / `danger` / `info` | 静态文字标签，不承担按钮行为。 |
| `.notice` | 默认中性；使用同样的语义色；提示标题用 `.notice-title` | 静态提示不必使用 live region；异步更新按需使用 `role="status"`。 |
| `.card`、`.dialog` | 卡片组织内容；原生 `<dialog>` 内可用 `.dialog-title`、`.dialog-description`、`.dialog-actions` | 用 `showModal()` 打开，提供 dialog 的可访问名称，关闭后回到触发处。危险确认优先聚焦取消；不要靠样式假装是模态框。 |
| `.navigation-item` | 带文字的导航行，可选装饰图标 | 用真实链接导航；当前页面用 `aria-current="page"`，页内位置用 `aria-current="location"`。不换页的筛选可用原生按钮和 `aria-current="true"` 标记当前分类。 |
| `.button-group` | 一组有间距、可换行的操作 | 不接管焦点、键盘、对齐意图或按钮外观；需要命名分组时由页面提供 `role="group"` 与名称。 |
| `.input-group` | 一个 `.input` 加可选的非交互前缀、后缀或图标 | 真实 `label`、`disabled`、`aria-invalid` 和 `data-size` 都留在输入框上。装饰可用 `aria-hidden="true"`；有意义的单位同时写进标签或说明。 |
| `.segmented` / `.segment` | 一组互斥值，选中状态来自同名的原生 radio | 表单读取原生 radio 值；可选 `mountSegmented` 给选中底板加滑动。切换内容面板则使用 Tabs。 |
| `.tabs` / `.tab` | 选中态使用 `aria-selected="true"` | 可用 `mountTabs` 处理方向键、焦点与面板切换；CSS 本身不接管交互。 |
| `.tooltip` | `interestfor="id"` + `popover="hint"`；只放简短说明 | 依赖现代浏览器的 Interest Invokers；不支持时不显示提示，因此不要在其中放必要信息或操作。 |
| `.popover` | 原生 `popover` 的表面与相对触发器的位置 | 用 `popovertarget` 连接触发器，并把按钮和浮层放进同一个 `.popover-anchor`。定位以外层为准，按钮按压仍会缩放；不会自动获得 ARIA Menu 行为。 |
| `.calendar` | 月历界面，按月浏览、单选一天 | 可选 `mountCalendar` 将它和一个原生 `input[type="date"]` 连接。 |
| `.table-wrap` / `.table` | 表格与滚动容器；`data-variant="grid"` 加列分隔，`striped` 加交替底色 | 用原生表头；`data-align="end"` 可对齐数字。数据、排序和选中行由调用方负责。 |

Dialog 可用 `data-placement="start"` 或 `"end"` 复用同一标题、内容和操作区，形成侧开面板。Popover 的独立定位容器需要浏览器支持 CSS `anchor-scope`；不支持时仍由原生触发按钮定位。任务卡、搜索栏、分页、空状态、骨架、头像和会话 UI 是手册或模板的本地组合，不是样式包 API。

### 需要 JS 时显式挂载

Tooltip、Popover 和原生分段选择不需要初始化。Tabs、Calendar 和分段滑动可按需导入独立模块；导入样式不会自动运行脚本或扫描页面。

#### Tabs

```js
import { mountTabs } from 'design-system/tabs';

const unmount = mountTabs(document.querySelector('[role="tablist"]'));
// 框架卸载或替换标签页节点前：unmount();
```

每个 `button[role="tab"]` 有唯一 `id`，用 `aria-controls` 指向 `role="tabpanel"`，面板再用 `aria-labelledby` 指回按钮。初始选中项用 `aria-selected="true"`，非当前面板标 `hidden`。模块只操作传入的这一组，不扫描页面、不依赖框架。

#### Segmented Control

```js
import { mountSegmented } from 'design-system/segmented';

const segmented = mountSegmented(document.querySelector('.segmented'));
// 直接变更 radio.checked 后调用 segmented.refresh()；卸载时调用 segmented.destroy()。
```

不导入也能正常单选，选中底板直接切换。启用后，底板跟随选中项滑动；开启减少动态效果时直接切换。

#### Calendar

```js
import { mountCalendar } from 'design-system/calendar';

const calendar = mountCalendar(document.querySelector('#calendar'), document.querySelector('#date'));
// 直接在代码里修改日期、上下界或步长后，调用 calendar.refresh()。
// 卸载时调用 calendar.destroy()。
```

保留有真实标签的原生日期输入作为值来源，并准备一个初始 `hidden` 的日历容器。容器内提供 `data-calendar-month`（月份标题）、`data-calendar-prev` / `data-calendar-next`（按钮）、`data-calendar-weekdays` / `data-calendar-days`（内容插槽）；完整 HTML 在手册「日历」章节。默认使用页面语言、周一为首日。同步 `min`、`max`、`step` 和表单重置；点选默认发出普通 `input` / `change` 事件；受控组件可传 `onSelect`，改由调用方提交日期、然后 `refresh()`。没有 JS 时只显示原生日期输入。范围选择和事件排期不在此 API 内。

## 复制页面模板

- [`templates/three-column`](templates/three-column)：可筛选和分页的三栏列表详情；窄屏按需打开目录与详情。
- [`templates/settings`](templates/settings)：分组设置、校验、开关、保存反馈与危险确认。
- [`templates/chat`](templates/chat)：会话目录、消息、输入区、独立草稿、附件和失败重试。只运行本地演示。

模板不是库的布局接口。栏宽、断点、示例数据和业务逻辑都留在模板目录，组件库安装包不包含这些页面。复制方法见 [`templates/README.md`](templates/README.md)。

只需要局部界面时，可复制 [对话 Blocks](templates/chat/blocks/README.md) 的消息气泡或输入区。HTML 和 CSS 可从手册直接复制；这些类名不是库的 API，草稿、附件与发送逻辑由项目掌握。

## 校验

```sh
bun run typecheck
bun x --bun playwright install chromium
bun run test
bun pm pack --dry-run
```

已有 Chromium 或 Chrome 时，也可以运行 `CHROMIUM_PATH=/path/to/chrome bun run test`，无需另外下载。

浏览器测试覆盖构建版手册、默认浅深主题、窄屏布局、原生键盘操作与按下状态、代码块复制、axe 检查，以及禁用 JS 时的 CSS 作用域和独立 token 入口。还会在临时目录安装实际打包后的组件库，独立构建并运行三个模板，确保它们不依赖手册 CSS 或脚本。安装包只包含样式、可选的 Tabs、Calendar 和 Segmented Control 行为模块和说明，不含 Block、模板页面或其依赖。

`tests/reference.ts` 保留为首个版本的参考稿对照脚本，针对基线提交 `4194647` 运行。它检查原稿的几何、色板与组件计算样式，不作为新版发布门槛；新版验收以浏览器测试和模板为准。原稿不打包进项目。
