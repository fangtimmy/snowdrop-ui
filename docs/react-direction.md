# 决策提案：保留自己的视觉，以 React 为唯一交付目标

**历史调研。** 已决定从零重建，执行顺序与 API 提案以 [React + UI SDK 重建计划](react-rebuild.md) 为准。

**当时状态：建议优先验证 UI SDK；待实现验收后再定依赖。** 本次只调研、验证和记录，不切换主仓库实现，不增加正式依赖。旧版 [架构](design-architecture.md) 和 [接入说明](framework-integration.md) 描述当前代码；React-only 是下一阶段产品目标，不应和现状混写。

## 目标与非目标

这不是「找一个能快速出界面的库」。已有配色、字号、尺寸、描边和按压手感就是项目的价值；要买的是可靠的行为和更简洁的 React 接入，不是新的视觉规范。选择基础设施的优先级是：**保留视觉与手感 > 调用方的代码简洁 > 复杂交互的长期维护成本 > 组件覆盖率**。

只支持 React（建议第一版以 React 19 为基线）；不用维护 CSS-only / 原生 HTML 和 Vue 的并行入口。不以能否支持 Solid 为当前验收条件。继续写普通 CSS 和原生元素是实现选择，不是对非 React 用户的交付承诺。不统一采用 Tailwind，也不把 HextaUI 的整套 catalog、下载包或新首页视作迁移产物。保留无额外焦点装饰的视觉决定，不把它误解成不需要键盘、关闭或状态语义。

## 这些并非同一层的四个选项

| 选项 | 它实际提供了什么 | 对这里而言 |
| --- | --- | --- |
| **shadcn/ui** | 默认实现，加上能把组件、样式、依赖等源码装进项目的 CLI/registry。可选底层不只一套。 | 如果接受默认样式，启动最快。要换掉字号、密度、状态、组合方式和动效，维护的是自己的 fork；好处是源码归自己，并不是以后可以无痛覆盖升级。可借分发方式，不用作为实现底座。 |
| **HextaUI** | shadcn registry，常规 Popover / Button 用 Base UI；另有 beta 的 UI SDK 分支。视觉和细节值得参考。 | 不假设「好看」等于「与当前设计相同」。若改成 HextaUI 的默认视觉，就应直接选它而非维持两套。如果确认保留当前视觉，就只读源码、按组件借合适细节，不整库导入。 |
| **Base UI（`@base-ui/react`）** | React 无样式组件；提供可组合部件、受控状态、定位、Portal、键盘、状态属性与 CSS 变量。官方已有 1.x。 | 可以接上自己的样式，不是覆盖另一套默认外观。代价是要做一层少量 React 组合、明确 Portal 宿主、对照上游升级和浏览器验证。不需要让简单组件也依赖它。 |
| **UI SDK（`@ui-sdk/core` / `@ui-sdk/react`）** | 现成无样式 React 组件，与可复用的行为积木、部件定义和框架适配层。包含 Tooltip、Popover、带指示器的 Segmented Control、Calendar 和 Date Picker。 | 就现成组件与 Base UI 是同类；这里多出的日期和分段能力能直接省代码。beta 的升级风险和兼容性通过锁版本、封装和测试管理；不为未来 Solid 提前设计。 |
| **全部自写** | 控制最大，没有第三方行为约定。 | 适合静态、简单表单或品牌动效。把复杂浮层、容器滚动、嵌套 Escape、菜单键盘、焦点恢复也一起重写，才是主要长期成本。先前原生 Popover 依赖较新的锚点能力，已出现过按压使定位漂移的实际案例。 |

### HextaUI 到底能省多少？先看源码而不是截图

查了公开 registry 的 `button`、`popover`、`calendar`、`ui-sdk-segmented-control` 和 `ui-sdk-date-picker`。HextaUI 的安装文档要求 React 19、Tailwind 4 和 `components.json`。其当时的 Button 源码有 396 行：加载/结果反馈、CVA 变体、Tailwind utilities、默认高度 `h-9`、焦点 ring；对 `aria-haspopup` 不使用普通按压缩放。与我们 30px 默认高度、无 ring、浮层触发按钮仍缩放的选择都不同。Popover 引入 Base UI 与 HextaUI 的主题，并处理浮层内容尺寸过渡；我们可以复用想法，不需要同时引进它的类名、尺寸和 token。Calendar 还有 `react-day-picker`；HextaUI 的另一条日期方案和 Segmented Control 则使用 `@ui-sdk/*@0.1.0-beta.2`，不是同一个基础库。

HextaUI 仓库公开组件为 MIT；Pro Blocks 的授权另列，明确限制作为组件库、设计系统或模板再分发。参考公开源码与直接复制是两件事：若确实复制 MIT 源码，应记录具体版本/文件并保留许可；不把 Pro 素材纳入库。手册图标继续用 Lucide，不把 Tabler 或其他图标体系设成包的必需依赖。

## 建议：自己的 React 组件和样式，UI SDK 优先试点，Base UI 作对照

上轮倾向 Base UI，是因为验证了它的 Popover，却只把 UI SDK 当成行为底层。现在已确认 [UI SDK 的 React 组件目录](https://ui-sdk.dev/docs/react/components) 不只是示例：Popover、Tooltip、Dialog、Tabs、Segmented Control、Calendar 和 Date Picker 都有可直接导入的部件。**从业务接入看，两者是同类的无样式组件库；从扩展看，UI SDK 另外开放构造这些组件的机制。** 这不是「必须选择现成组件或自己拼状态机」的二选一。

- Base UI 的 `render`、状态属性、CSS 变量和部件足以定制现成组件；UI SDK 也能这样做，并且可复用定义 primitive 时用的状态、part/slot、行为和框架适配层。对现有组件不必下沉到 `@ui-sdk/core` 自定义；只有遇到现成组件表达不了的组合，才用这层。否则把更强的扩展能力提前塞进每个 Button，只会增加复杂度。
- 保留现有 token、按压/悬停/滑动样式和自己的 React props。Button、Badge、Card、普通 Input 等保持轻量；复杂组件先只直接用 `@ui-sdk/react` 的公开部件，安装它所需的 core，不把上游状态机、`controller` 或内部 `data-slot` 变成我们业务 API 的一部分。UI SDK 提供功能性 CSS/变量，仍由我们定义外观；不引入 Tailwind。
- **Popover / Tooltip + Segmented Control 是首批。** Popover 是两库都能做的对照；分段指示器和原生表单联动是 UI SDK 在现有需求里能直接减少代码的地方。Calendar / Date Picker 是下一轮：先测日期值、边界、表单和我们实际需要的单日选择，不仅按功能表决定。UI SDK 整体仍是 beta；安装的 beta.13 类型声明中 Popover 标 `@stable`，Segmented 标 `@experimental`。精确锁版本、隔离在本地组件，不预留两个长期并行后端。
- Base UI 保留为备选：若 UI SDK 在目标浏览器、嵌套浮层、SSR、版本升级，或样式所需的 DOM 边界上过不了验收，就转 Base UI，分段/日期单独选型。Solid 适配器是额外收益，不是当前选择的理由。
- 分发晚于 API。既可以内部 import，也可未来通过自己的 shadcn registry 分发源码，不必采用它的默认视觉。不做下载包，不提前改首页。

### 什么时候反过来选别的？

- 愿意把 HextaUI 的观感、组件 API、Tailwind 工作流整体定为产品标准，或目标变成尽快交付一个 React 应用，而不是延续本库风格：直接用 HextaUI 的开放组件比维护两个主题更合理。
- UI SDK 的 Calendar / Date Picker 是否一起采用，取决于实际日期需求和试点结果；不因为浮层通过就顺带扩大范围。
- 真实用例只要求简单控件和两三个固定交互，且现有原生实现经过目标浏览器验证：继续自写这些具体组件完全合理。不要为「依赖数为零」承担已经不用承担的复杂行为测试。

## 实测：Base UI 能否保留当前 Popover 手感？

临时 Bun/Vite 项目安装实际打包产物和 React 19.3.1、Base UI 1.9.0。不装 Tailwind/shadcn；按钮直接使用现有 `.button`，只把原来用于浮层的表面 CSS 配到 Base UI `Popup`。`Positioner` 用独立不缩放的 anchor ref；Portal 宿主指向局部主题容器。用 Chrome 打开生产构建并测试：

- 浅深主题中，原生参考与 Base UI 版本的按钮和浮层匹配选定的计算样式（尺寸、字号、圆角、边框色、背景、文字、阴影）；这不是所有组件的像素级比较。
- 按住触发按钮缩小，浮层矩形不动；popover 的受控状态、Esc/点击外部关闭、Esc 后焦点返回通过。主题取自局部容器，不需要把作用域扩大到全站。
- 客户端 Vite 构建有上游 `use client` 指令警告，但产物运行通过；不能据此宣称 Next/RSC、Safari、Firefox 或任意浮层嵌套已验证。尚未测两个候选库的依赖净增体积。

这个实验说明可以引入 JS 行为而不牺牲已经选定的外观。还不足以批准整库替换。

## 对照实测：UI SDK beta.13

用同一临时 React 19 项目、同一份现有打包样式，将 Base UI 样例替换为 `@ui-sdk/react@0.1.0-beta.13` / `@ui-sdk/core@0.1.0-beta.13` 的公开 Popover 与 Segmented Control。没有导入 HextaUI、Tailwind，也没写自己的 primitive。

- **Popover**：现有 Button 类和同一份浮层表面 CSS 可继续用；`anchor` / `container` 分别传入不缩放的锚点和局部主题宿主。生产构建里，Chrome 浅深配色、主要计算样式、按钮缩小而浮层不动、外点和 Escape 关闭、焦点返回均通过。靠视口边缘时，两者可选的碰撞策略并不相同（本例 UI SDK 默认保留 8px 边距），不把不同策略误当成样式回归。
- **Segmented Control**：直接读指示器提供的位置与尺寸 CSS 变量，由 CSS 设置滑动和按压缩放。不再用仓库的 JS 去测量和移动底板。不同宽度的选项间确实插值滑动、点击及方向键更新受控值，`FormData` 读取同一个值。这里验证的是两种组件的小样，不代表 Calendar、Tooltip、所有浏览器或 RSC 已通过。

在同一视觉与行为条件下，Popover 两者均可；Segmented 比现有 `mountSegmented` 省去了一段具体维护工作。这比单纯按功能数量或架构新旧做决定更有说服力。

## 下一步的决定门槛

怎么落现有 CSS，见 [UI SDK 样式接法](ui-sdk-styling.md)。

只迁一个纵切片：现有手册中一段包含 **Button + Tooltip/Popover + Segmented Control** 的交互，做成能从 React 页面正常导入的组件。用现有实现作为对照，要求：浅深、窄屏滚动和边缘翻转、按钮按压缩放而浮层不位移、不引入 ring、React 受控状态、Escape/外点/焦点返回、嵌套浮层和局部 Portal 都通过。另以 Settings 的原生表单确认提交、重置和 disabled 不走两套状态。若要支持 SSR，就在真正的宿主构建中用 hydration 测试，而不是只验证 SSR 进程里能 `import`。同时记录本地封装量、依赖增量和一组代表性浏览器结果。通过后按组件逐个替换旧 `mount*`；不要提前为了新框架推倒手册或移除旧版，避免迁移过程中没有可对照的基线。

## 资料

- [shadcn 的定位](https://ui.shadcn.com/docs) · [Registry](https://ui.shadcn.com/docs/registry) · [shadcn Calendar / DayPicker](https://ui.shadcn.com/docs/components/base/calendar)
- [HextaUI 安装](https://hextaui.com/docs/installation) · [Button](https://hextaui.com/r/button.json) · [Popover](https://hextaui.com/r/popover.json) · [Calendar](https://hextaui.com/r/calendar.json) · [UI SDK Segmented](https://hextaui.com/r/ui-sdk-segmented-control.json) · [UI SDK Date Picker](https://hextaui.com/r/ui-sdk-date-picker.json) · [Pro 许可](https://hextaui.com/legal/license)
- [Base UI 样式](https://base-ui.com/react/handbook/styling) · [Popover](https://base-ui.com/react/components/popover) · [版本](https://base-ui.com/react/overview/releases) · [DayPicker 样式](https://daypicker.dev/docs/styling)
- [UI SDK 起步（beta）](https://ui-sdk.dev/docs) · [行为架构](https://ui-sdk.dev/docs/core) · [Date Picker](https://ui-sdk.dev/docs/components/date-picker)
