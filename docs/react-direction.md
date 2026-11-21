# 决策提案：保留自己的视觉，以 React 为唯一交付目标

**状态：建议采用，待确认后迁移。** 本次只调研、验证和记录，不切换主仓库实现，不增加正式依赖。旧版 [架构](design-architecture.md) 和 [接入说明](framework-integration.md) 描述当前代码；React-only 是下一阶段产品目标，不应和现状混写。

## 目标与非目标

这不是「找一个能快速出界面的库」。已有配色、字号、尺寸、描边和按压手感就是项目的价值；要买的是可靠的行为和更简洁的 React 接入，不是新的视觉规范。选择基础设施的优先级是：**保留视觉与手感 > 调用方的代码简洁 > 复杂交互的长期维护成本 > 组件覆盖率**。

只支持 React（建议第一版以 React 19 为基线）；不用维护 CSS-only / 原生 HTML 和 Vue 的并行入口。不以能否支持 Solid 为当前验收条件。继续写普通 CSS 和原生元素是实现选择，不是对非 React 用户的交付承诺。不统一采用 Tailwind，也不把 HextaUI 的整套 catalog、下载包或新首页视作迁移产物。保留无额外焦点装饰的视觉决定，不把它误解成不需要键盘、关闭或状态语义。

## 这些并非同一层的四个选项

| 选项 | 它实际提供了什么 | 对这里而言 |
| --- | --- | --- |
| **shadcn/ui** | 默认实现，加上能把组件、样式、依赖等源码装进项目的 CLI/registry。可选底层不只一套。 | 如果接受默认样式，启动最快。要换掉字号、密度、状态、组合方式和动效，维护的是自己的 fork；好处是源码归自己，并不是以后可以无痛覆盖升级。可借分发方式，不用作为实现底座。 |
| **HextaUI** | shadcn registry，常规 Popover / Button 用 Base UI；另有 beta 的 UI SDK 分支。视觉和细节值得参考。 | 不假设「好看」等于「与当前设计相同」。若改成 HextaUI 的默认视觉，就应直接选它而非维持两套。如果确认保留当前视觉，就只读源码、按组件借合适细节，不整库导入。 |
| **Base UI（`@base-ui/react`）** | React 无样式组件；提供可组合部件、受控状态、定位、Portal、键盘、状态属性与 CSS 变量。官方已有 1.x。 | 可以接上自己的样式，不是覆盖另一套默认外观。代价是要做一层少量 React 组合、明确 Portal 宿主、对照上游升级和浏览器验证。不需要让简单组件也依赖它。 |
| **UI SDK（`@ui-sdk/core` / `@ui-sdk/react`）** | Beta 的行为积木、框架适配层，也提供可直接组合的组件，包含日期相关能力。 | 单组件试验有价值；现在选它作全库基础，就要额外跟踪 beta API、模型和样式层。Solid 已有适配器，但当前唯一用户是 React，不值得为假设中的移植提前改变结构。 |
| **全部自写** | 控制最大，没有第三方行为约定。 | 适合静态、简单表单或品牌动效。把复杂浮层、容器滚动、嵌套 Escape、菜单键盘、焦点恢复也一起重写，才是主要长期成本。先前原生 Popover 依赖较新的锚点能力，已出现过按压使定位漂移的实际案例。 |

### HextaUI 到底能省多少？先看源码而不是截图

查了公开 registry 的 `button`、`popover`、`calendar`、`ui-sdk-segmented-control` 和 `ui-sdk-date-picker`。HextaUI 的安装文档要求 React 19、Tailwind 4 和 `components.json`。其当时的 Button 源码有 396 行：加载/结果反馈、CVA 变体、Tailwind utilities、默认高度 `h-9`、焦点 ring；对 `aria-haspopup` 不使用普通按压缩放。与我们 30px 默认高度、无 ring、浮层触发按钮仍缩放的选择都不同。Popover 引入 Base UI 与 HextaUI 的主题，并处理浮层内容尺寸过渡；我们可以复用想法，不需要同时引进它的类名、尺寸和 token。Calendar 还有 `react-day-picker`；HextaUI 的另一条日期方案和 Segmented Control 则使用 `@ui-sdk/*@0.1.0-beta.2`，不是同一个基础库。

HextaUI 仓库公开组件为 MIT；Pro Blocks 的授权另列，明确限制作为组件库、设计系统或模板再分发。参考公开源码与直接复制是两件事：若确实复制 MIT 源码，应记录具体版本/文件并保留许可；不把 Pro 素材纳入库。手册图标继续用 Lucide，不把 Tabler 或其他图标体系设成包的必需依赖。

## 建议：自己的 React 组件和样式 + 按需使用 Base UI

1. **直接自写** Button、Badge、Card、Input、Textarea、Input Group、Table、普通 Checkbox / Radio / Switch。React 接口优先传 `variant`、`size`、`value` 等实际有用的 props，内部用既有类名和 CSS token。要提交表单就仍用原生控件；React-only 并不等于要把每个控件重造为 `div`。保留受控与非受控语义，不用全局初始化。
2. **优先交给 Base UI**：Popover、Tooltip、Dialog/Drawer、Tabs；以后真的需要菜单、Select/Combobox，再使用同一套交互基础设施。只给产品实际使用的 API 做薄封装，不转发整个 Base UI API，也不刻意抽象一个通用行为层。Popup 表面和 Positioner 分开，动画不缩放定位盒；把 Portal 放在正确的主题作用域里，不继承到错误的浅深色。对已足够好的原生实现，替换必须用验证证明值得，不能只为统一依赖改掉更简单的实现。
3. **单独决定 Segmented Control 和 Calendar**。分段是单选，其可见滑动底板属于本项目的手感；先用原生 radio + React 布局测量/动画，不把它伪装成 Tabs，也不为此引入第二套体系。Calendar 不是 Base UI 组件；当前只需单日，先保留既有范围，用 React 持有值；如果需求扩到范围、多月、不同周起始或日历制、日期禁选等，再单独比较 DayPicker（不加载默认 CSS）和 UI SDK 日期组件。公开 API 用本项目的日期值，例如不带时区的 ISO 日 `YYYY-MM-DD`，不要让业务代码直接消费依赖的 `Date` 或状态机。Calendar 网格与输入格式/解析是不同问题；不要靠引进月历依赖假装都解决了。
4. **分发晚于 API**。先做本仓库能导入的 React 组件和 CSS，让手册、设置模板或真实应用消费；不必马上发布 npm，也不做下载包。若后面调用方明确更想复制、修改源文件，可以做自己的 shadcn registry，即使没用 shadcn 的默认组件和视觉。
5. **给 Solid 留的是资产而不是承诺**。保留 token、CSS、视觉验收样例与纯日期运算等可移植部分；React 组件不包成跨框架内核。只有真实 Solid 应用出现，再比 UI SDK 的 Solid 适配器和其他实现，也可以只移植常用组件。

### 什么时候反过来选别的？

- 愿意把 HextaUI 的观感、组件 API、Tailwind 工作流整体定为产品标准，或目标变成尽快交付一个 React 应用，而不是延续本库风格：直接用 HextaUI 的开放组件比维护两个主题更合理。
- 如果 UI SDK 某个独立日期方案实测明显减少边界代码、样式兼容、升级风险能隔离在一层，或真的要在 React 与 Solid 共享一套复杂行为：可为这个部分采用，不自动替换全库。
- 真实用例只要求简单控件和两三个固定交互，且现有原生实现经过目标浏览器验证：继续自写这些具体组件完全合理。不要为「依赖数为零」承担已经不用承担的复杂行为测试。

## 实测：Base UI 能否保留当前 Popover 手感？

临时 Bun/Vite 项目安装实际打包产物和 React 19.3.1、Base UI 1.9.0。不装 Tailwind/shadcn；按钮直接使用现有 `.button`，只把原来用于浮层的表面 CSS 配到 Base UI `Popup`。`Positioner` 用独立不缩放的 anchor ref；Portal 宿主指向局部主题容器。用 Chrome 打开生产构建并测试：

- 浅深主题中，原生参考与 Base UI 版本的按钮和浮层匹配选定的计算样式（尺寸、字号、圆角、边框色、背景、文字、阴影）；这不是所有组件的像素级比较。
- 按住触发按钮缩小，浮层矩形不动；popover 的受控状态、Esc/点击外部关闭、Esc 后焦点返回通过。主题取自局部容器，不需要把作用域扩大到全站。
- 客户端 Vite 构建有上游 `use client` 指令警告，但产物运行通过；不能据此宣称 Next/RSC、Safari、Firefox 或任意浮层嵌套已验证。尚未测 HextaUI / UI SDK 全部替换，也未测依赖净增体积。

这个实验说明可以引入 JS 行为而不牺牲已经选定的外观。还不足以批准整库替换。

## 下一步的决定门槛

只迁一个纵切片：现有手册中一段包含 **Button + Tooltip/Popover + 可选对话框** 的交互，做成能从 React 页面正常导入的组件。用现有实现作为对照，要求：浅深、窄屏滚动和边缘翻转、按钮按压缩放而浮层不位移、不引入 ring、React 受控状态、Escape/外点/焦点返回、嵌套浮层和局部 Portal 都通过。另以 Settings 的原生表单确认提交、重置和 disabled 不走两套状态。若要支持 SSR，就在真正的宿主构建中用 hydration 测试，而不是只验证 SSR 进程里能 `import`。同时记录本地封装量、依赖增量和一组代表性浏览器结果。通过后按组件逐个替换旧 `mount*`；不要提前为了新框架推倒手册或移除旧版，避免迁移过程中没有可对照的基线。

## 资料

- [shadcn 的定位](https://ui.shadcn.com/docs) · [Registry](https://ui.shadcn.com/docs/registry) · [shadcn Calendar / DayPicker](https://ui.shadcn.com/docs/components/base/calendar)
- [HextaUI 安装](https://hextaui.com/docs/installation) · [Button](https://hextaui.com/r/button.json) · [Popover](https://hextaui.com/r/popover.json) · [Calendar](https://hextaui.com/r/calendar.json) · [UI SDK Segmented](https://hextaui.com/r/ui-sdk-segmented-control.json) · [UI SDK Date Picker](https://hextaui.com/r/ui-sdk-date-picker.json) · [Pro 许可](https://hextaui.com/legal/license)
- [Base UI 样式](https://base-ui.com/react/handbook/styling) · [Popover](https://base-ui.com/react/components/popover) · [版本](https://base-ui.com/react/overview/releases) · [DayPicker 样式](https://daypicker.dev/docs/styling)
- [UI SDK 起步（beta）](https://ui-sdk.dev/docs) · [行为架构](https://ui-sdk.dev/docs/core) · [Date Picker](https://ui-sdk.dev/docs/components/date-picker)
