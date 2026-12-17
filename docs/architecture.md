# 视觉原语与家族

HeroUI 的设计能力、更少的组件与概念。SDK 提供行为和状态，本包只发布外观；外观按**看得到的对象**组织，不按 SDK 模块的目录组织。一个视觉决定只有一个 owner：先找已有的原语，再写新规则。

## 四层

| 层 | 位置 | 职责 |
| --- | --- | --- |
| tokens | `styles/tokens.css`、`styles/skins/` | 颜色、尺度、密度、圆角、动效、阴影与层级变量 |
| primitives | `styles/primitives/` | 可复用的视觉配方：表面、字段外壳、行、选择条、菜单栏、选择标记、树行、竖轨 |
| components | `styles/components/` | SDK `data-slot` 到原语的适配器，加上真正属于该部件的几何与状态 |
| compositions | `styles/compositions/`、`templates/blocks/` | 业务布局与可复制块，不重画原语 |

层顺序写在 `styles/index.css` 的 `@layer ui-sdk, tokens, base, primitives, components, compositions`。手册构建直接读取这条声明，在所有样式加载前注册层序，再追加手册自己的 `app` 层。原语目标选择器写成 `:where(...)` 列表、特指度为 0，组件只需要写自己的差异；覆盖原语不是适配器的职责。

## 原语与归属

| 原语 | 文件 | 覆盖 | 边界（不归它的） |
| --- | --- | --- | --- |
| surface | `primitives/surface.css` | 弹出层与流内面板的背景、边界、圆角、阴影和进出场动效 | 定位、行高与列表滚动 |
| collection | `primitives/collection.css` | 菜单与选择面板的宽度、留白、滚动和空态，行高、图标、指示器、分隔线、组标题与高亮 | 浮层表面、字段触发器与树的缩进 |
| field | `primitives/field.css` | 2px 内边框、灰填充、hover/编辑/错误/只读/禁用状态、字段标签/说明/错误、Field 的 set/legend/group | 加在字段里的结构：数字步进按钮、密码开关、token 芯片、OTP 格子尺寸 |
| choice-mark | `primitives/choice-mark.css` | 16 单位复选框/单选框的盒子、勾、点、强制颜色状态 | 开关（轨道与拇指）、`.choice` 行布局 |
| selection-strip | `primitives/selection-strip.css` | SegmentedControl 与 Tabs 共享文字与交互状态，盒装形态还共用轨道、单元格、选中胶囊和滑动指示器 | Tabs 的下划线（`primary` 之外的形态）、NavigationMenu 与 Menubar 的菜单语义 |
| menu-bar | `primitives/menu-bar.css` | 菜单栏触发器的墨色、hover/pressed/open、焦点线与强制颜色 | 两条栏各自的排布、高度与表面 |
| tree-row | `primitives/tree-row.css` | 树的缩进、行高、选中/当前/焦点、展开符、分组 | FileTree 的文件列、面板头与“只读”标记 |
| rail | `primitives/rail.css` | 竖向轨道的线宽、列间距、copy 间距与项底距 | 圆点与编号是不同的标记；横向 stepper 是 stepper 自己的布局 |

同一视觉原语服务不同语义时，**语义仍由各自的 SDK 部件保留**：Tabs 关联面板（tablist/tab/tabpanel），SegmentedControl 选择一个表单值（radio 语义）；Select / Combobox / Autocomplete 是字段的弹出选择，Menu / Menubar / NavigationMenu 是动作与导航菜单；Timeline 是发生过的事件（8 单位圆点），Stepper 是流程的步骤（18 单位编号），只共享竖轨节奏。

## 文档与手册怎么读

- [家族索引](components.md) 列出手册的 11 组页面。章节的 `group` 和 `order` 同时决定侧栏、卡片墙与相邻页导航。
- 旧 URL 全部保留（`/components/<id>`），只是分组与顺序按家族重排；每页仍只讲自己这一部件的示例和 API。
- 新的视觉决定先问：它属于上表哪个 owner？如果是新的原语，先写进 `primitives/` 并在 `docs/design-rules.md` 登记；如果只是把已有外观复制给另一个 SDK 部件，把它加进原语的选择器列表。
- 一个部件“本质上和另一个一样”时，共享的是原语与外观，不合并 SDK 行为。需要区别说明时写清语义差异，而不是复制一套 CSS。
