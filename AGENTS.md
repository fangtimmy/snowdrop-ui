# 给协作者与 agent 的工作说明

这个仓库是 `@ui-sdk` 之上的**纯 CSS 主题层**：交互、状态、焦点和浮层定位由 SDK 提供，我们只提供外观。发布物是 `styles/`（原样进包），`src/` 是手册（不发布），`docs/` 是文档。

先读 `docs/design-rules.md`（设计与 token 规则）和 `docs/browser-baseline.md`（浏览器下限与测试契约）。改样式前先读一个同类文件，照着它的形状写，不要发明第二套。

## 加一个组件（标准流程）

一个组件 = 一个样式文件 + 一个声明文件 + 若干个示例文件。**不要改任何共享文件**。

1. `styles/components/<id>.css`——文件已经在，填内容。整体包在 `@scope ([data-ui]) { … }` 里。
2. `src/sections/<id>.tsx`——只有 `meta`，没有默认导出、没有 JSX：

```tsx
export const meta = {
  id: 'meter',            // 与文件名一致，也是 /components/meter 的路由和截图锚点
  group: '反馈',           // 只能是既有分组之一（见下）
  order: 3040,            // 由计划指定，不要自己编号
  title: '度量条',         // 侧栏与卡片墙上的名字
  note: '容量和配额用它；和进度条的区别是它描述“现在是多少”，不是“做到哪一步”。', // 一句话，说清和邻居的区别
};
```

3. `src/examples/<id>/<slug>.tsx`——示例就是文件。一个示例一个文件（`variants.tsx`、`sizes.tsx`、`busy.tsx`…），2–4 个。文件名不进 UI，`meta` 决定顺序和标签：

```tsx
import { Meter } from '@ui-sdk/react/meter';

export const meta = {
  order: 1,                       // 1 是卡片墙拍照的那个
  label: '容量',                   // 页面上这一格的标题，六个字以内
  note: '超过 80% 变色；数值由 label 和 value 一起给出。',  // 这一格演示什么
};

export default function MeterCapacity() {
  return (
    <div className="stack">
      <Meter value={92} label="存储空间" />
    </div>
  );
}
```

### 示例文件的硬规则

- **自包含**：只 import `react`、`@ui-sdk/react/*`、`kubai-icons-react/line`。不 import `src/` 里的任何东西（不用 `<Demo>`、`<Snippet>`、`parts` 里的假数据），不 import 别的示例。读者复制这一个文件就该能跑。
- 数据内联在文件里。排版用已发布的四个原语：`.row`（横排）、`.stack`（竖排）、`.grid`（自动填充网格）、`.spread`（两端对齐），它们在 `styles/layout.css` 里，和组件一起发布。不要写 `<div style={{ display: 'flex' }}>`，也不要发明新类名。
- 页面显示的代码就是去掉 `meta` 后的这个文件本身（`?example-code`），不要再手写代码字符串——那是旧做法，会漂。
- 第一个示例是「用法」。需要独立主示例时加 `order: 0`，用可选参数和字面量默认值声明调节项。切换到「代码」后，示例源码里的默认值会跟随所选参数。
- **`order: 1` 是卡片墙的照片**：它必须在不点任何东西的情况下就有东西可看，占满一帧、居中、不要三行以下的按钮。浮层类组件（菜单、对话框、抽屉、命令面板、提示条）把打开后的面板直接**静态渲染**在示例里（能用 `open` / `defaultOpen` 就用；不能就把面板内容排成静态块），不要只放一个触发按钮。
- **一页只让一个示例静态打开。** SDK 的浮层是 `position: fixed`、只在挂载时按视口定位：长页面上第二个静态面板会翻到触发器上方，盖住前一个示例。照片格（`order: 1`）打开；其余格保持关闭或把面板排成流内静态块（对话框、抽屉用面板外壳）。
- 至少三种状态，覆盖三种 `<example>`：常态、空/加载、一个边界（长文案、溢出、禁用、错误）。

示例的 `meta.label` 不要写「示例 1」「基础用法」。写这一格**是什么**：「变体」「尺寸」「等待」「空态」。`note` 写这一格要证明的事，一句话。

分组按**视觉家族**而不是 SDK 目录，插入位置由 `order` 决定：

| group | 内容 |
| --- | --- |
| `基础` | 颜色与尺度、排版 |
| `动作` | 按钮、开关按钮、工具栏 |
| `输入` | 文本输入与输入组、表单与校验、数字输入、密码、验证码、行内标记输入、文件上传、图片裁剪 |
| `选择` | 选择控件、分段控制、滑块、选择器、组合框、自动补全、列表框、取色器 |
| `日期与时间` | 日历与日期选择、日程 |
| `导航与菜单` | 标签页、菜单、菜单栏、导航菜单、命令、分页 |
| `浮层` | 弹出面板与提示、对话框、抽屉、悬停卡片 |
| `布局与层级` | 面板与设置、折叠、树、可拖拽分栏、轮播、滚动区、分隔线 |
| `反馈` | 通知、提示条、空状态、进度、度量条、评分 |
| `数据展示` | 标签、头像、表格、时间线、瀑布流时间轴、指标卡、小组件面板、图表、列表视图 |
| `模板` | 应用外壳、顶栏、侧栏、看板、卡片网格、步骤条、发布面板、设置页、批量操作条、文件树、会话 |

一个视觉决定只有一个 owner：表面、字段外壳、行、选择条、菜单栏、选择标记、树行与竖轨在 `styles/primitives/`（见 `docs/architecture.md`），`styles/components/` 只做 SDK slot 适配和属于自己的几何。改共享外观时改原语，不要在组件里再写一份。

## 样式规则（会被审查）

视觉迁移按 `docs/design-rules.md` 的家族规格，默认参照 HeroUI v3.2.9；参考视觉而非导出表，Pro 场景优先组合。只改分配的文件，不改共享 token 或补第二套架构。

- **只用 token**：`var(--color-…)`、`var(--control-…)`、`var(--row-…)`、`var(--text-…)`、`var(--radius-…)`、`var(--space-…)`、`var(--motion-…)`。不写十六进制、`oklch()`、`rgb()`；不写 `32px` 这类档位值，控件高度读 `--control-sm/md/lg`，行高读 `--row-*`。
- 只匹配 SDK 公开的 `data-slot`、状态属性和变量。不写 SDK 内部类名，不复制它的 DOM。
- 不画焦点环：不加 `box-shadow` 光晕、不加外扩 `outline`；键盘焦点由内描边或底色变化表达；字段编辑用预留的 2px 内边界。
- `:hover` 必须包在 `@media (hover: hover)` 里；按钮按下用 `button.css` 的分尺寸曲线（.98/.97/.96），不用 `translateY`，行只变色。
- `prefers-reduced-motion: reduce` 下把新增的 `transition`/`animation` 关掉；`forced-colors: active` 下确保选中、勾选、焦点仍可见（用 `CanvasText`/`Highlight` 或 `outline`）。
- 同一个决定出现两次以上才升 token；只出现一次的尺寸直接写。
- 文件顺序就是层内级联顺序：靠后的文件可以覆盖靠前的，但不要靠覆盖别人来修自己的问题。

## 验证（全绿才算完成）

```sh
bun run build          # 手册必须能构建，示例必须能渲染
bun run lint
bun run typecheck
bun run tokens         # var() 都有声明；颜色只在 tokens.css / skins
bun run props          # 用了新 SDK 模块时，生成属性表（新文件，安全）
```

自己另写一个 `/tmp/probe-<id>.mjs`（Playwright + `tests/handbook.ts` 的 `serveHandbook`）截图并量几个数，确认：示例在 1200 和 390 宽都不溢出、控件高度落在档位上、深色和浅色都读得出来、`forced-colors` 下选中态可见。把探针的结论贴进汇报。

**不要**跑这些：`bun run docs`（重写 `docs/reference.md`，由集成方统一跑）、`bun run test:visual`（基线是 Linux 的，本机必红）。

## 汇报格式

交付时给出：改了哪些文件、一句设计说明、`bun run build/lint/typecheck/tokens` 的结果、探针测量的数字、以及下面两段**等你集成**的内容：

1. `docs/components.md` 的段落（放进对应大节的末尾，含最小代码块和一句「什么时候用它」）。
2. `tests/browser.ts` 的一个 `test(...)` 块：只断言状态（属性、焦点、取值、可见性），不测颜色和像素；不写 `waitForTimeout`；数字和 token 比或 `toBeCloseTo`。

## 加一个预制块（block）

预制块是**可复制的源码**，不是 npm 导出：包仍然只发 `styles/`。一个块 = 两个文件。

1. `templates/blocks/<id>.tsx`——块本身。默认导出，**自包含**：所有状态写在文件里，只 import `@ui-sdk/react/*` 和本包的公开类名。不 import `src/` 里的任何东西，不 import 其它块。读者复制这一个文件就能用。
2. `src/examples/<id>/<slug>.tsx`——每个变体一个示例文件，只负责挂上块（和组件同一套自包含规则，但这里允许 `import Block from '../../../templates/blocks/<id>'`）。
3. `src/sections/<id>.tsx`——只有 meta，用 `block` 字段指向块的文​​件名：

```tsx
export const meta = {
  id: 'app-shell', group: '模板', order: 5000, title: '应用外壳', badge: '块', block: 'app-shell',
  note: '侧栏、栏顶、内容区、可选侧面板；内容区滚动。',
};
```

```tsx
// src/examples/app-shell/inset.tsx
import AppShell from '../../../templates/blocks/app-shell';

export const meta = { order: 1, label: '内嵌侧栏', note: '侧栏与内容同一个平面；窄屏收成覆盖层。' };

export default function AppShellInset() {
  return <AppShell />;
}
```

带 `block` 的页面在「代码」视图里显示 `templates/blocks/<id>.tsx` 的完整文件（`BlockSource` 用 `?raw` 读）。参数栏用于预览调用方式。

块的卡片照片保持 1×（`/shot/<id>` 按 `block` 字段判定），宽度 640、最高 400：`order: 1` 应该是一个完整、自足的窗口，像浏览器里的一个应用，而不是被放大的一角。

组件的取景由 `scripts/shot-frame.ts` 在页面里量出来：先把示例排成页面里的宽度（520–1120 里选一个让长宽比最接近 3:2 的），再取它实际画出的范围（打开的浮层也算，超出画布的部分不计），缩放并居中到 720×480，四周留 64×48 的边。**不要退回固定缩放**：固定值会把一个 32px 按钮拍成米粒，也会把整张表裁掉一半。照片是 2× 像素、JPEG 78，一张约 60 kB。

块需要的结构样式**必须发布**：写进 `styles/compositions/<块名>.css`（文件已建好、已 import），类名用 `.块名` 和 `.块名-部位`。因为读者会单独复制那个 tsx，把它依赖的类留在不发布的 `templates/templates.css` 里等于没给。

变体照 HeroUI 的解剖做：一个 `variant` / `size` / `collapsed` 之类的 props，默认值就是最常见的样子，`data-*` 属性表达状态，尺寸用 CSS 变量而不是写死的宽。同一块内的变体必须改变**结构或密度**，不能只换颜色。

## 质量线

这一条比进度重要。

- **内容是真的。** 整个手册共用一个虚构产品（设计系统团队的项目管理工具）：项目名、人名、日期、状态、数字沿用已有示例（林知、陈默、周野、设计系统、发布面板、2026-11-12）。不写 示例 1、Item 1、Lorem、foo。
- **每个块至少三种状态**：数据齐全的常态、空态或加载态、一个边界（长标题、溢出、禁用、错误）。只有常态的块不算做完。
- **不发明图标**。一个动作最多一个图标，`--icon-sm` 起，顶栏与侧栏用 `kubai-icons-react/duotone`，正文、示例工具栏、示例内容和模板用 `kubai-icons-react/line`。装饰图标加 `trigger="auto"`，键盘焦点留给控件。
- **不加装饰**：不要渐变、毛玻璃、额外的阴影或圆角自拍；阴影只有 `--shadow-*`，圆角只有 `--radius-*`。
- **对齐阶梯**：控件 24/32/36/40，行 34/36/38/44，间距 `--space-*`。任何 `13px` 这种「看着差不多」的数都是错的。
- **一个块一个职责**。块之间不互相 import；重复的结构宁可各写一遍，也不要为一个块加抽象层。

## 常见坑

- 忘记 `bun run props`：`tests/docs.ts` 会因为「示例里的 SDK 组件没有属性表」失败。
- 在 `styles/components/*.css` 里写颜色字面量：`bun run tokens` 会失败，这是故意的。
- 用 `123px` 之类的实测值当尺寸：下次调阶梯就漂了，读 token。
- 在示例里自己维护打开/选中状态：SDK 已经给了，自己写的状态会和键盘行为打架。
- `@scope` 外的规则在 SDK 默认层之上不生效，任何新规则都要在 scope 里。
