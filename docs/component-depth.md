# 组件的深度

**深度不是样式条数，是能表达多少个真实决定。** HeroUI 的按钮有七八种样子，其中有些是职责不同，有些只是换了个颜色。我们只补前一种。

## 四个维度，各管一件事

| 维度 | 回答的问题 | 例子 |
| --- | --- | --- |
| `variant` | 这个动作在页面里有多重 | primary 主操作、secondary 次操作、outline 边界操作、ghost 低干扰、text 行内 |
| `tone` | 它是哪种语义 | accent、danger、success、warning、info |
| `size` | 占多少空间 | sm / md / lg，图标按钮 icon / icon-sm |
| `state` | 现在是什么状态 | 由 SDK 给：disabled、pending、selected、open、invalid |

状态不是变体。选中、展开、等待、禁用来自 SDK 的属性，样式只负责让它们看得见。

## 什么时候才加一个变体

三条同时成立才加：

1. 它在真实界面里承担**不同职责**，不是同一职责的另一种画法；
2. 它不能由已有原语**组合**出来；
3. 加上它之后，起草组件的人更容易选对，而不是更难。

不加的情况：

- 只为换颜色的变体 —— 那是 `tone`。
- 颜色 × 尺寸 × 形态的全矩阵 —— 只写真实出现过的组合。
- 能组合出来的组件 —— CloseButton 是带图标的 button，IconButton 是 button 的图标尺寸，TrendChip 是 chip 加图标和数值。
- 同一形状的不同名字 —— tabs 与 segmented 共用一条选择条，Progress 的无值态就是加载圈。

## 与 HeroUI 的差距

从 HeroUI 3.2.9 的样式表里读出的修饰类，和我们 `styles/components/` 里实际写的 `data-*` 值对比。HeroUI 有、我们没有的部分，逐条给决定。

### 按钮

HeroUI：`primary secondary tertiary ghost outline` + `danger` + `danger-soft` + `full-width` + `icon-only` + `sm md lg`。

我们有：`primary secondary ghost text danger`，尺寸 `sm md lg icon icon-sm`，整宽用 `[data-block]`，危险幽灵按钮用 `ghost + data-tone="danger"`。

| 缺 | 决定 |
| --- | --- |
| `tertiary` | 已有 `text` 承担同一职责，不新增别名 |
| `outline` | **加**。边界操作（取消、导出、次要导航）在灰底页面上需要一条线，不是在灰底上再叠灰底 |
| `danger-soft` | 由 `ghost + tone=danger` 表达，不新增 |
| `full-width` / `icon-only` | 已有 `data-block` / `data-size="icon"` |

### 标签

HeroUI：chip 默认是柔和的，`soft` 是它的默认形态，颜色 `accent primary success warning danger default`，尺寸 `sm lg`；另有 `tag` 组件和 badge 的角标定位。

我们有：`badge` 一个原语，`data-variant` 为 `soft(默认) outline ghost solid`，`data-tone` 为 `accent success warning danger info`。

| 缺 | 决定 |
| --- | --- |
| `primary` 色调 | 就是 `accent`，不加同义词 |
| `tag` | 与 chip 同形同义，合并 |
| 角标定位 | **暂缓**（`data-placement` 四角）。它确实是布局职责，但还没有真实页面用到；不为对照先加。 |

### 头像

HeroUI：`sm lg`，`soft`（透明底），fallback 有五种色调。

我们有：`xs sm md lg`，没有色调。

| 缺 | 决定 |
| --- | --- |
| `soft` | **暂缓**。列表里重复出现的头像还没被真实页面逼到需要透明底。 |
| fallback 色调 | **暂缓**。出现两种以上语义的头像再谈，不为颜色矩阵先加 `data-tone`。 |

### 标签页

HeroUI：`primary`（下划线）与 `secondary`（胶囊轨道）两种形态。

我们有：只有下划线。

查 HeroUI 源码时发现命名和直觉相反：它的 `tabs--primary` 才是胶囊轨道（我们对照里 188×40 那一条），`tabs--secondary` 是下划线（180×33），和我们的 SegmentedControl / Tabs 正好一一对应。所以这一条不是缺样式，是缺词汇：

| 缺 | 决定 |
| --- | --- |
| 变体词汇 | **已加** `data-variant`：默认 `secondary`（下划线），`primary` 用胶囊轨道。行为各留各的：tabs 关联面板，segmented 是表单值。 |

注意：`tabs primary` 目前自己声明了一遍轨道几何，数值和 `segmented` 并不相同（`--radius-panel` 对 `--radius-overlay`，内边距也不同）。这不是共享，是复制；要么抽一个选择条原语，要么明确分开并改注释，列在收口里。

### 卡片、表面

HeroUI：`default secondary tertiary transparent`。

我们：卡片由 `.panel` / 组合层提供，只有一档。

| 缺 | 决定 |
| --- | --- |
| `secondary` | **暂缓**。等真实页面出现「卡片里再套卡片」再补。 |
| `tertiary` / `transparent` | 未出现真实场景，暂不加 |

### 滑块、对话框、表格

这三处这一轮都长了东西，但都没有长成新部件。

| 缺 | HeroUI 的做法 | 我们的决定 |
| --- | --- | --- |
| 滑块刻度 | `Steps` / `Step` / `Marks` / `Mark` 四个导出 | 发布类名 `.slider-marks` / `.slider-mark`。只有 0 / 50 / 100 需要排的时候才写，别的刻度数自己定位；SDK 的六个部件不变 |
| 滑块读数 | `Output` 部件 | `SliderValue` 已经在做同一件事，不新增别名 |
| 对话框滚动正文 | `Modal.Body` 加 `scroll-inside` 修饰类 | `.dialog-body` 一个类：加了它就只滚中间，对话框自己不再滚。没有 `DialogBody` 部件，因为标题、正文、回答的层次已经由 DOM 顺序表达 |
| 对话框的静态展示 | 无 | 不给手册写仿制品：用 SDK 的 `inline` + 非模态，渲染的就是真的那个对话框 |
| 表格的两种选中色 | 没有这个维度 | 表格上的一个属性 `data-selection="accent"`，默认中性灰。两个值，不是一个变体矩阵 |

共同点：能用 DOM 顺序、一个类名或一个属性表达的东西，不进 SDK 的部件表。部件表每多一项，读者就要多决定一次“这个和那个有什么区别”。

### 只组合、不建组件

`close-button`、`toggle-button`、`tag`、`spinner`、`progress-circle`、`trend-chip` 都不建独立组件：前者是 button 的尺寸与位置，进度环是 progress 的 `data-shape="circle"` 无值态，trend-chip 是 chip + 图标 + 数值。

## 实施状态

**已加**：`button outline`、`tabs data-variant`。两者都必须有真实用例才算完成：

- `tabs primary` 用在工具栏里的标签页（`src/examples/tabs/toolbar.tsx`）。
- `button outline` 目前只活在 specimen 里。要么在表格/工具栏里给它一个真实位置（例如「导出」），要么删掉——不留在库里做摆设。

**暂缓**：头像 `soft`、头像色调、badge 角标、卡片 `secondary`。原因都是同一个：没有真实页面需要它。

每加一个变体都要同时做四件事，缺一件就不算完成：

1. `styles/components/<id>.css` 里写清它和邻居的区别（一句注释，说职责不描述像素）；
2. `src/specimens/<id>.tsx` 加一格，`covers` 里补上这个值（`tests/specimens.ts` 会核对不多不少）；
3. 该组件的对照 suite 里加一个 probe，`bun run parity` 出 `sheet-*.png`，**看一眼**再定；
4. 在 `docs/visual-parity.md` 记「改」或「留」，并在 examples 里至少出现一次。
