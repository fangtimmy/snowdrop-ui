# React + UI SDK：从零重建计划

**当前方向。** React 优先，UI SDK 作为无样式交互底座，从零定义视觉层和 React 接口。上一版是可运行的参考，不是新版本的代码、DOM、类名或 token 兼容合同。之前的 [选型调研](react-direction.md) 和 [旧样式接法](ui-sdk-styling.md) 留作过程记录，不再是迁移方案。

## 1. 保留审美，不保留旧实现

- 以现在喜欢的紧凑、克制、轻边界、可感知的按压手感为视觉起点，也用 HextaUI 对照细节；不要求像素级还原，不复制任何一方的组件源码或样式目录。
- 只交付 React，按 React 19 设计。不做 Vue、Solid 或纯 HTML 入口；将来是否支持 Solid 由真实需求决定。库内部普通 CSS 和原生 HTML 元素仍是最简单的实现工具。
- 主手册展示 token、控件和状态；页面示例用于观察视觉一致性。不做下载包，也不在首页先推模板。手册展示图标用 Lucide，不强制消费项目选图标库。不默认加入焦点 ring，不删除 SDK 的键盘和焦点行为。

## 2. 三层职责

| 层 | 负责 | 不负责 |
| --- | --- | --- |
| UI SDK | 公开部件、真实状态、事件、浮层定位、表单与动态几何 | 定义我们的颜色、控件密度或视觉变体 |
| 本地 React 组件 | 短小的常用接口、默认组合、视觉参数；复杂组件组合 SDK 公开部件 | 重演 SDK 的状态机，或为每个 SDK 部件写一比一包装 |
| 本地 CSS | 颜色、排版、尺寸、圆角、边界、阴影、动效等 token；定义外观、状态与变体 | 额外持有选中/打开状态，或替 SDK 计算锚点和滑块 |

生产样式不导入 `@ui-sdk/core/web.css`。可在临时样例看它如何给部件上样式，但不以「覆盖默认主题」来构建。按 [官方样式约定](https://ui-sdk.dev/docs/react/styling-and-animation) 在全局入口预声明 `@layer ui-sdk;`；必要的 `hidden` 规则也在那里处理。标准部件可直接用文档化的 `data-slot`、状态属性与 CSS 变量。只有需要复用外观时才加本地类名，例如 Button、PopoverTrigger、DialogClose 共用按钮外观；可以直接传类，或按文档通过 `render` 合成一个 DOM 节点。禁止为了套样式嵌套 `<button>` 或把两个有行为的按钮堆在一起。

一期结构只需 React 组件、设计 token、按组件归属的 CSS、手册和测试。不先上 Tailwind、CVA、组件发布工具或可插拔行为基础库。UI SDK beta 按试点锁定，记录已验证版本；先用现成部件，不写自定义 `@ui-sdk/core` primitive。

## 3. 视觉变体是自己的 API

查了试验版本 `0.1.0-beta.13` 的 Button 类型：**没有 `variant` 或 `size` prop**；它负责点击行为，必要时输出 `data-pending` 等真实状态。可选的 [`web.css`](https://ui-sdk.dev/docs/react/installation#add-your-styles) 确实提供了按 `data-variant="solid"`、`"destructive"` 等属性匹配的外观规则，但那不是 SDK 替我们选择、校验或管理的 React API。我们不加载这个样式表，就由自己定义变体的名字、默认值和 CSS 规则。

### Button 首轮提案

```tsx
<Button>取消</Button>
<Button variant="primary">保存</Button>
<Button variant="ghost" size="sm">更多</Button>
<Button variant="danger">删除</Button>
```

- `variant`: `secondary`（默认）、`primary`、`ghost`、`danger`。先用这四档验证真实界面层级，不第一天就做 outline、soft、link 或任意颜色矩阵。Badge 的 `outline` 仍可独立存在，不要求每个组件共享同一套变体名字。
- `size`: 首批 `sm`、默认 `md`（是否需要更大尺寸，等用例）。图标按钮的方形尺寸单独表达，不暗含 ghost；同一视觉密度的文字按钮与图标按钮应对齐。
- 实现是一层很薄的映射：`variant` → `data-variant`，`size` → `data-size`。基础按钮 CSS 负责尺寸和按压；各变体主要提供前景、底色、边界、悬停/按下值，不复制整组规则。真正的禁用/处理中仍来自 SDK / DOM，不做 `variant="loading"`，也不额外复制一个 `data-disabled`。SDK Button 的异步反馈只在调用场景需要时使用；浮层触发优先沿用 SDK Trigger 自己的行为，并复用按钮皮肤。

名称是提案，不是兼容承诺。用手册的成组操作决定要不要调，再定公开接口。枚举小到能直接用 TS 联合类型 + CSS 属性选择器，就不引入变体工具库。

## 4. 顺序与完成条件

| 批次 | 交付 | 判定标准 |
| --- | --- | --- |
| A · 视觉基线 | 新 React 手册入口、浅深主题、精简 token、Button 与 Badge 样式样本 | 先评审字号、密度、圆角、描边和按压反馈；同一操作组的主次关系清楚，不提前迁旧手册所有内容 |
| B · 复杂交互切片 | Tooltip、Popover、Segmented Control；用一段工作台工具栏验证它们和 Button 的组合 | SDK 现成部件够用、选中与表单状态一致、分段滑块顺滑、触发按钮缩放但定位不漂、边缘避让/嵌套关闭/局部主题通过；对齐目标浏览器，不只看截图 |
| C · 表单与浮层 | Input、Checkbox、Radio、Switch，加 Dialog/Tabs 等实际需要的组合；复用设置页这样的场景验证 | 受控值、提交、重置、disabled 与半选等状态通过；检查浅深和减少动态效果；不是按 SDK 目录补齐 |
| D · 日期与交付 | 单独验证 SDK Calendar / Date Picker；决定包装到什么程度，并整理 React 导入与手册文档 | 日期值、最小最大范围、禁选、输入/选择与表单同步在真实用例跑通；不提前加入多选/范围或新交付渠道 |

实施建议在新分支并行建立 React 版。旧版留在 Git 中做视觉和交互参考，不给新实现同时维护 legacy 和 SDK 两套入口。第一批确认视觉再往后做；每批独立验证和提交。若 SDK 某个组件不满足验收，先记录具体阻塞再决定是局部替换还是重新选底座，不默认维持两套后端。
