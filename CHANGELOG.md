# 变更记录

## 0.7.0 · 2026-12-18

- **滑块拖动。** 手册和下载模板使用 `@ui-sdk/core`、`@ui-sdk/react` 的 `0.1.0-beta.26` 版本，移除本地补丁。[上游修复 #2361](https://github.com/vercel-labs/ui/pull/2361) 让偏离把手中心起拖也能到达两端。使用旧版 SDK 的项目需要同时升级 SDK，单独升级主题不会改变拖拽行为。
- **输入与日期。** 数字输入增加多种步进按钮布局和拖拽光标，日期选择支持切换年月，改进日期段选中样式、范围分隔和日历宽度。
- **裁剪与滚动。** 图片裁剪支持自由比例、自定义比例和八个圆形控制点。滚动区根据实际溢出方向显示渐隐遮罩，分栏示例折叠时保持高度。
- **模板与手册。** 模板总览分开展示 10 个应用场景和 16 个预制块，每项有独立详情页。应用支持多尺寸预览、源码浏览和 ZIP 下载。预制块移到 `/templates/blocks/:id`，应用详情使用 `/templates/apps/:id`，旧地址不再保留。配色改为本地保存，补齐选择控件缩略图和六种通知位置示例。

## 0.6.0 · 2026-12-17

### 架构

- 手册从发布入口读取层序。八份原语统一视觉规则，其中 `surface` 处理表面和动效，`collection` 处理菜单与列表，`selection-strip` 统一分段控件和标签页的状态。
- 修正同时指定多个宽度时对照脚本复用第一个视口的问题。卡片墙按实际可见内容取景，浅色、深色和跟随系统三种设置都会加载相应配色的缩略图。
- 手册按 11 个家族组织，66 个页面都提供可调节的主示例。预览与代码原位切换，代码可展开和复制。重做总览卡片和属性列表，顶栏和侧栏用双色图标，正文用线性图标。手册与组件页共用语法高亮、页内目录和翻页导航。
- 皮肤工坊独立成页，支持在无限画布上浏览、操作和收藏组件。预览区可以拖动调宽，切换业务页面时保留宽度。手册和工坊共用品牌与顶栏，组件页可以预览皮肤草稿。
- 日程支持新建、编辑、拖动改期和确认删除。表单演示保存失败与重试，表格支持跨筛选勾选、排序、撤销删除和 CSV 导出。

### 组件

- **复选框、单选框、开关不再套一圈灰边。** 它们在 `--shadow-thumb` 上叠了一层 1px 的环，自己又画了 1px 边框，于是选中/悬停时看起来是两圈；去掉的是环而不是框：边框改用可见的 `--color-control-line`（之前是透明的 `--color-field-line`，环一去掉整个框就没了），`box-sizing: border-box` 加 1px 框，外框尺寸仍是 16 × 16。开关拇指从距顶 4 改成上下各 2——之前 16 高的拇指贴着 20 高轨道的底边。滑轨上的圆点改用新的 `--shadow-knob`（只有下垂的投影，没有边环），分段控件这类需要和轨道分离的拇指继续用 `--shadow-thumb`。
- **滑块。** 轨道铺满控件宽度，24 × 16 的白色内芯四周各留 2 个设计单位。横向、纵向和区间填充对齐把手中心。新增胶囊环 `ring`、细轨道 `line` 和颜色滑块 `color`，支持用 `--slider-track-background` 设置渐变色带。
- **树的复选框补回勾。** 重构把树复选框并入 `choice-mark` 时只保留了原生 `:checked` 的伪元素，`[data-slot='tree-checkbox'][data-checked]` 的勾与横线没有画；现在两种入口都画同一个勾。
- **滑块拖动。** 手册和皮肤工坊通过 Bun 补丁修复了偏离把手中心起拖时无法到达最小值或最大值的问题。补丁仅在本仓库安装时生效。使用发布包的项目可跟踪 [UI SDK #2353](https://github.com/vercel-labs/ui/issues/2353)。
- **日期范围。** `DatePicker mode="range"` 之前是每个选中的日子都画实心圆，现在起止是实心圆、中间是一条连续的浅色带（伪元素伸进网格的 2px 缝），今天在带里保留自己的浅圆；`DatePickerPreset` 是一颗 32 高的幽灵按钮，不再是浏览器默认样式。`dates/range` 示例改成参考的单月面板：11 月 12 日到 24 日，今天 18 日。`forced-colors` 下带子用 `Highlight` 的浅底、数字用 `HighlightText`。
- **卡片缩略图的取景。** 宽度搜索会把组件拉到 800 宽，对有色阶区域这种本身 240 宽的组件来说就是把它放大到超出画板再裁掉——`color-picker` 的卡片因此只剩一块渐变。现在先试强制宽度，全部超出画板时退回组件自己的宽度；`color-picker`、`slider` 等卡片因此重拍。

## 0.5.0 · 2026-12-17

### 组件

- **二级菜单。** SDK 发 `MenuSub` / `MenuSubTrigger` / `MenuSubContent`，我们一份样式都没给，第二层是一个没有形状的盒子。量出来才知道两边是同一个部件：触发行就是 `menu-trigger`（`role=menuitem`，展开时 `data-open`），子面板就是 `menu-content`（`data-nested`），所以行高、字重、表面、留白全部沿用上一层，只多了两件事——把触发行加进 500 字重和双行标签的名单，以及 `forced-colors` 下给展开中的行一条内描边（那里所有底色都被压成 Canvas）。箭头 SDK 不画，留给调用方：行尾一个 `MenuItemIcon mirror` 包 `ChevronRight`，16 的图标盒里画 14 的箭头，RTL 下自动翻。
- **会话按工作线程重做（不是聊天气泡）。** 同一个人连发的几条合成一段，只有一个头像、一次名字；后来的几句对齐正文列。跨天的第一条前面是一条日期线，未读处用品牌色。引用是一条 2px 边线加「谁：哪一句」的一行摘要，输入区上方待发送的引用是同一个形状；附件是一行（32 图标、文件名、`CSV · 48 KB · 33,120 次调用`、下载）。行尾两个操作（引用、更多菜单）平时收起，指针落在这一段或键盘进来才出现；面板窄于 480 时引用让位。正文列 420、面板最宽 600，行尾操作因此靠在句子结束的地方而不是漂到 250 之外。`⌘↵` 发送，`↵` 仍是分段。
- **五处不可见的状态，三个钉在 1× 的尺寸。** 十三个没有参照的组件按本库契约重过了一遍：选中 token 芯片在 `forced-colors` 下被自己的填充盖住；选中树行的焦点线用 `CanvasText` 画在 `Highlight` 上（1.7:1）；文件树选中行的焦点环与选中环同形；水位图的 18 保留位与 8 条、裁剪器的 8 手柄与 4 轨道全是写死的像素，`--ui-scale` 一变就错；`token-input` 的空态没有示例覆盖。`hover-card` 的第二个示例开了第二个固定面板，盖住了下面那个键盘示例——一页只留 `order: 1` 那个静态打开。

### 视觉对照

- 菜单套件新增 `submenu` 视图：触发行 208 × 36、指标 16 × 16、面板 220 宽，两个宽度 `待看: 0`。保留两处：参照在行尾留 28 给绝对定位的指标（我们是指标在流里、用共用的 10，箭头自己到边的位置是 9 vs 10）；参照的指标 `span` 字重回到 400，我们没有文字可设、继承行的 500。
- 报告里的「未验收」一节现在记下了这次按契约的审计，以及剩下两个 **设计决定**而不是错误：轮播没有空态版面，裁剪器没有加载/出错版面。

### 块

- **应用外壳、成员目录、设置、部署面板的四处对齐。** 状态徽章两字与三字混排时把右边的日期拉出了线——行改成固定轨道的网格，并在格子隐藏时收掉对应的轨道（之前 390 下名字列被压成「设计…」）。成员目录的搜索框吃掉了全部余量：570 的槽、右半截空着、筛选器在 300 之外；现在 280 宽，筛选组靠右，表头「成员」对齐名字而不是头像。设置导航在 400 以下换成条状后会换行，把「危险区」单独挤到第二行；去掉图标后五个词一行放得下。
- **两个新测试**：会话的分段/引用往返/输入区清空，二级菜单的键盘进入、禁用行、`Esc` 只退一层。

## 0.4.0 · 2026-12-17

### 组件

- **滑块竖起来。** `orientation="vertical"` 现在有样式：轨道 20 宽、把手 20 × 28、内芯 14 × 24，底部是最小值、`ArrowUp` 加值，列宽由容器给（不给高度时列自己站 160），读数在上、名字在下。不是第二个组件，是同一套四个部件转过来，所以横向的灰色、胶囊圆角、1px 焦点线、`forced-colors` 全部照旧。刻度仍只在横向用：竖轨的刻度没有并排验收过，不声称对齐。
- **应用外壳在 `page` 滚动模式下也能用键盘滚动。** 之前只有内容区能拿焦点，而整页滚动时滚的是外壳本身——一个只有鼠标能滚的区域。

### 视觉对照

- 滑块套件加了 `#channels`：三根竖轨并排、每列 96 × 200，与 HeroUI 3.2.9 的竖向同文案同值并排。轨道 20 宽、把手 28 高一致；内芯 14 vs 16 是横向那道 2 圈边转过来的同一条决定；轨道内边距 0 vs 12 是「把手贴边」的既有取舍，在报告里记为保留。
- 报告现在把严重无障碍违规的**元素**一起打出来（`scrollable-region-focusable → #…`），否则「页面里有五个框」的失败读不出是哪一个。
- `change` 步骤（悬停、聚焦、点击）失败现在会让那一对不出图。色相把手的聚焦步骤之前在每个视图里都跑，包括根本没有色相轨道的「折叠成一行」和「只有预设格」，超时后只打一行日志，于是「看过聚焦态」实际上是两张开着的图；步骤现在可以声明它只存在于哪些视图、哪一侧。

### 测试

- 建置测试的超时 30s → 60s：八次浮层审计在 CI 的 WebKit 上超过 30 秒，这不是挂起（每一步仍有 5s 上限，状态断言仍然即时）。

## 0.3.0 · 2026-12-16

SDK 的每个部件现在都有样式，手册的每个示例都是一个文件，另加十六个可复制的页面板。发布物仍然只有 `styles/`（多了 `layout.css` 和一批 `compositions/`），导出与公开类名只增不减，但**视觉会变**：22 个部件第一次有外观，已有部件之间的间距与边界因为共用同一套形状而微调。

### 组件

- **补齐 SDK 剩下的 22 个部件**：字段（`field`）、数字/密码/验证码输入、列表箱、开关按钮、悬停卡片、时间线、抽屉、树、文件输入、轮播、滚动区、分隔线、度量条、评分、自动完成、导航菜单、菜单栏、颜色选择器、图片裁剪、水位图。每个都按已有的四种形状落位（控件 / 行 / 浮层 / 展示），不新造视觉语言：字段族共用一个 32px 外壳，浮层族共用同一个表面配方，行族共用 `--row-*`。
- **`field` 的关联交给 SDK**。之前表单行靠示例自己拼 `.field-row` / `.field-label`，错误和说明的无障碍关联由示例负责；现在 `Field` / `FieldLabel` / `FieldDescription` / `FieldError` 的关联由 SDK 写，样式只负责外观。
- **开关按钮的“开”是一种填充，不是第二种颜色**。`--color-subtle` 在按钮底色上几乎是同一个灰（实测 239 vs 239），所以默认/幽灵变体在按下时让出自己的底面，`primary`/`danger` 保留底色并加深。

### 视觉对照

- **滑块对齐。** 轨道从 6 的细线改成 20 的胶囊，把手从 16 的圆片改成 28 × 20 的强调色胶囊加 24 × 14 的内芯，读数从 12 弱色提到 14/500 正文色。轨道变粗是这一族唯一的例外，理由写进了文件：进度和度量条只报读数，滑块是被拖的控件，把手要坐进轨道里。示例用 SDK 的 `thumbAlignment="edge"`，两端不出轨；刻度是发布类名 `.slider-marks` / `.slider-mark`，不是新部件。
- **对话框按 HeroUI 的 modal 重做。** 宽 400 → 448（`md`），标题 600/1.3 → 500/1.5，说明 13 → 14，关闭按钮回到 16/16 的 24 圆盘，去掉 1px 描边（深色下阴影足以分层，`forced-colors` 下用内轮廓）。新增 `.dialog-body`：长内容只滚中间，标题和两个回答不动，对话框自己不再滚。
- **表格与分页。** 单元格左右内边距 12 → 16，勾选列与第一列同一条边；分页数字改用正文色与 500、盘径 32（窄屏 36）。选中行默认中性灰，`data-selection="accent"` 在表格上换成主题色；`forced-colors` 下选中行改用轮廓，用复选框选中的行同样可见。
- **对照工具修了三处会让“看过”变成一句空话的缺陷。** 套件按文件拆开、由目录自动发现；套件可以声明它对像图片要拍哪个节点（对话框在顶层，不在 `main` 里）；`radius` / `padding` / `gap` 三个字段因为键名带下标一直被静默跳过，现在逐侧比较——上面那些差异正是修好之后才露出来的。每次运行还会打印“还有多少组件没有对照（17/46）”，没跑过的组件不会因为页面好看而显得对齐。
- **按压从第一帧就开始动。** 250ms 的 `ease` 在前 40ms 几乎不动，看起来像延迟而不是重量；换成 HeroUI 的 ease-out-quart（`cubic-bezier(.25, 1, .5, 1)`）后，20ms 采样的两条曲线在前 60ms 内都走到缩放目标的三分之二以上。目标值仍是按尺寸分档的 .98/.97/.96（大按钮多收一点），这是本库自己的取舍。
- **例子就是组件本身。** 打开状态的对话框示例用 `DialogContent inline` 渲染真的那个对话框：不进顶层、不锁页面、不抢焦点，所以手册不必再用一个 `panel` 仿制品。

### 第二轮视觉对照（同一天夜里）

对照从 17/46 走到 **33/46**，216 对图、`0 待看`。新做的是浮层（tooltip、popover）、颜色选择器、数字与验证码、字段与文本域、折叠、提示条、开关与分段、滚动区与分隔线、环形进度、标签页与菜单栏、日历、通知、抽屉、命令面板。每组一个套件、两份同文案同值的 fixture，保留的差异逐条写在套件注释与 `docs/visual-parity.md` 里。

- **颜色以前从来没有被比较过。** 每个颜色在探针里是四通道数组，而“逐侧展开数组”的分支把它拆成四个标量，`deltaE` 拿到标量返回 `Infinity`，循环里的 `continue` 就把两侧所有 `color.*` 吞掉了。修好之后冒出的差异分两类：四条主动压深的色调（`--color-muted` / `--color-faint` / `--color-accent-solid` / `--color-danger(-solid)`）按值认出来记成「保留」并注明 token，其余重新变回 `diff`。
- **浮层是同一个表面。** Tooltip 之前反白（深底浅字），在深色页面上像掉进来的另一套主题；现在和菜单、popover 一样是表面色加 `--shadow-popup`，四边 8，强制颜色下用内描边分层。抽屉是“对话框的一种摆法”：贴边整高、384 宽、直角（满高的边没有端点可圆）、标题 16/500，`.drawer-body` 是唯一滚动区。
- **提示条、通知、菜单栏的窄屏档。** 提示条的标记与正文 12 → 16、尾部按钮顶对齐；通知 460 宽、三栏网格，窄于 48rem 时动作下沉，类型标记占 24 槽位（本库不发图标集，所以是 6 的点，强制颜色下改画 `CanvasText`）；菜单栏与导航栏的标签在窄屏升到触屏档（36 / 40），静止标签回到正文色——把菜单名压成次要色读起来像禁用。
- **几处“看起来像 bug”的修。** 命令面板的分组标题被算成行，第六条结果藏在看不见的滚动条后面（上限改成九行高：六条结果 + 三个标题）；导航面板固定 320 宽，三个链接就多出 80 的空白；折叠的独立 disclosure 没有内缩，正文比标题左移 16；日历的相邻月份用第四种灰（约 2.6:1），改成与星期名同一档。
- **颜色选择器是一道证明题。** HeroUI 把颜色拆成六个组件，我们只有一个面板；套件用它六个组件拼出同内容的一侧，逐段比，结论是面板宽、值字段档位和窄屏色板折行要改，其余是同形不同义。
- **环形进度**拿到参照的三档直径（20 / 28 / 36）和环心读数 `.progress-ring-text`；轨道自己画环带（不再整体遮罩），所以读数不会被吃掉。**滚动区**按 SDK 的 `data-at-*` 在还有内容的一侧淡出，强制颜色下关掉。**开关**把手的间隙 2 → 4，之前贴着轨道边缘像被裁掉。

### 对比度与调色板

- **强调色填充和危险色填充单独拆出实色。** `--color-accent` 配白字只有 3.68:1；填充改用 `--color-accent-solid`（accent 混深墨），线、图标和焦点仍用 accent。危险色同理：`--color-danger` 是文字用的那一档（浅色 0.556、深色 0.72），`--color-danger-solid` 才是填充。三处对 HeroUI 的有意偏离记在 `docs/visual-parity.md`。
- **调色板在显式主题边界重算。** `light-dark()` 在声明处求值，嵌套的 `[data-ui-theme='dark']` 只改 `color-scheme` 时仍然拿浅色调色板，并排 specimen 的深色列和徽标混色因此静默错着（3.09–3.29:1）。基础调色板与动效 token 现在同时声明在 `:root` 与 `:where([data-ui-theme='light'], [data-ui-theme='dark'])`。


### 手册

- **示例变成一个文件。** `src/examples/<组件>/<名字>.tsx`，一个示例一个文件，自带 import、数据和标记；页面渲染它，并在「代码」里显示**同一个文件**（去掉 `meta` 对象），预览和代码不再可能对不上。`src/sections/<组件>.tsx` 缩成一行声明：id、分组、顺序、标题、说明。旧做法是同一个 demo 写两遍（标记一次、`<Snippet>` 里字符串一次），已经和组件本体脱节。
- **缩略图是组件本来的样子。** 卡片墙的图以前是文档页截图（侧边栏、标签、代码都在），现在是该组件的第一个示例：用 `/shot/<id>` 从同一个示例文件拍，脚本量出示例实际画出的范围（打开的浮层也算），把它缩放、居中到 720×480，取景跟着组件走而不是固定缩放——按钮和整张表都能占满卡片。卡片本身只留名字，不再塞一行会被截断的说明。
- **示例和它的文件是一对。** 「代码」展开后在代码上方写明文件路径（`src/examples/buttons/variants.tsx`），代码块右上角复制的是同一份文本；预览、路径、可复制的内容都来自那一个文件。
- **四个排版原语进了发布物**：`.row`、`.stack`、`.grid`、`.spread`（`styles/layout.css`）。示例里用它们排版，读者复制一整块代码时，用到的类就在已经引入的样式表里。
- **十六个预制块**（`templates/blocks/`，可复制源码，不进 npm）：应用外壳、栏顶、侧栏、KPI、小部件、图表、列表、看板、条目卡片、步骤条、设置、操作栏、文件树、聊天、发布面板、日程。块页面的「源码」显示的就是那个文件本身；它需要的结构样式发布在 `styles/compositions/`，否则复制过去用不了。

### 测试

测试重构：断言按“状态”和“外观”分层，跨引擎只跑状态。没有样式或导出变化，不改调用方代码，`tests/visual.ts-snapshots` 无需重拍。

- **跨引擎只断言状态。** 属性、焦点、取值、可见性、键盘和 axe 在 Chromium、Firefox、WebKit 上都跑；颜色字符串、亚像素盒子、过渡帧一律不再断言——外观归 `tests/visual.ts` 的截图。翻了一遍历史：156 个提交里 20 个在修测试，其中 16 个是“断言了中间渲染值”，4 个是“跨引擎断言了外观”，都跟跑几个引擎无关；而仅有的两条跨引擎真 bug（WebKit 点关闭又重开浮层、连续搜索丢滚动位置）修的是 `src/`。分层之后，另两个引擎的红灯只代表行为差异。
- **`waitForTimeout` 清零。** 16 处“睡一会儿再量”全部换成等状态（`waitFor` 读属性或可见性），包括之前两条 select 测试的 flake：按下 Enter 后立刻按方向键，SDK 还没高亮第一项，按键被吞，Enter 提交了旧值。
- **94 条测试收到 69 条，`tests/browser.ts` 从 2737 行降到 1500 行。** 删掉的是与截图重复的外观断言：按钮尺寸与颜色、徽标色调、开关滑块 1px 内缩、空状态居中、面板节奏、rtl 箭头方向、头像尺寸。顺带删掉一条“已知缺陷，故意留红”的表格紧凑密度断言。
- **耗时从 93 秒降到 42 秒。** axe 的 20 条整页审计（每条新建 context、重载手册、审整页）改成每主题一条：一个页面、九个浮层依次打开、只审刚打开的面板，问题仍按浮层名报出。打开自己页面的测试进 3 路并发池。

### 新增

- `scripts/tokens.ts`（`bun run tokens`）：检查每个 `var()` 都有声明（24 个 SDK 运行时变量写成显式白名单），以及颜色字面量只出现在 `styles/tokens.css` 和 `styles/skins/`。前者是静默失败——未声明的变量计算成空，组件退回 `inherit`；后者让 token 覆盖失效。已进 CI 的 `check`。
- `docs/browser-baseline.md`：写清支持下限（`@scope` 决定：Chrome 123 / Safari 17.5 / Firefox 128）、每个特性的引擎版本、兼容表能证明什么不能证明什么，以及三层测试的分工和四条写作规矩。之前这个下限哪里都没写，而引擎不认识 `@scope` 时整包样式不生效——不是降级。
- oxlint 之外的第二道静态检查，`CONTRIBUTING` 的测试章节和目录一并更新。

## 0.2.0

默认外观的一次打磨：画布从中间灰移到两端、尺寸收成两套有名字的阶梯、语义色补齐同一套三档。没有改名或删除公开 token，升级不需要改代码，但**视觉会变**：浅色画布更亮、深色更黑，命令面板行高 32 → 28px，头像 `sm` 22 → 24px，快捷键和分组标题 11 → 12px。`tests/visual.ts-snapshots` 需要重新生成（Linux 基线）。

### 主题包

- **画布从中间灰移到两端。** `--color-canvas` 浅色 0.968 → 0.978（色度 0.002 → 0.0015），深色 0.185 → 0.163。原来看起来脏，是因为画布落在中灰区间：浅色像一块灰板，深色像灰汤。现在浅色是带一点冷调的近白，深色是近黑，每一层表面都是**深度**的一步，而不是灰度的一步。浅色画布与白面之间保留 0.022 L 的差，因为扁平外观只有填充分层，没有边线可用。
- 画布一动，整条中性阶梯跟着重算：`surface / sunken / line / control-line / divider`、普通按钮的填充与悬停、字段悬停、开关轨道、分段已选块都重新落到同一相对位置，保持原来的层差。结果是对比度只增不减：`--color-faint` 在浅色画布上 4.61:1 → 4.85:1，图标在浅色悬停底上 2.96:1 → 3.11:1（这是原来唯一低于 3:1 的一对）。文字档位本身没有动。
- **两套高度阶梯，两套名字。** 新增 `--row-xs/sm/md/lg`（30/32/34/38）给表格、折叠标题和日历格；`--control-xs/sm/md/lg` 只给能和另一个控件并排放进一行的东西。以前九个高度里只有四档有名字，其余五个是字面量，于是分页 28px 和命令面板 32px 各自拍板，并排放着差 4px。现在：菜单行、选择器行、命令面板行、分页、图标按钮 `sm` 一律 `--control-sm`；按钮、输入、标签页 `--control-md`；命令面板搜索行 40 → `--control-lg` 36。
- **头像走控件阶梯**：`sm / 默认 / lg` = `--control-xs`/`sm`/`lg`（24/28/36）。头像不再是唯一一个 22px 的东西，表格行里的头像、徽标和行操作按钮因此站在同一条基线上。
- **字号去掉 11px 这一档。** 原 `text-2xs` 的五处用途（快捷键、分组标题、日历星期、头像首字母、徽标注释）并入 `--text-xs`。11 与 13 相差一像素却同屏出现，读起来像两处意外而不是一个刻度表；HeroUI 和 shadcn 都只有 12/14/16 三档。
- **图标从七个尺寸收到三个**：`--icon-sm/md/lg`（14/16/20）。原先的 11/15px 一次性值全部归位；按钮里的 18px 保留（glyph 自带内边距，18 画出来才和 16 的图标同一视觉重量），并在 `button.css` 里写明这是唯一例外。
- **语义色补齐三档并真正接上。** `--color-success-soft`、`--color-warning-soft`、`--color-info-soft` 之前声明了却零引用：Badge 和 Notice 各自手写 `color-mix`，同一个色调因此有三种透明度。现在 Badge 底色、Notice 底面和危险幽灵按钮的悬停底色读同一个软色 token；Badge 实心变体的文字改用 `--color-inverse`（原来用 `--color-surface`，在深色下等于把近黑文字放在浅色底上没有错、但没有语义）。
- 皮肤跟着重定基线：soft 的画布降到 0.972 / 0.172，比默认更沉，这样带描边的面仍然是“白卡片”。

### 文档站

- **断点从视口换成容器。** 两条侧栏可以各自拖动和收起，所以 `1280px` 这个数字根本不知道正文还剩多宽：两侧栏全开时 1280 宽的窗口里正文只有 1047px。`.docs-main` 现在是 `container: main`，TOC 的显隐、正文的右内边距都按正文列宽判断；`.props-frame` 按自己的宽度切换表格布局（`fixed` ↔ `auto` + 最小 640px）；`.docs-bar` 按自己的宽度收起搜索标签；皮肤工坊的双列按页面宽度切换。换来的是行为正确：窗口 760px、导航收成抽屉时，表格拿到 720px，于是保持固定列宽——旧的视口规则会在 900px 以下无条件把它改成自动布局。
- 手册的“颜色与尺度”补上 `--row-lg` 和 `--icon-md` 两格。

### 工程

- 新增 oxlint（`bun run lint`，CI 里排在 typecheck 之前）。之前代码里已经有一处 `oxlint-disable-next-line`，却没有 linter 配置也没有脚本。四条规则误报按“说明原因 + 单行禁用”处理，其余是真问题，顺手修掉：`Search.tsx` 的平台检测从 effect 挪到 state 初始化（少一次渲染，快捷键提示不再先闪一下 Ctrl），`notices.tsx` 删掉未使用的 `Toast` 导入，`tests/docs.ts` 去掉永远为真的 `|| '.'`。
- 尺寸断言改成读 token：`command-item`、头像、表头、表格行都不再写死 32/22/38/30，而是和 `--control-*`、`--row-*`、`--icon-*` 比对——这样下次调阶梯，测试跟着走，而不是变成改数值的活。

## 0.1.2

以样式和文档修复为主，没有导出或 token 改名，升级无需修改代码。

### 主题包

- 文档站的路由、图标、Markdown 和代码高亮移到开发依赖。公开导出和 peer 依赖不变。
- 键盘聚焦链接、选择控件、日历和滑块时，使用下划线或内描边。强制颜色模式下保留选中标记。
- 加深浅色画布上的次要文字和徽标文字，改善表格悬停、选中时的对比度。
- `TokenInput` 的长文件名可换行，移除操作的点击区域为 24px。支持从右到左排版的标签指示条、日历与分页箭头。
- 侧栏动画按布局宽度计算，避免缩放容器内的首帧跳动。无效缓动值会直接完成开合。

### 文档站

- 组件页并行加载示例与属性表。按 ⌘K 或 Ctrl+K 可直接搜索页面、SDK 部件和主题变量。目录和搜索结果可分享，切页保留皮肤与配色。
- 快速开始、表单校验和行内标记输入提供独立示例。皮肤工坊的预览与导出样式保持一致。
- 侧栏标明当前页面。手机上导航变成抽屉，按 Esc 关闭后焦点回到入口。跨断点调整窗口时保留正文、草稿和选区。溢出的表格可用键盘滚动。
- 文档链接支持直接访问和刷新。首次绘制采用所选配色。皮肤加载失败时使用默认样式，页面或搜索加载失败时保留导航和重载入口。

## 0.1.1

没有样式、token 或导出变化，升级无需修改代码。

- README 重写成安装与接入指南：只留下完成接入需要知道的东西。组件用法、公开类名和 `data-*` 取值移到 `docs/components.md`，它不随 npm 包发布，在 GitHub 上读。
- 新增 `CONTRIBUTING.md`：样式分层、`data-slot` 约定、token 与私有变量的边界、测试和发版流程。
- 手册页可以分享外观：`?skin=soft&theme=dark#buttons` 会恢复同样的皮肤、主题和章节。

## 0.1.0 · 首次公开发布

- 包名 `design-system` → `snowdrop-ui`，全部导入路径同步改为 `snowdrop-ui/*`。`tests/docs.ts` 不再重复写字面量，改为从 `package.json` 读包名，下次改名不会再让文档断言一个不存在的路径。
- 移除 `private: true`，发布到 npm，许可证 MIT，仓库转 public。
- 版本号从内部的 `2.0.0` 重置为 `0.1.0`：此前的版本号只标记内部迭代，公开的语义化版本从这里开始。
- README 的文档链接改指 GitHub：`docs/` 与 `templates/` 不随包发布，相对链接在 npm 页面上是死链。
- 本版本包含的全部改动见下面的逐条记录（英文原始条目）以及「冷中性色与可辨识的控件」一节（同一批改动的中文摘要）。

---

- **Text contrast: every level now clears 4.5:1 on the ground it is actually drawn
  on, and the rule is written down instead of implied.** `--color-faint` was
  `oklch(0.62 …)` — 3.4:1 on the canvas, 3.1:1 on a table header — and it was the
  colour of every table header, every segmented track's unchecked label and every
  caption. An axe run over the handbook reported `color-contrast` on 198 nodes in
  light mode. `--color-subtle` (7% ink over the canvas: a header fill, a segmented
  track, a badge) is the darkest ground a text level appears on, and AA there caps
  the lightness at 0.52, which leaves no room for a lighter tier *on subtle*. So
  the levels are now split by ground, not by taste: `--color-muted` L 0.49 clears
  subtle (5.12:1) and every lighter surface, `--color-faint` L 0.55 clears the
  canvas (4.54:1) and the surface (4.78:1) but **not** subtle (4.13:1) — and the
  places that draw faint-on-subtle (table headers, the handbook rail, template
  status lines, hint text, command shortcuts) moved to `muted`. `--color-icon`
  stopped aliasing `faint`: a glyph needs 3:1, not 4.5, so icons keep the lighter
  step and the chrome does not get heavier.
- **`--color-accent` L 0.56 → 0.55.** As text on the canvas the brand blue measured
  4.49:1 against a 4.5 threshold. One hundredth of L is under a perceivable
  difference; the hue and chroma that make it the blue are untouched.
- **Tone tokens darkened to survive their own tint.** A badge is the tone as text
  on the same tone at 12–14% alpha; success/warning/info measured 4.07–4.33:1
  there. Success L 0.52 → 0.49, warning 0.55 → 0.51, danger 0.55 → 0.53, info
  0.55 → 0.51; all four now clear 4.5:1 on their tint over the canvas (4.56–4.73).
- **A compact table row is 30px again, not 31.** `td` inherited the UA's 1px block
  padding, which sat on top of the row's fixed `block-size`, so the 28px row action
  made a 30px row measure 31. Cells now set `padding-block: 0`; `vertical-align:
  middle` keeps the text where it was.
- **The browser suite asserts the decision, not a copied number.** It had drifted
  72 assertions behind the stylesheets (pre-OKLCH palette, the old 26/30/36 ladder)
  and could not run at all on a Mac — it hard-coded `/opt/google/chrome/chrome` as
  the only browser. Heights now compare to `--control-*`, radii to `--radius-*`,
  colours resolve a token through a probe element, and every `[data-size]` must be
  a rung of the ladder. 94 tests, 533 expectations, green on Playwright's own
  Chromium: `bun run test`.

- **`@ui-sdk/core` and `@ui-sdk/react` move to `0.1.0-beta.25`.** The pinned
  devDependencies were `0.1.0-beta.16`; the one consumer already runs
  `0.1.0-beta.25` against these same stylesheets, so the theme is now verified on
  the version that is actually installed. Nothing the theme reads moved: all 148
  `data-slot` parts targeted by `styles/` still exist in beta.25 — 131 declared by
  a core primitive's slot schema, 15 by a renderer part module, one
  (`token-input-host`) written by the token input's own view code — and
  `data-orientation` still reports `horizontal` and `vertical`. Six of the 15 part
  slots (`combobox-empty`, `combobox-item-text`, `combobox-item-indicator`,
  `combobox-trigger`, `select-item-indicator`, `tabs-indicator`) left the primitive
  schemas for parts in beta.25; the attributes they write are unchanged, which the
  handbook's rendered DOM confirms. The peer range stays
  `>=0.1.0-beta.16 <0.2.0`: no rule here depends on a beta.17–beta.25 addition, and
  a theme that only needs “some beta” should not force an upgrade.
  `snowdrop-ui/resizable-sidebar` keeps its structural `SidebarMotionDetails` for
  the reason it was introduced: beta.25 added `handle-reset` to
  `ResizableLayoutChangeReason`, so a `.d.ts` that imported the real type would
  still clash with the second copy of core that a `file:` install leaves beside the
  app's own.

- **A tint is its own colour at alpha, never that colour mixed into a surface.**
  Badge tints were `color-mix(tone, var(--color-surface))`, so the same badge
  rendered four different fills depending on what it was drawn on: a light plate
  on the canvas, another on a card, another on a hovered row, and a visibly
  different one on a selected row — the state of the row it happened to sit in
  bled into the chip that stated a fact about the row. They are
  `color-mix(tone, transparent)` now (12–14%, one point more than the old mix,
  which keeps the rendered value over a surface identical), so the tint composes
  with the row the way `--color-subtle` does and a badge never needs to know its
  container. Same rule as the icons entry below: alpha composites, a mix guesses.

- **The selected segment is a token, and it is a step above the track.** The pill
  was `--color-surface`, which only reads as "raised" in the light scheme: the
  dark track is 5% ink over the canvas, which lands on the surface's own value,
  so the pill and the track painted the same colour and the chosen segment was
  visible only as its shadow. It is
  `--color-segmented-selected` now (`oklch(1 0 0)` light, `oklch(0.34 0.006
  265)` dark, on the palette's own ladder beside `--color-switch-track`), and
  `--color-segmented-selected-hover` derives from it instead of from the
  surface, so a skin can raise or flatten the pill without touching the rest of
  the palette. Measured on the report card in dark: track `#1d1e1f`, the old
  surface pill `#1c1c1e` (i.e. the track's own value, which is why the chosen
  segment disappeared), the new pill `#37383b` — contrast 1.44, against 1.25 in
  the light scheme.

- **The pill is centred in the track, not placed from a rounded offset.** The
  primitive positions the indicator from `offsetTop`/`offsetLeft`, which Chrome
  reports in whole CSS pixels; under a non-integer page zoom (a 90% browser zoom
  is enough) the 2px padding rounds away and the pill is drawn a pixel high —
  off-centre on first paint, and "fixed" by any later interaction that
  re-measures at rest. Horizontal controls now derive the vertical axis from the
  track (`inset-block-start: 50%`, `translate: 0 -50%`), which is exact for any
  padding, border or zoom because the padding is symmetric. Vertical controls
  stack rows and keep the measured offset.

---

- **State fills are translucent ink.** `--color-subtle`, `--color-hover` and
  `--color-pressed` were opaque greys, so a hovered or selected row painted over
  the guide line it sits on and the line disappeared. They are `color-mix(...,
  transparent)` now: the same rendered value over a surface (light 7/10/14%,
  dark 5/8/12%), but whatever is underneath still shows through. One value also
  lands correctly on the canvas and on the surface, so a control no longer has to
  know which one it is on.

- **Colour states first, press scale second.** A control's feedback is its
  background and text colour; the `.97` shrink is a flourish that only belongs on
  a target. Full-width rows (`[data-block]`, e.g. a sidebar entry) and fields
  (`select-trigger`) keep the colour change and skip the scale — on them the
  shrink reads as the layout moving. Tabs gain the press (`.98`) because they are
  targets, not rows.

---

- **icons:** a two-tone icon's second tone is its own colour at 45% alpha, not a
  mix toward the canvas. On a card in dark mode the canvas is darker than the
  card, so the mix produced a tone *below* the surface: every duotone glyph read
  as a bright outline with a hole in it, and the glyphs lost their body exactly
  where the background got lighter or darker than the canvas. Alpha composites
  against whatever the icon is actually drawn on, so one value serves both
  themes (measured on the topology legend: the same at 34%-toward-white in
  light, and visibly filled at 45% over a 0.225 card in dark).

---

- **select:** the leading icon of a select is centred in its row. The SDK renders
  it as a plain `<span>` inside the trigger, so the glyph was laid out on the
  text baseline inside a 19.6px line box: it sat visibly high and carried the
  line height into the gap before the label. `select-value-icon` and
  `select-item-icon` are now a 15px inline-grid, the same box as a field's own
  leading icon and the trigger's chevron.

---

- **icons:** a control decides its icon size, and the sizes step with it. The
  button drew 14px icons at `sm`, 16 elsewhere, and `icon-sm` inherited 16; this
  is one step per control height (sm 16, base 18, lg 20), so a 28px button no
  longer carries a mark smaller than its own text. Tabs draw 16px (they were
  14), and a select's chevron uses the field's 15px so it matches the leading
  icon of a field. A caller's `size` prop still wins outside these components.

---

- **badge:** an `accent` tone. The badge covered success / warning / danger /
  info, so an application with an accent-coloured state (a selected kind, the
  lane a node was reached through) had to re-describe the badge to get it.

---

- **tabs:** the indicator travels with `translate` instead of `inset-inline-start`.
  Switching tabs often mounts a panel full of rows in the same frame; a
  transition on a layout property is then dropped and the underline snaps,
  while `translate` goes to the compositor and keeps moving. The measurement
  properties are registered with `@property`, so engines that treat an
  unregistered custom property as discrete can interpolate them too.

---

- **fields:** a select trigger is a field, so it wears the field chrome — one
  border, one fill, one height, the same as an input next to it. It also gains
  the `data-size="sm"` step inputs already had. A form that mixes a filled
  borderless select with a bordered input is a form with two visual grammars.

---

## 公开发布前的内部迭代记录

下面这些版本号来自包还没对外发布时的内部迭代，和公开的语义化版本没有对应关系。

### 未发布 · 冷中性色与可辨识的控件

- 盒模型统一为 `border-box`（`[data-ui]` 内 `*`）。组件写 `block-size` + `border` 时，说的是操作者看到的那个盒子，不是内容区。分段控件的选中指示块就是受害者：它声明 24px 高，因为 1px 边框实际画成 26px，越过轨道圆角垂到控件外。需要内容盒的地方（复选框的勾、日期段）本来就显式声明 `content-box`，不受影响。
- 分段控件指示块同时显式声明 `border-box`：它的几何来自它所覆盖的那一项。
- 输入框新增 `data-size="sm"`（28px、`--text-sm`、8px 内边距）：工具栏一行里字段和 28px 按钮同高，不必再让应用自己写一份「`.filter`」样式。默认仍是 32px。

- `base.css` 增加文档基线：`html/body` 的 margin 归零、高度撑满。主题给的是「视口内的应用外壳」，浏览器默认的 8px body 外边距会变成整页一圈缝隙，并额外制造 16px 页面滚动。是否滚动由应用决定，不由主题决定。
- `snowdrop-ui/resizable-sidebar` 的类型不再引用具体 `@ui-sdk/core` 版本：它只读布局比例和 `reason`，改成结构化类型后，消费方升级 SDK 不会再出现两份 core 类型不兼容的编译错误。

- 中性色改为略偏冷（hue 265，chroma ≤ 0.007），强调色从靛紫移到正蓝，成功/警告/错误同步降噪：一屏只留一处饱和。
- 默认按钮底色与画布拉开约 2.5% 亮度，禁用态不再消失；字段统一为「描边填充」，按钮统一为「纯填充」，一个控件只用一种边界模型。
- 状态：禁用保留原填充，只降透明度；处理中保留变体填充并覆盖转圈，不再读成 outline 变体。
- 聚焦改为一根内嵌 1px 线（`--color-focus-line`），没有外扩环、不引起位移；输入框仍是强调色描边。
- 字号去掉半像素：11/12/13/14/16/19/23/29；控件高度 24/28/32/36。
- 圆角收敛为 4/6/8/12/14；`--color-faint` 与 `--color-icon` 合并，灰阶层级减到两级。
- 皮肤 `soft` 同步到冷中性；手册的颜色与尺度卡片改成新数值。

- 新增 Token Input 与 Trigger Menu 样式：token 用中性底色和可选强调文字，移除按钮随悬停显形；触发菜单沿用浮层、菜单行的边框、阴影和高亮反馈。
- 新增 `text` 按钮变体：无表面、无固定高度，沿用周围字号，用于正文和密集行里的动作；共享 `confirm()` 的动作行现在也有对齐和间距。
- 触摸基线：去掉系统点击高亮，可点元素使用 `touch-action: manipulation`，按钮与菜单项长按不弹系统菜单，Toast 区让开安全区；`table.css` 补上漏掉的 `hover: hover` 守卫，并新增源码扫描测试。原生 overscroll（回弹与下拉刷新）保持不变。
- 粗指针下的控件尺寸、输入字号保持不变。
- Dialog 加了一道 60% 的 `--color-control-line` 描边：暗色画布上浮层只比页面亮 0.045 L，阴影在暗背景里看不见，薄边才是分层依据。颜色单独成一条 `:is()` 规则，因为共享的 `:where()` 块和 SDK 的 popover 重置同为零特异性，会被后者压掉。
- 补齐触摸细节：`text-size-adjust` 阻止 Safari 横屏放大；标签页、分段项和日历日期也禁用长按菜单与文字选择；Dialog 的宽高、四边 Toast 和浮层宽度都扣除安全区；Dialog 高度支持 `--viewport-height`，供应用在键盘弹出时传入视觉视口高度；标签页可横向滚动，不再把窄屏页面撑宽。

### 2.0.0 · 扁平默认与皮肤

**破坏性变更**：默认外观改为扁平。对照组件的默认背景、边线、阴影和中性色阶都与之前不同；不需要旧外观的项目可以不再导入任何额外样式。

- 默认外观就是原来的扁平样式：透明框架、灰度填充、控件保留 1px 不可见边框、无日常阴影。
- 原来的带描边外观移为 `snowdrop-ui/skins/soft.css`，只在 `:root` 上覆盖变量。
- 皮肤只允许声明自定义属性，不改几何、层级或组件规则；`snowdrop-ui/skins/*` 按通配导出，新增皮肤不用改 `package.json`。
- `snowdrop-ui/flat.css` 保留为兼容别名，导入不再改变任何东西，可以删除。
- 手册用 `?skin=soft` 预览皮肤，替换原来的 `?appearance=` 参数。
- 包改为 `private: true`，定位为主题层；`files` 不再包含模板与设计文档，`templates/` 仍可在仓库内复制使用。
- 新增 `docs/reference.md`：token、公开类、`data-*` 取值和已样式化部件全部由 `bun run docs` 从样式生成，不再手写。
- 新增 `tests/docs.ts`：校验参考与样式一致、文档相对链接可打开、`snowdrop-ui/*` 导出路径存在、README 的 SDK 版本等于锁定的版本、文档提到的 token 都存在。
- 重建计划与工作日志移入 `docs/history/`，开头标明是历史记录；README 增加文档地图，不再写死测试数量。

### 交互反馈

- 容器外框、普通按钮与字段的底色及边线、开关轨道可通过独立变量覆盖。
- 浮层默认以阴影区分层级，不显示外框；分段控件默认以底色区分轨道和选中块，并减弱选中项的悬停颜色。主按钮、危险按钮共用底部内嵌细线。
- 新增 SDK Resizable 分隔线样式和可选侧栏裁切动效。调宽跟手，拖过阈值可折叠、反向拉回；支持键盘和减少动效。
- UI SDK React 和 Core 更新到 `0.1.0-beta.16`。
- 手册区分立即生效与确认后应用；工作台示例使用真实的筛选、分页与新建流程，未接入操作明确标示。设置模板保存当前草稿，取消恢复上次保存的值。
- 中性悬停、按住、打开和选中使用不同反馈。文字和图标按钮按下时整体轻缩，开关滑块向内拉长，操作行不缩放。禁用和处理中不响应悬停或按住。
- 原生与 SDK 的文本、组合和分段输入共用外框；复选框和开关共用尺寸、状态颜色和按压反馈。字段清除交给 SDK；文字、图标、字段内动作和分页箭头共用按住动效。
- 输入框编辑时将原有边框换成强调色，不加 ring；组合输入由外框显示编辑或错误状态，错误色优先。
- Select 和 Combobox 都用勾号表示已选，灰底只表示当前高亮。信息 Badge 与 Notice、Toast 共用信息蓝，「进行中」保留中性。
- 标签页和标准按钮同高，悬停背景与指示线分开。表格选择框勾选前后保持原位，滑块把手改为 8 × 16px 圆角短块。
- 手册的中文月历日格仅显示数字，保留完整日期供读屏使用。
- 浮层从 SDK 锚点出入，Accordion 和 Collapsible 共用标题箭头与实测高度动效。减少动效时去掉装饰性过渡；工具栏随容器宽度收起分隔线。

### 1.0.0 · 页面模板

- 新增 `templates/workbench.tsx`：完整工作台骨架，包含侧栏、页头、指标、状态筛选、搜索、项目表格、进度和分页；筛选与搜索共用一套空状态。
- 新增 `templates/settings.tsx`：设置页骨架，包含设置导航、通知开关、工作区字段、保存/重置和保存状态。
- 新增 `templates/templates.css`：`.tpl-*` 页面外壳；侧栏 184px、主区独立滚动、顶栏吸附，用容器查询在 700px 以下隐藏侧栏。
- 模板只做布局和示例数据，复用面板、设置行、提示条、空状态、表格、分页、Switch 等现有类和 SDK 组件，没有新增控件视觉。
- 手册新增“页面模板”章节与两个固定高度的实时预览；模板文件随包发布，附接入说明。
- 验证增至 52 项浏览器测试，新增工作台筛选/搜索/分页、设置保存/重置、窄容器侧栏收起；axe 覆盖模板渲染。

### 0.9.0 · 检索、命令与分页

- 新增 Combobox 样式：单选复用 `.input-group` 的 30px 外框，多选使用 `ComboboxChips` 和 20px chip；面板沿用浮层表面，选项 28px，选中标记靠右。
- 新增 Command 样式：`.command-search` 为 40px 搜索行，列表最高 260px，条目 32px；图标、分组标题和快捷键各就各位，空结果不占高度。
- 新增 Pagination 样式：28px 方形页面链接，当前页使用 `--color-accent-soft`；两端的步骤保留焦点并降低透明度。
- `overlay.css` 的浮层和行 recipe 扩展到 `combobox-content`、`combobox-item`、`command-item`、分组标题、分隔线和指示器；三个新组件没有复制表面规则。
- 手册新增“组合框”“命令”“分页”三节，并补上多选 chip、命令空态和 320px 下的分页换行。
- 验证增至 49 项浏览器测试，新增筛选/回退/表单值、chip 增删、命令执行与空态、分页当前页与尺寸；axe 增加 Combobox 打开态。

### 0.8.0 · 业务面板与反馈

- 新增 `.panel`：`.panel-head` / `.panel-body` / `.panel-footer` 三段式容器，头部承载标题、说明和操作，底栏使用 `--color-subtle` 与顶部分隔线。
- 新增 `.settings-list` / `.settings-row` / `.settings-copy`：设置行标签在左、控件在右，列表模式自动加行分隔线；替代原来只存在于手册的 `.switch-row`。
- 新增 `.notice`：内置 `info / success / warning / danger` 四种色调，背景和描边由同一色调派生，正文保持正文色；图标与尾部操作各占固定位置。
- 新增 `.empty-state`：居中图标、标题、说明和操作组，适合列表、搜索和首次使用。
- 手册的“设置卡片”改用 `.panel`，删除手册内的重复样式；新增“面板与设置”“提示条”“空状态”三节。
- 验证增至 45 项浏览器测试，新增面板分段、设置行对齐与分隔线、提示条色调、空状态居中。

### 0.7.0 · 统一细节

- 圆角收敛为 `4 / 6 / 8 / 10 / 12 + pill`：控件 6px、面板 8px、浮层 10px、对话框 12px；嵌套圆角按“外层 − 内边距”推导，分段控制和菜单条目随之统一。
- 新增 `--color-control-line-hover`：输入框、复选、单选、开关使用同一条悬停边界；强调色悬停/按下收敛为 `--color-accent-hover` / `--color-accent-active`。
- 新增 `--opacity-disabled`、`--motion-base`、`--motion-slow`、`--shadow-thumb`、`--shadow-tooltip` 与 `--z-*`；Tabs、Accordion、Segmented 的 180ms 和 Toast 的 320ms 不再散落在组件里。
- 新增共享 `overlay.css`：Menu、Select、Popover、日期面板共用一层表面、进场和层级；菜单行、指示器、分隔线、分组标题也由一份 recipe 提供，后续 Combobox / Command 可直接复用。
- 浮层去掉阴影里的 1px ring，只保留 border，避免双层描边；对话框仍用 12px 圆角与自己的层级。
- disabled 统一为 `.45`；整组禁用时不再让子项叠加透明度（分段控制、滑块、输入组）。
- 新增 [设计规则](docs/design-rules.md) 与组件适配清单；验证 42 项浏览器测试保持通过。

### 0.6.0 · 表格、反馈与确认

### 表格

- 新增 Table 样式：`.table-frame` 负责边界与横向滚动，`.table` 使用原生 table 语义，表头 32px、行高 38px，`data-density="compact"` 为 30px。
- `data-sticky` 让表头在 `.table-frame` 的滚动区域顶部吸附；`table-check`、`table-num`、`table-actions` 分别处理选择列、数字列和行操作列。
- 勾选行内的 `.checkbox` 会自动高亮整行，也可以用 `data-selected="true"` 标记当前行。
- 带色调的 Badge 改用不透明底色，避免位于选中行等带背景的表面上时对比度不足；浅色下 info 徽标由 4.26:1 提升到 4.87:1。
- 验证增至 40 项浏览器测试，新增表头吸附、密度切换、选中态、数字对齐和 320px 横向滚动。

### 通知与确认

- 新增 Toast 样式：右下角堆叠、360px 上限、6px 类型圆点、圆角浮层阴影；堆叠、暂停、Escape、划动与播报由 SDK 负责。
- 新增 AlertDialog 样式：复用对话框的遮罩、面板、标题与说明，`alert-dialog-close` 沿用按钮皮肤；点击遮罩不关闭。
- 工具栏与表单演示补充可观察的操作反馈；侧栏导航在条目变多后改为内部滚动，底部主题控制不再被挤出视口。
- 验证增至 42 项浏览器测试，新增 Toast 类型/堆叠/操作/关闭，AlertDialog 的遮罩、Esc 与焦点返回，以及打开状态下的 axe 检查。

### 0.5.1 · 工具栏换行与审计补齐

- 工具栏新增 `.toolbar-group`：一组控件不会被换行拆开，分隔线只出现在组之间；窄于 380px 时隐藏分隔线，320px 下不再留下悬空的竖线。
- 工具栏新增 `data-block` 与 `.toolbar-spacer` 用法示例：撑满宽度，并把主操作推到右侧。
- 表单补充 `.field-row`（标签与状态并排）和 `.input-addon`（输入前后缀）示例与测试。
- axe 检查扩展到菜单、选择器、Popover、对话框和日期面板的打开状态；浅深主题均无 serious/critical 违规。
- 验证增至 37 项浏览器测试。

### 0.5.0 · 折叠、滑块与数据展示

- 新增 Accordion：38px 标题、单项展开、箭头旋转、悬停底色。
- 新增 Slider：4px 轨道、16px 滑块、按压缩放，支持单值与区间。
- 新增 Avatar：22/28/36px 三档，图片加载前显示回退；`.avatar-group` 支持叠放。
- 新增 Progress：6px 轨道，完成时自动使用成功色。
- 手册新增对应章节与导航；验证增至 35 项浏览器测试。

### 0.4.0 · 菜单与选择器

- 新增 Menu 样式：28px 条目、右侧快捷键、复选/单选指示、分组标题、分隔线、危险操作与子菜单入口。
- 新增 Select 样式：触发器复用按钮皮肤，箭头随展开旋转；面板最小宽度跟随触发器，选项与禁用项沿用菜单节奏。
- 菜单、选择器和 Popover 一样，可用 `.popover-anchor` 与 `anchor="#id"` 把按压缩放和面板定位分开。
- 手册新增菜单与选择器章节；工具栏的“更多操作”改为真实菜单。
- 验证：31 项浏览器测试，包含菜单键盘高亮、复选/单选保持打开、选择器键盘操作与表单值。

### 0.3.0 · React 重建

从零重写为 React 19 的样式层，旧的 HTML/Vue 兼容实现留在 Git 历史中。

- 只交付 CSS 和使用约定；交互、状态、定位与表单几何由 `@ui-sdk/react` / `@ui-sdk/core` 提供。
- 不导入 `@ui-sdk/core/web.css`；样式匹配 `data-slot`、状态属性与 `--segmented-control-indicator-*`、`--active-tab-*` 等公开变量。
- 新 token：中性灰结构、单一强调色、30px 控件、6px 圆角、11–14.5px 界面字号；浅深主题共用语义名。
- 按钮：默认 `secondary`，另有 `primary`、`ghost`、`danger`；`sm` / `lg` / `icon` / `icon-sm`。处理中与禁用沿用 SDK 的 `data-pending` 与原生禁用状态。
- 标签合并为 `.badge`，`secondary` / `outline` / `ghost` / `solid`、四种色调与 `data-shape="pill"` 独立组合。
- 新增 Tooltip、Popover、Segmented Control、Toolbar、原生表单控件、Dialog、Tabs、Calendar 与 Date Picker 样式。
- Popover 触发按钮按下缩放时，用 `.popover-anchor` 与 `anchor="#id"` 保持面板不位移。
- 移除旧版的 0.2.0 行为模块、模板下载与纯 HTML 入口。

已验证 `@ui-sdk/react` / `@ui-sdk/core` `0.1.0-beta.13`。beta 版本的 API 可能变化，升级前请重跑浏览器测试。
