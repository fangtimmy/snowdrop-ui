# Snowdrop UI

React 19 的 [UI SDK](https://ui-sdk.dev) 主题层：交互、真实状态和浮层定位由 SDK 提供，颜色、密度、描边、动效和视觉变体由这里的样式定义；默认扁平外观，可按文件替换皮肤。

[![npm version](https://img.shields.io/npm/v/snowdrop-ui.svg)](https://www.npmjs.com/package/snowdrop-ui)
[![npm downloads](https://img.shields.io/npm/dm/snowdrop-ui.svg)](https://www.npmjs.com/package/snowdrop-ui)
[![CI](https://img.shields.io/github/actions/workflow/status/fangtimmy/snowdrop-ui/ci.yml?branch=main)](https://github.com/fangtimmy/snowdrop-ui/actions/workflows/ci.yml)
[![license](https://img.shields.io/npm/l/snowdrop-ui.svg)](https://github.com/fangtimmy/snowdrop-ui/blob/main/LICENSE)

## 安装

```sh
bun add snowdrop-ui @ui-sdk/react @ui-sdk/core
```

UI SDK 和 React 19 是 peer 依赖，版本由应用锁定；当前验证版本 `0.1.0-beta.25`。本包是纯样式加一个 ESM 模块，没有构建产物；npm 包的 `files` 只含 `styles/`、`motion/`、README 和 CHANGELOG，装好即可导入。

## 接入

```css
@import 'snowdrop-ui/styles.css';
```

不要把 SDK 的默认主题 `@ui-sdk/core/web.css` 加进生产样式。`styles/index.css` 已声明层顺序；只导入单个文件时，在样式表最前面自己声明同一套层：

```css
@layer ui-sdk, tokens, base, components, compositions;
```

根元素加 `data-ui`，样式只在这个范围内生效：

```tsx
<html data-ui lang="zh-CN">
```

配色默认跟随系统；在根元素写 `data-theme="light"` 或 `data-theme="dark"` 可固定浅色或深色。改外观时在 `snowdrop-ui/styles.css` 之后加载变量覆盖或皮肤文件，不需要 React 包装。浮层和 Toast 的安全区依赖应用的 viewport meta 写 `viewport-fit=cover`，否则 `env(safe-area-inset-*)` 为 0。

## 皮肤

默认外观是扁平的：层次只靠填充色区分，框架边线透明；输入状态边框、拖拽分隔线和浮层层次仍然保留。其他外观是只声明变量的皮肤文件，在基础样式之后导入：

```css
@import 'snowdrop-ui/styles.css';
@import 'snowdrop-ui/skins/soft.css';
```

| 皮肤 | 外观 |
| --- | --- |
| 默认（扁平） | 透明框架、灰度填充、无日常阴影 |
| `skins/soft.css` | 面板、工具栏和表格带描边；按钮与字段用表面色，阴影轻微 |

`snowdrop-ui/flat.css` 保留为兼容别名：扁平外观已是默认，导入它不再改变任何东西。皮肤不做运行时切换：换皮肤就是换一张样式表，浅色和深色仍由 `data-theme` 或系统配色控制。

## 自定义变量

公开变量见 `snowdrop-ui/tokens.css`，在 `snowdrop-ui/styles.css` 之后覆盖：

| 变量 | 影响范围 |
| --- | --- |
| `--color-frame` | 面板、工具栏、表格、命令面板、内联日历等的外框。不影响分隔线、浮层外框或明确要求描边的变体。 |
| `--color-overlay-line` | 菜单、选择器、Popover、对话框、Toast 等的外框。默认透明，靠阴影区分层级；如需描边，可单独设置。 |
| `--color-segmented-line`、`--color-segmented-selected`、`--color-segmented-selected-hover` | 分段控件的边线、已选块底色和已选块的悬停底色。默认不显示边线，已选块只轻微变色，不使用整档悬停灰；底色必须在两种外观下都比轨道亮一档，不能直接用 `--color-surface`。 |
| `--color-button-fill`、`--color-button-line` | 普通按钮及沿用普通按钮样式的触发器；悬停可独立覆盖 `--color-button-fill-hover`、`--color-button-line-hover`。主按钮、危险和幽灵变体保留原有语义。 |
| `--color-field-fill`、`--color-field-line` | 原生及 SDK 文本字段、组合输入和分段日期时间；对应的 `-hover` 变量只改悬停。编辑和错误仍可给原有 1px 边框着色。 |
| `--color-switch-track`、`--color-switch-track-hover` | 未开启开关的轨道，与复选框、单选框和输入边线独立；开启状态仍用强调色。 |
| `--shadow-small`、`--shadow-overlay` | 分别控制日常浅阴影与浮层深度。 |
| `--shadow-button-solid` | 着色按钮（主操作、危险操作）共用的底部内嵌细线，与普通按钮阴影独立。 |

## 尺寸与圆角

控件高度（`--control-*`）、圆角（`--radius-*`）和字号（`--text-*`）的当前值见 [样式参考的 Token 表](https://github.com/fangtimmy/snowdrop-ui/blob/main/docs/reference.md#token)；档位用途见 [设计规则](https://github.com/fangtimmy/snowdrop-ui/blob/main/docs/design-rules.md#3-尺寸与节奏)。

## 状态与可访问性

SDK 负责焦点管理、键盘操作、浮层定位、ARIA 和状态属性（`data-pending`、`aria-busy`、`aria-invalid`、`data-highlighted` 等）；主题层只负责这些状态的外观，不新增或拦截交互。

你需要提供根元素的 `data-ui`、正确的语义标记（`label`、`caption`、`aria-label`）、真实的错误和禁用属性；覆盖颜色变量后自行复核对比度。

已覆盖的自动化无障碍检查：浅色和深色主题下 axe 的 WCAG A/AA 扫描，包括页面初始状态，以及菜单、选择器、组合框、Popover、对话框、AlertDialog、通知和日期面板打开后的状态。跨浏览器与屏幕阅读器审计尚未完成。

## 浏览器要求

需要 `@scope`、`light-dark()` 和 `:has()`。下限是：

- **Chrome 123**：`light-dark()` 自 Chrome 123 起支持；`@scope` 118、`:has()` 105 更早。
- **Safari 17.5**：`light-dark()` 自 Safari 17.5 起支持；`@scope` 17.4、`:has()` 15.4 更早。
- **Firefox 146**：`@scope` 自 Firefox 146 起支持；`light-dark()` 120、`:has()` 121 更早。

版本号依据 MDN / caniuse 的浏览器兼容表。

## 文档地图

`docs/`、`templates/` 和 `CONTRIBUTING.md` 不随 npm 包发布，因此下面全部指向 GitHub。

| 文件 | 内容 |
| --- | --- |
| [README](https://github.com/fangtimmy/snowdrop-ui/blob/main/README.md) | 安装、接入、皮肤和变量 |
| [docs/components.md](https://github.com/fangtimmy/snowdrop-ui/blob/main/docs/components.md) | 组件用法、公开类名、`data-*` 取值和状态矩阵 |
| [docs/reference.md](https://github.com/fangtimmy/snowdrop-ui/blob/main/docs/reference.md) | 由样式生成的 token、公开类、`data-*` 和已样式化部件 |
| [docs/design-rules.md](https://github.com/fangtimmy/snowdrop-ui/blob/main/docs/design-rules.md) | 圆角、尺寸、字号、状态和适配规则 |
| [CONTRIBUTING.md](https://github.com/fangtimmy/snowdrop-ui/blob/main/CONTRIBUTING.md) | 本地命令、样式约定、破坏性变更和发版流程 |
| [CHANGELOG.md](https://github.com/fangtimmy/snowdrop-ui/blob/main/CHANGELOG.md) | 每个版本的变更 |

## 许可证

[MIT](https://github.com/fangtimmy/snowdrop-ui/blob/main/LICENSE)，版权归 Timmy Fang。可以商用、修改、闭源分发；保留版权声明即可。皮肤和变量覆盖属于你自己的作品，不必回馈到本仓库。
