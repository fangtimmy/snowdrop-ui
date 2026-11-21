# 变更记录

## 未发布

- 移除组件的焦点外观（含淡光晕）与 `--color-focus`，不改变原生键盘操作。
- Pill 和 Tag 统一使用 `.badge`。标签提供 `secondary`、`outline`、`ghost`、`solid` 四种外观，胶囊可选 `data-shape="pill"`。
- Radio 加入与 Checkbox 一致的悬停与按压反馈。
- 手册展示图标统一为 Lucide SVG；不限定应用或模板的图标库。
- 新增原生 Tooltip 与 Segmented Control；Popover 增加独立手册示例。三者不需要初始化 JS。
- 新增 Calendar：可选 `design-system/calendar` 将月历接到原生日期输入；无 JS 时保留原生控件。支持以 `onSelect` 接入框架的受控表单。
- Badge 描边回到浅边界；Checkbox、Radio 和 Switch 区分未选中与已选中的悬停反馈。
- Segmented Control 加入按压缩放和可选滑动底板；Popover 使用 `.popover-anchor` 将定位与按钮按压缩放分开。
- 新增 `.input-group`：一个原生输入框与非交互前缀、后缀或图标共享边界。三栏搜索和手册不再各自维护一份搜索框外壳。

## 0.2.0

面向现代浏览器的静态样式包：零运行时依赖。保留现有紧凑工作台的尺寸、排版和按钮按压手感；浅深主题的中性表面不再偏暖。默认深色危险确认使用可读的前景，错误字段的键盘焦点独立于错误边界。

### 从 0.1 迁移

- **作用域**：把 `class="design-system"` 换成 `data-ui`，可放在 `<html>` 或局部容器。`.button`、`.input`、`.card` 等类名和两个 CSS 入口不变。
- **按钮**：普通 `.button` 仍是 secondary；纯图标按钮需要低强调时显式写 `data-variant="ghost"`。`danger-ghost` 不再提供，危险确认使用 `danger`。相关操作可用 `.button-group` 布局，而不是逐个重写间距。
- **浮层**：`<dialog class="drawer">` 改用 `.dialog` 加 `data-placement="start"` 或 `"end"`。标题、内容、操作区用原有 Dialog 类名。`.dropdown` 改为原生 `[popover]` 配 `.popover`，内部可放普通按钮或链接，排列由页面决定。
- **表格与主题**：紧凑表格在 `.table` 上设 `data-density="compact"`；选中记录由页面的语义状态和样式呈现。更换强调色直接覆盖 token，不再使用 `data-accent` 颜色预设。
- **示例代码**：布局尺寸、任务与分类、头像、搜索装饰、加载与空状态等保留在对应手册或模板源码，不再属于样式包。需要时复制这些规则到项目。Tabs 行为入口不变，仍独立按需启用。

手册现在提供可复制的消息气泡与会话输入区，并可以从三栏、设置或独立对话模板开始。模板和 Blocks 是源码交付，不随样式包安装。
