# 重建工作日志

> 历史记录：按当时的批次记下的实现与验证数量，**不代表当前接口**。当前文档见 [README](../../README.md) 和 [样式参考](../reference.md)。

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

## 批次 C · 表单、对话框与标签页

- 表单字段和选择控件使用原生 HTML：`.field`、`.input`、`.textarea`、`.input-group`、`.checkbox`、`.radio`、`.switch`。30px 控件与按钮同一节奏；没有自绘焦点环。
- 校验状态用 `aria-invalid` 驱动边界色；输入组里的清除按钮是普通按钮，不包装输入框语义。
- 复选框支持选中与半选；复选、单选、开关都统一了未选中悬停、选中悬停和按下回弹。
- 设置卡片演示了一个完整原生表单：文本、单选、开关、提交与重置，值通过 `FormData` 读取。
- Dialog 直接使用 SDK：遮罩、初始焦点、Esc 关闭和焦点返回都由 SDK 负责；面板 420px，浅描边和浮层阴影。
- Tabs 使用 SDK 的 `TabsIndicator`，指示条由 `--active-tab-*` 驱动；方向键切换和面板显示由 SDK 管理。
- 深色下警告色调整为 `#7f5309`，修复自动对比度检查中的 4.39:1。
- 验证：24 项浏览器测试通过；axe（WCAG A/AA，浅色与深色）无 serious/critical 违规。

## 增量 · 菜单与选择器（0.4.0）

- Menu：直接使用 SDK 的 Menu 部件；28px 条目、右侧勾选与快捷键、分组标题、分隔线、危险项。
- Select：触发器复用按钮皮肤，168px 起；展开时箭头旋转；面板宽度跟随 `--anchor-width`，选项与菜单同一节奏。
- 复选和单选项设置 `closeOnSelect={false}`，调整显示选项时菜单保持打开。
- 工具栏的“更多操作”从 Tooltip 换成真实 Menu；Tooltip 触发器数量相应减少。
- 验证：31 项浏览器测试；新增菜单键盘高亮、复选/单选保持、选择器键盘和隐藏表单值。

## 增量 · 折叠、滑块与数据展示（0.5.0）

- Accordion：单项展开、38px 标题、箭头旋转；条目边界沿用分隔线。
- Slider：SDK 负责定位、拖动和隐藏范围输入；轨道 4px、滑块 16px，按下放大。
- Avatar：22/28/36px，图片加载完成前显示首字母回退；`.avatar-group` 叠放。
- Progress：6px 轨道、`--progress-value` 驱动宽度，完成状态使用成功色。
- 验证：35 项浏览器测试；新增折叠 aria-expanded、滑块键盘与按压、头像尺寸/回退、进度值与完成色。

## 批次 D · 日期与交付

- Calendar 与 Date Picker 直接使用 SDK；日期网格、方向键、min/max、手动输入和表单 ISO 值沿用 SDK。
- 日历翻页和标题用中文 `aria-label`；`showOutsideDays={false}` 去掉范围外月份的干扰。
- 日期字段用 SDK `Field` 串起标签、描述和输入框；输入框复用 `.input-group` 和 `.input-action`。
- 日期选择的面板沿用浮层视觉，`data-starting-style` / `data-ending-style` 控制进出场。
- 补齐 README、CHANGELOG 与打包检查；`package.json` 声明 React 19 / UI SDK beta 的 peer 依赖。
- 验证：27 项浏览器测试通过；日期选择、范围禁用、隐藏 ISO 输入、Esc 关闭和焦点返回均覆盖。

## 收口 · 工具栏换行与审计（0.5.1）

- 工具栏原本在 320px 换行时会把分隔线留在行尾。现在控件按 `.toolbar-group` 分组，组内不拆行，换行只发生在组之间。
- 窄于 380px 时隐藏分隔线，靠组间距区分；320px 下变成两行，没有悬空竖线。
- 补上 `data-block` 和 `.toolbar-spacer` 的示例：宽工具栏把「发布」推到右侧。
- 补上 `.field-row`（标签 + 未验证标签）和 `.input-addon`（地址前后缀）的示例与几何断言，消除只有声明没有验证的公开类。
- axe 从只检查初始页面扩展到菜单、选择器、Popover、对话框和日期面板打开后的状态；浅深主题均无 serious/critical。
- 验证：37 项浏览器测试通过。

## 增量 · 表格（0.6.0）

- 新增 Table：`.table-frame` 负责边界和横向滚动，`.table` 使用原生语义；表头 32px、行高 38px，紧凑密度 30px。
- `data-sticky` 把表头吸附在滚动容器顶部；`.table-check` / `.table-num` / `.table-actions` 处理选择列、数字列和行操作列。
- 行选中直接跟随真实复选框（`:has()`），也支持 `data-selected`；菜单、选择器和头像在同一张表里复用。
- 发现并修复带色调 Badge 在选中行上的对比度不足：改为不透明底色，浅色 info 从 4.26:1 到 4.87:1。
- 手册新增“表格”章节与密度切换；验证 37 → 40 项，axe 浅深主题仍无 serious/critical。

## 增量 · 通知与确认（0.6.0）

- Toast 直接使用 SDK：区域固定在右下角、宽度 360px 上限；toast 为圆角浮层面板，`data-type` 用 6px 圆点表示成功/信息/警告/错误。
- 堆叠位移、悬停暂停、Escape、划动和读屏播报都由 SDK 负责；样式只补面板、标题、说明和按钮皮肤。
- AlertDialog 复用对话框的遮罩与面板样式；`alert-dialog-close` 进入按钮皮肤列表。点击遮罩不会关闭，确认按钮的 `action` 在关闭前运行。
- 发现侧栏在新增两个目录项后把主题控制挤出 900px 视口；导航区改为内部滚动，底部保持可见。
- 手册新增“通知”章节和“不可撤销的确认”示例；验证 40 → 42 项，axe 覆盖 Toast 与 AlertDialog 打开态。

## 统一 · 圆角、状态与共享浮层（0.7.0）

- 把半径收成 4 / 6 / 8 / 10 / 12 + pill 五档，并确定“嵌套圆角 = 外层 − 内边距”：分段控制 8 + 6，菜单 10 + 6，对话框 12。
- 新增 `--color-control-line-hover`，输入框、复选、单选、开关的悬停边界现在来自同一个值；强调色悬停/按下也收成 token。
- disabled 统一 `.45`；分段控制、滑块、输入组整组禁用时不再叠加子项透明度。
- 新增 `--motion-base`（180ms）和 `--motion-slow`（320ms），清除 Tabs、Accordion、Segmented、Toast 里的硬编码时长。
- 新增 `overlay.css`：Menu、Select、Popover、日期面板共享表面、进场和层级；菜单行、指示器、分隔线、分组标题也集中到一份 recipe。`menu.css` 与 `select.css` 只留布局差异。
- 浮层阴影去掉第二圈 1px ring，只保留 border；Tooltip 与 Switch 的硬编码阴影收成 token。
- 新增 `docs/design-rules.md`：半径、高度、字号、颜色、状态、动效、层级与适配清单。
- 验证：42 项测试全部通过，新增圆角断言和“输入框与复选框悬停边界一致”断言。

## 增量 · 业务面板与反馈（0.8.0）

- 新增 `.panel`：头部、主体、底栏三段；底栏用 `--color-subtle` 和顶部分隔线，和内容区分开。
- 设置行从手册里的 `.switch-row` 升级为包内 `.settings-row` / `.settings-copy`，并新增 `.settings-list` 统一行分隔线；手册的“设置卡片”改用 `.panel`，删掉重复的 `.settings-card` / `.settings-head` / `.settings-actions`。
- 新增 `.notice`：`info / success / warning / danger` 四色，背景与描边从同一色调派生，正文保持正文色；图标与尾部按钮各占固定位置。
- 新增 `.empty-state`：居中图标、标题、说明和操作组；图标是 36px 的克制的方形底座。
- 手册新增“面板与设置”“提示条”“空状态”三节；业务类目进入侧栏。
- 验证 42 → 45 项：面板分段与底栏底色、设置行首行无分隔线/次行有分隔线、提示条文字与图标色调、空状态水平居中。

## 增量 · 检索、命令与分页（0.9.0）

- 新增 `components/combobox.css`：单选直接复用 `.input-group`，多选补上 chips 外框、20px chip 和移除按钮；内容面板沿用 `overlay.css`。
- 新增 `components/command.css`：`.command-search` 是 40px 搜索行，列表最高 260px，条目 32px；`CommandEmpty` 只在有文案时占位。
- 新增 `components/pagination.css`：28px 页面与步骤，当前页用 accent-soft；`flex: none` 让 320px 下提示换行而不是压缩页码。
- `overlay.css` 扩展 `combobox-content`、`combobox-item`、`command-item`、指示器、分隔线和分组标题；新组件只写差异。
- 手册新增“组合框”“命令”“分页”，侧栏增加“检索与分页”组。
- 验证 45 → 49 项：筛选与 Esc 回退、单选表单值、chip 增删、命令执行与空态、分页当前页/尺寸；axe 覆盖 Combobox 打开态。

## 收口 · 页面模板（1.0.0）

- 新增 `templates/workbench.tsx`：完整工作台骨架；侧栏、顶栏、指标、分段筛选、搜索、表格、进度和分页组合在同一页。
- 新增 `templates/settings.tsx`：设置页骨架；设置导航、通知行、工作区字段、保存/重置和状态文字。
- 新增 `templates/templates.css`：侧栏 184px、主区独立滚动、顶栏吸附；用 `@container` 在 700px 以下隐藏侧栏。
- 模板复用 `.panel`、`.settings-list`、`.notice`、`.empty-state`、`.table-frame`、分页和 Switch，没有新增控件规则。
- 修正工作台表格在预览宽度下的横向溢出：去掉固定 620px 最小宽度，进度列收到 100px，最后一列不换行。
- 手册新增“页面模板”与两个实时预览；模板在 1.0.0 时随包发布，附 `templates/README.md`（2.0.0 起不再进包）。
- 验证 49 → 52 项：筛选/搜索/分页、保存/重置、窄容器侧栏收起；axe 覆盖模板渲染。

## 皮肤与扁平默认（2.0.0）

- 默认外观改为扁平：框架边线透明、灰度填充分层、日常阴影去掉；原来的带描边外观移成 `styles/skins/soft.css`。
- 皮肤只声明 `:root` 变量，作为第四层但权限最小；`design-system/skins/*` 通配导出，新增皮肤不用改包描述。
- `design-system/flat.css` 改为兼容别名，不声明规则；手册预览参数从 `?appearance=` 改为 `?skin=soft`。
- 扁平成为默认后，`--color-faint` 在 `--color-hover` / 深色 `--color-subtle` 上的对比度不足 4.5:1，axe 在命令面板快捷键上复现；调整为 `#645f57 / #aba79f` 后浅深主题恢复通过。
- 默认外观变化暴露了测试里写死的中性悬停/按住颜色、输入边线、面板底栏底色；这些断言随配色更新，输入组与复选框不再假设共享边线。
- 新增“皮肤只含根变量”的契约测试；构建产物现在有主样式和皮肤两个 CSS 资源，产物测试改为遍历全部样式表。
- 验证 87 项通过；cinnamon 重新 `bun install` 后构建通过，外观不变（它本来就导入扁平样式）。
