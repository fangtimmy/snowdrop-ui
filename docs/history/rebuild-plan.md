# React + UI SDK：从零重建计划

> 历史记录：记录当时的取舍和每一步的验证数量，**不代表当前接口**。当前文档见 [README](../../README.md)、[样式参考](../reference.md) 和 [设计规则](../design-rules.md)。

**当前方向。** 只面向 React，直接消费 UI SDK 的公开部件，从零定义视觉层，默认不再封装一套 React 组件 API。上一版是可运行的参考，不是新版本的代码、DOM、类名或 token 兼容合同。当时的选型调研和旧样式接法只留在 Git 历史里，不再是迁移方案。

## 1. 保留审美，不保留旧实现

- 以现在喜欢的紧凑、克制、轻边界、可感知的按压手感为视觉起点，也用 HextaUI 对照细节；不要求像素级还原，不复制任何一方的组件源码或样式目录。
- 只交付 React，按 React 19 设计。不做 Vue、Solid 或纯 HTML 入口；将来是否支持 Solid 由真实需求决定。库内部普通 CSS 和原生 HTML 元素仍是最简单的实现工具。
- 主手册展示 token、控件和状态；页面示例用于观察视觉一致性。不做下载包，也不在首页先推模板。手册展示图标用 Lucide，不强制消费项目选图标库。不默认加入焦点 ring，不删除 SDK 的键盘和焦点行为。

## 2. 直接使用 SDK，不加通用包装层

| 层 | 负责 | 不负责 |
| --- | --- | --- |
| UI SDK | 公开部件、真实状态、事件、浮层定位、表单与动态几何 | 定义我们的颜色、控件密度或视觉变体 |
| React 页面与可复用组合 | 直接导入 SDK 部件；多个地方确实重复同一结构或用法时，才提取那个组合 | 重命名 SDK 导出、透传全部 props，或只为 `data-variant` 加一层组件 |
| 本地 CSS | 颜色、排版、尺寸、圆角、边界、阴影、动效等 token；定义外观、状态与变体 | 额外持有选中/打开状态，或替 SDK 计算锚点和滑块 |

生产样式不导入 `@ui-sdk/core/web.css`。可在临时样例看它如何给部件上样式，但不以「覆盖默认主题」来构建。按 [官方样式约定](https://ui-sdk.dev/docs/react/styling-and-animation) 在全局入口预声明 `@layer ui-sdk;`；必要的 `hidden` 规则也在那里处理。标准部件可直接用文档化的 `data-slot`、状态属性与 CSS 变量。只有需要复用外观时才加本地类名，例如 Button、PopoverTrigger、DialogClose 共用按钮外观；可以直接传类，或按文档通过 `render` 合成一个 DOM 节点。禁止为了套样式嵌套 `<button>` 或把两个有行为的按钮堆在一起。

一期结构只需设计 token、按组件归属的 CSS、直接使用 SDK 的 React 手册和测试。不先上 Tailwind、CVA、组件发布工具或可插拔行为基础库。UI SDK beta 按试点锁定，记录已验证版本；先用现成部件，不写自定义 `@ui-sdk/core` primitive。

## 3. 视觉变体是 CSS 约定，不需要 React 包装

查了试验版本 `0.1.0-beta.13` 的 Button 类型：**没有 `variant` 或 `size` prop**；它负责点击行为，必要时输出 `data-pending` 等真实状态。可选的 [`web.css`](https://ui-sdk.dev/docs/react/installation#add-your-styles) 确实提供了按 `data-variant="solid"`、`"destructive"` 等属性匹配的外观规则，但那不是 SDK 替我们选择、校验或管理的 React API。我们不加载这个样式表，就由自己定义变体的名字、默认值和 CSS 规则。

### Button 首轮提案

```tsx
import { Button } from '@ui-sdk/react/button';

<Button>取消</Button>
<Button data-variant="primary">保存</Button>
<Button data-variant="ghost" data-size="sm">更多</Button>
<Button data-variant="danger">删除</Button>
```

- `data-variant`: `secondary`（默认）、`primary`、`ghost`、`danger`。先用这四档验证真实界面层级，不第一天就做 outline、soft、link 或任意颜色矩阵。Badge 的 `outline` 仍可独立存在，不要求每个组件共享同一套变体名字。
- `data-size`: 首批 `sm`、默认 `md`（是否需要更大尺寸，等用例）。图标按钮的方形尺寸单独表达，不暗含 ghost；同一视觉密度的文字按钮与图标按钮应对齐。
- 基础样式直接匹配 `[data-slot='button']`；通过 `[data-variant='primary']` 等修改前景、底色、边界与悬停/按下值，不复制整组规则。真正的禁用/处理中仍来自 SDK / DOM，不做 `data-variant="loading"`，也不额外复制一个 `data-disabled`。SDK Button 的异步反馈只在调用场景需要时使用；浮层触发优先沿用 SDK Trigger 自己的行为，并复用按钮皮肤。

名称是提案，不是兼容承诺。用手册的成组操作决定要不要调，再定公开接口。第一批不为类型提示造出一套平行 React props。只有当一个实际组合反复需要同一结构、默认行为或接线（例如带预设布局的确认对话框），并且提取后确实比直接用 SDK 更清楚时，才做这个组合。

## 4. 顺序与完成条件

| 批次 | 交付 | 判定标准 |
| --- | --- | --- |
| A · 视觉基线 | 新 React 手册入口、浅深主题、精简 token、Button 与 Badge 样式样本 | 先评审字号、密度、圆角、描边和按压反馈；同一操作组的主次关系清楚，不提前迁旧手册所有内容 |
| B · 复杂交互切片 | Tooltip、Popover、Segmented Control；用一段工作台工具栏验证它们和 Button 的组合 | SDK 现成部件够用、选中与表单状态一致、分段滑块顺滑、触发按钮缩放但定位不漂、边缘避让/嵌套关闭/局部主题通过；对齐目标浏览器，不只看截图 |
| C · 表单与浮层 | Input、Checkbox、Radio、Switch，加 Dialog/Tabs 等实际需要的组合；复用设置页这样的场景验证 | 受控值、提交、重置、disabled 与半选等状态通过；检查浅深和减少动态效果；不是按 SDK 目录补齐 |
| D · 日期与交付 | 单独验证 SDK Calendar / Date Picker；先直接使用，并整理 React 导入与手册文档 | 日期值、最小最大范围、禁选、输入/选择与表单同步在真实用例跑通；不提前加入多选/范围或新交付渠道 |

实施建议在新分支并行建立 React 版。旧版留在 Git 中做视觉和交互参考，不给新实现同时维护 legacy 和 SDK 两套入口。第一批确认视觉再往后做；每批独立验证和提交。若 SDK 某个组件不满足验收，先记录具体阻塞再决定是局部替换还是重新选底座，不默认维持两套后端。

## 5. 实际交付（0.3.0）

四个批次都已在 `react` 分支完成，每批独立提交。手册是新的 React 应用，旧实现只留在 Git 历史中。

| 批次 | 实际内容 | 结果 |
| --- | --- | --- |
| A · 视觉基线 | React 19 + Vite 手册、token、浅深主题、Button、Badge | 9 项浏览器测试通过 |
| B · 交互切片 | Tooltip、Popover、Segmented Control、Toolbar；侧栏主题切换改用分段控制 | 16 项测试；按下触发按钮时面板与 `--anchor-width` 保持不动 |
| C · 表单与浮层 | 原生 Input / Checkbox / Radio / Switch、设置表单、Dialog、Tabs | 24 项测试；axe 浅深主题无 serious/critical |
| D · 日期与交付 | Calendar、Date Picker、README、CHANGELOG、打包验证 | 27 项测试；日期值、范围、表单 ISO 值通过 |

实现中确定下来的细节：

- **浮层锚点**：SDK 会持续跟踪触发元素的矩形，按压缩放会让面板移动。Popover 触发按钮放在 `.popover-anchor` 里，`PopoverContent` 用 `anchor="#id"` 指向它；这是 SDK 文档化的 `anchor` 用法，不是自绘定位。
- **简单表单不走 SDK 部件**：文本、复选、单选和开关直接使用原生元素和短类名，标签可点击、表单语义清楚。SDK 的 Field 只用于 Date Picker，因为它需要把输入框、描述和错误接到同一套字段上下文。
- **Dialog 关闭按钮复用按钮皮肤**：`data-slot='dialog-close'` 已在按钮选择器列表中，不再单独写一套。
- **主题切换本身也是一个分段控制**：验证同一条外观能同时服务页面内容和手册外壳。
- **待确认**：UI SDK 仍是 beta，升级需要重跑行为和视觉测试；跨浏览器、屏幕阅读器、嵌套浮层与 320px 下的工具栏换行还没有完整审计。


## 6. 增量适配（0.4–0.5）

四个批次之后，继续按实际工作台需要直接接 SDK 部件，没有新增包装层：

| 组件 | 交付 | 验证 |
| --- | --- | --- |
| Menu | 28px 条目、快捷键、复选/单选、分组、分隔线、危险项 | 键盘高亮、复选/单选保持打开、危险色 |
| Select | 按钮皮肤触发器、箭头旋转、面板跟随触发器宽度 | 键盘选择、禁用项、隐藏表单值 |
| Accordion | 38px 标题、单项展开、箭头旋转 | `aria-expanded`、面板挂载与卸载 |
| Slider | 4px 轨道、16px 滑块、单值与区间 | 方向键、按压缩放、格式化值 |
| Avatar | 22/28/36px、加载回退、叠放组 | 尺寸、图片状态、首字母回退 |
| Progress | 6px 轨道、完成色 | `aria-valuenow`、宽度比例、完成色 |

新增 CSS 都在 `styles/components/`；没有新增 React 组件。菜单和选择器直接使用 SDK 的部件，视觉只靠 `data-slot`、`data-*` 状态与 CSS 变量。后续仍按“真实重复结构才提取”处理，例如确认对话框；不按 SDK 目录继续补齐。

## 7. 收口与审计（0.5.1）

- 工具栏按 `.toolbar-group` 分组：组内控件不拆行，换行只发生在组之间；窄于 380px 隐藏分隔线，修复 320px 下分隔线悬空。
- `data-block` + `.toolbar-spacer` 支持撑满宽度并把主操作推到右侧。
- `.field-row`、`.input-addon` 补上手册示例，公开类不再有“声明了但未验证”的缺口。
- axe 覆盖菜单、选择器、Popover、对话框和日期面板的打开状态；35 → 37 项测试，浅深主题无 serious/critical。
- 下一步候选：Table（工作台最大结构缺口）、Toast / AlertDialog 反馈闭环、跨浏览器冒烟。

## 8. 表格（0.6.0）

- 新增 `styles/components/table.css`：`.table-frame` 负责边界、圆角和横向滚动，`.table` 保持原生 `table` / `th` / `td` 语义。
- 表头 32px、行高 38px，`data-density="compact"` 为 30px；`data-sticky` 在滚动容器内吸附表头。
- 选中态直接匹配行内真实复选框（`:has()`），没有复选框时用 `data-selected="true"`；hover 与选中态有独立背景。
- `.table-check`、`.table-num`、`.table-actions` 收敛选择列、数字列和操作列；数字列右对齐并使用等宽数字。
- 带色调 Badge 改为不透明底色：选中行的 `info` 徽标原来只有 4.26:1，改变后为 4.87:1，浅深主题 axe 均无 serious/critical。
- 手册新增“表格”章节，复用菜单、选择器、头像、Badge 和分段控制；验证 37 → 40 项。

## 9. 通知与确认（0.6.0）

- Toast 接 SDK 的 `ToastRegion` / `Toast` / `ToastTitle` / `ToastDescription` / `ToastAction` / `ToastClose`；区域固定在右下，toast 是 360px 上限的浮层面板，类型用 `data-type` 驱动左侧圆点。
- 堆叠、计时暂停、Escape 和划动关闭交给 SDK；本地只定义布局、层级、进出场与减少动效。
- AlertDialog 与 Dialog 共用遮罩、面板和标题样式；新增 `alert-dialog-*` 选择器与按钮皮肤条目，不复制一套对话框视觉。
- 新增两个目录项后发现侧栏底部溢出：导航改为内部滚动，主题切换在所有常用高度下都可见。
- 验证 40 → 42 项，axe 增加 Toast 与 AlertDialog 打开态；浅深主题仍无 serious/critical。

## 10. 统一细节（0.7.0）

- 圆角只用 `4 / 6 / 8 / 10 / 12 + pill`，嵌套按“外层 − 内边距”推导；控件、面板、浮层、对话框的层次变得可解释。
- 新增 hover 边界、accent hover/active、disabled、motion base/slow、thumb/tooltip 阴影与 `--z-*` token；组件里的临时值相应减少。
- 新建 `components/overlay.css`：Menu、Select、Popover、日期面板共享表面、进场和层级；菜单行、指示器、分隔线、分组标题共用一份 recipe，为 Combobox / Command 留好入口。
- 浮层去掉 border 之外的第二圈 ring；disabled 统一并修复嵌套透明度叠加。
- 新增 `docs/design-rules.md`，后续组件按“control / overlay / row”三种形状复用，不按 SDK 目录复制样式。
- 验证：42 项测试保持通过，测试新增圆角与悬停一致性断言。


## 11. 业务面板与反馈（0.8.0）

- 新增 `styles/compositions/panel.css`：`.panel` 提供 head / body / footer 三段，`.settings-list` 负责行分隔线，`.settings-row` 负责左右对齐；设置行不再只存在于手册。
- 新增 `styles/compositions/notice.css`：一个 `.notice` 加 `data-tone` 覆盖四种反馈，背景和描边由同一色调派生，避免每个色调复制一套规则。
- 新增 `styles/compositions/empty-state.css`：图标、标题、说明、操作四层，默认居中；空状态不只留白。
- 手册的 `.settings-card` 等重复样式删除，设置表单直接使用 `.panel`；`switch-row` 更名为 `settings-row`。
- 验证 42 → 45 项，新增面板分段、设置行分隔线、提示条色调和空状态居中；320px 无横向溢出仍通过。

## 12. 检索、命令与分页（0.9.0）

- Combobox 单选复用 `.input-group`，多选使用 SDK 的 chips；内容面板和选项行直接继承 `overlay.css`，只补宽度、chips 和空态。
- Command 增加 `.command-search` 辅助类；列表 260px 后内部滚动，条目 32px，分组标题和快捷键复用共享 recipe，空态用 `:empty` 隐藏。
- Pagination 使用 28px 方形链接，当前页 accent-soft；设置 `flex: none`，窄屏时整体换行而不是压缩页码。
- 三个组件都只写结构差异，没有复制浮层表面、分隔线或行高。
- 验证 45 → 49 项，axe 增加 Combobox 打开态；320px 无横向溢出。

## 13. 页面模板（1.0.0）

- `templates/workbench.tsx` 与 `templates/settings.tsx` 组合现有组件，不新增控件视觉；页面外壳只写在 `templates.css`。
- `.tpl` 填满父容器，主区独立滚动、顶栏吸附；用容器查询响应自身宽度，700px 以下隐藏侧栏。
- 工作台把筛选、搜索和空状态连成一条路径，设置页把 Switch、面板和保存状态连成一条路径。
- 表格在预览宽度下不再固定 620px；进度列 100px，最后一列不换行，窄屏由 `.table-frame` 横向滚动。
- 模板在 1.0.0 时随包发布并附接入说明；2.0.0 起模板不再进包，仍可在仓库内复制使用。
- 验证 49 → 52 项，axe 覆盖模板。
