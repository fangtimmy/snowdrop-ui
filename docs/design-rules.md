# 设计规则

这份规则约束 token、组件样式、皮肤和后续模板。目标是让新组件看起来像同一个系统，而不是每次都重新决定圆角、字号和状态。具体数值以 [样式参考](reference.md) 为准，本文只说明档位和用途。

## 1. 三层结构

| 层 | 位置 | 负责 |
| --- | --- | --- |
| token | `styles/tokens.css` | 颜色、字号、圆角、控件高度、动效、阴影、层级 |
| component | `styles/components/` | 单个 SDK 部件的表面、状态和内部几何 |
| composition | `styles/compositions/` | 多个部件组成的固定结构，例如 toolbar、segmented |

公共 token 只有 `tokens.css` 里的变量。组件内部的 `--_*` 变量是私有实现，不写进 README，也不作为对外 API。

### 皮肤

外观差异写在 `styles/skins/*.css`，是第四层，但权力比另外三层小得多：

| 限制 | 原因 |
| --- | --- |
| 只能声明 `:root` 上的自定义属性 | 皮肤不参与组件几何、层级和状态，互换皮肤不会移动布局 |
| 不新增选择器、不写 `@layer`、不写媒体查询 | 否则皮肤就从“变量预设”变成第二套主题 |
| 默认外观（扁平）的值直接写在 `tokens.css` | 皮肤只覆盖自己关心的变量，其余继承 |

`tests/browser.ts` 会断言每个皮肤文件只包含 `:root` 变量声明；新增皮肤不需要改 `package.json`，`design-system/skins/*` 已经按通配导出。

## 2. 圆角

只使用这五档：

| Token | 值 | 用途 |
| --- | --- | --- |
| `--radius-xs` | 4px | 图标按钮、日历翻页、小色块 |
| `--radius-control` | 6px | 按钮、输入框、菜单行、标签、滑块外框 |
| `--radius-panel` | 8px | 工具栏、表格、折叠容器、分段控制外框 |
| `--radius-overlay` | 12px | Menu、Select、Popover、日期面板、Toast、日历 |
| `--radius-dialog` | 14px | Dialog、AlertDialog |
| `--radius-pill` | 999px | 头像、开关、进度、胶囊标签 |

嵌套圆角遵循 `外层圆角 − 内边距`：

- 分段控制：外 8px、内边距 2px → 滑块 6px
- 浮层菜单：外 10px、内边距 4px → 条目 6px

不要临时写 5px、7px 这类中间值；需要新档位时先证明它解决了一个重复问题。

## 3. 尺寸与节奏

| 用途 | 高度 |
| --- | --- |
| 控件 `xs` / `sm` / `md` / `lg` | 24 / 28 / 32 / 36px |
| 分段控制条目 | 24px |
| 菜单、选择器、命令面板条目 | 28px |
| 表头 | 32px |
| 标签页 | 32px（与标准按钮共用 `--control-md`） |
| 表格行、折叠标题 | 38px（紧凑表格 30px） |

控件高度用 `--control-*`。只出现一次的行高直接写在组件里，不为每个值造 token。

## 4. 字体角色

| 角色 | Token | 用途 |
| --- | --- | --- |
| 页面标题 | `--text-3xl` | 手册首页、模板标题 |
| 区块标题 | `--text-xl` / `--text-2xl` | 页面分区 |
| 卡片/对话框标题 | `--text-lg` | Dialog、面板标题 |
| 正文与字段值 | `--text-md` | 输入值、选择器值、Popover 正文 |
| 控件标签 | `--text-sm` | 按钮、菜单项、标签页、表格 |
| 辅助说明 | `--text-xs` | 提示、错误、徽标 |
| 脚注/快捷键 | `--text-2xs` | 快捷键、分组标题、脚注 |

规则：**动作文字用 `--text-sm`，数据值用 `--text-md`**。这让并排的按钮和输入框有相同高度，但字段值略大、更易读。

## 5. 颜色角色

- `canvas / surface / subtle / sunken` 定义中性表面层级；`hover / pressed` 定义中性操作反馈。
- `line / divider`：结构分隔线及明确要求描边的边界；`frame`：可独立覆盖的中性容器外框，默认使用 `line`。
- `control-line / control-line-hover` 是复选、单选等小控件的边界，也是按钮和输入边线的默认值。普通按钮和字段各有 `fill / line` 和对应的悬停变量；未开启的开关轨道不从边线推导。
- 风格由同一套变量覆盖，不增加外观模式。隐藏装饰边线时用 `transparent` 保持几何；不移除编辑、错误、选中、拖拽分隔线及强制颜色模式所需的反馈。
- `text / muted / faint / icon`：正文、次要说明、脚注、图标。
- `accent` 只指向当前动作或当前选中，不用于大面积装饰。
- `success / warning / danger / info` 只表达反馈。Badge、Notice 和 Toast 的 `info` 使用同一信息色；「进行中」「同步中」这类流程状态使用中性标签。带色调的 Badge 使用不透明底色，避免放在选中行上时对比度漂移。
- 着色按钮共用 `--shadow-button-solid` 的底部内嵌细线；它不是容器描边，也不随日常浅阴影一起关闭。
- 强调色的悬停和按下只使用 `--color-accent-hover`、`--color-accent-active`，不在组件里重新混色。

## 6. 状态

| 状态 | 约定 |
| --- | --- |
| hover | 行类表面用 `--color-hover`；按钮、字段和轨道使用自身的悬停变量；指针悬停仅在支持 hover 的设备上生效 |
| 按住 | `:active` 使用快入慢回；文字按钮和图标按钮整体缩到 `.97`；需要稳定定位的浮层用独立锚点；复选框和单选框微缩，开关滑块向轨道内侧拉长；操作行、标签页和数字页码只变色 |
| highlighted | SDK 菜单、选项和命令行保留 `data-highlighted` 及 `--color-hover`，按住时才变成 `--color-pressed`；Select、Combobox 用独立勾号标记已选值 |
| open / selected | 由 SDK / DOM 的真实状态驱动，如 `data-open`、`data-selected`、`data-checked`、`aria-pressed`。打开、选中和按住要可区分；分段指示块只跟随已选项 |
| disabled | 统一 `--opacity-disabled: .45`；不响应悬停或按住，容器已经淡出时子项不再叠加透明度 |
| pending | 来自 SDK 的 `data-pending` / `aria-busy`；保留原尺寸，显示处理中反馈，不再响应悬停或按住 |
| editing | 正在编辑的输入框将原有 1px 边框换成强调色；组合输入只改变外框，不加 ring |
| invalid | 普通输入由自身、组合输入由外框显示 SDK / DOM 的真实错误状态；错误色优先于编辑态 |

## 7. 动效与层级

| Token | 值 | 用途 |
| --- | --- | --- |
| `--motion-press` | 75ms | 按下反馈，松开回到普通时长 |
| `--motion-fast` | 140ms | 颜色、背景、边框 |
| `--motion-base` | 180ms | 指示条、箭头、分段滑块 |
| `--motion-slow` | 320ms | Toast 堆叠 |
| `--motion-ease` | cubic-bezier(.23,1,.32,1) | 默认 |
| `--motion-spring` | cubic-bezier(.34,1.56,.64,1) | 按压回弹 |

系统减少动效时四个时长全部归零，不做装饰性位移、缩放或淡入淡出；保留拖动跟手与必要的选中/按住颜色。层级只用 `--z-overlay`、`--z-tooltip`、`--z-backdrop`、`--z-dialog`；Toast 由 SDK 自己管理顶层。

浮层默认用阴影区分层级，不显示边线。需要描边时可覆盖 `--color-overlay-line`，不在阴影里叠加 ring。分段控件默认用底色区分轨道和已选块，不显示边线；已选块悬停只轻微变色，避免贴近轨道底色。需要边线时可覆盖 `--color-segmented-line`。锚定浮层的缩放原点使用 SDK 的 `--transform-origin`；Accordion 和 Collapsible 共用箭头与面板高度动效，各自使用 SDK 测出的高度。

## 8. 业务块

- `.panel` 是唯一的三段式容器；不再为“卡片”“设置卡”另起类名。头部放标题和操作，底栏放保存或确认。
- 行式设置统一 `.settings-list` + `.settings-row` + `.settings-copy`，标签在左、控件在右；单行直接用 `.settings-row`。
- Combobox 和 Command 的浮层、选项行、分组标题与分隔线复用 `overlay.css`；不再复制一套表面和行高。
- 原生和 SDK 表单控件共享表面和反馈；分段日期和时间只给正在编辑的外框着色。文字、图标、字段内动作和分页箭头共享按住动效，组件自己决定几何和颜色。
- 可拖拽分栏用 SDK 的分隔线语义、命中区和尺寸约束。普通调宽不插值，只在折叠/展开时裁切侧栏，内容保持稳定宽度。尺寸偏好和窄屏抽屉由应用负责。
- 分页的当前页用 `--color-accent-soft`，实心 accent 留给主操作。
- 标签页悬停与按住使用独立的圆角矩形，与底部或侧边指示线留出间距。
- 页面内说明用 `.notice`，即时反馈用 Toast；不要用静态提示条模拟会自动消失的 Toast。
- 空状态必须同时给出原因和下一步操作，图标只做辅助。

## 9. 新组件的适配清单

1. 先读 SDK 的 `.d.ts` 和组件文档，确认 `data-slot`、状态属性和公开变量。
2. 判断它属于哪种形状：control、overlay，还是 row。属于已有形状时复用 `overlay.css` 或按钮皮肤，不复制表面规则。
3. 只有 SDK 真实状态，不自己维护打开/选中状态。
4. 值先写在组件里；同一决定出现两次以上，再升 token。
5. 手册加示例，至少一条真实交互测试；浮层和对话框加入 axe 打开态检查。
6. 检查浅色/深色、320px、减少动效和 forced-colors。
7. 触屏：可点元素长按不弹系统菜单，`:hover` 放在 `hover: hover` 内，浮层和对话框让开安全区，长标签页可横向滚动。

## 10. 页面模板

- 模板只提供页面外壳和布局（`.tpl-*`），不复制按钮、面板、表格或提示条的视觉。
- 外壳填满父容器，主区自己滚动，侧栏和顶栏保持不动；模板用容器查询响应自身宽度，不绑定视口。
- 窄屏隐藏侧栏是骨架的默认选择；接入时补上抽屉或移动导航。
- 模板里的数据、路由和提交逻辑都是占位，复制后先替换这些，再改样式。

## 11. 不做什么

- 不为每个 SDK 组件写 React 包装层或平行 props。
- 不做 variant 矩阵、主题生成器、Storybook、Tailwind/CVA。
- 不为只出现一次的尺寸、阴影、圆角造 token。
- 不为补齐 SDK 目录而适配组件；先有模板需求。
- 不重写浮层定位、焦点陷阱、键盘导航和表单几何。
