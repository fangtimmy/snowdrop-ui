# UI SDK 样式接法：沿用现有 CSS，不做第二套主题

**历史参考：** 此页示范如何把原来的 CSS 接到 SDK。现已改为 [从零重建](react-rebuild.md)，不以这些旧类名和目录为迁移目标。

这是 [React-only 选型](react-direction.md) 的落地约定和示例，**不是已发布的 API**。下例基于试过的 UI SDK `0.1.0-beta.13`。先在一段手册交互中验证，再逐个迁移。

## 谁负责什么

- **现有 CSS 决定视觉**：保留 `--control-md`、`--color-surface`、`--radius-md`、`--motion-fast` 等 token、浅深两套主题和状态手感。不要把它们改名为一套 SDK theme，也不引入 Tailwind。手册继续使用 Lucide，组件不要求调用者安装图标库。
- **React 组件决定调用接口**：调用者使用我们的 `variant`、`size`、`value`、`onValueChange` 等；组件内部把类名挂到 SDK 的公开部件上。Button、Badge 等简单组件不必套 SDK。不要为了隐藏依赖而重写所有 props，也不要把 SDK 的 `controller`、定位变量和结构变成业务 API。
- **UI SDK 决定行为、语义与布局数据**：用它公开的 `data-checked`、`data-disabled`、`data-side` 等显示真实状态；消费它计算的尺寸和坐标。不要在 React 里再存一个 `isChecked` 供 CSS 读取，也不要对 SDK 创建的隐藏输入、顶层定位或交互事件做全局 reset。

样式首选 `.segment[data-checked]` 这类「**自己的类 + SDK 的状态**」。`data-slot` 可定位不便直接传 `className` 的文档化部件，但限定在这个组件内，不要全局重定义所有 `[data-slot=...]`。外观选项（如 `data-variant='ghost'`）由本地组件负责，行为状态不重复映射成另一套属性。

## 仍然只需要一个样式入口

在当前 `styles/index.css` 的**第一条层声明**加入 `ui-sdk`，保留现有入口和其他层顺序：

```css
@layer ui-sdk, tokens, base, components, compositions, accessibility;
/* 保留已有的 @import ... layer(...) */
```

SDK 会提供部分**功能性**规则（例如重置原生浮层的 UA 样式），并非完全没有 CSS。把它的层放在前面，让已有组件和组合层决定外观；这不意味着覆盖 SDK 的内联定位、重设所有层或用 `!important`。试点直接修改归属文件；旧实现需要并存时，先提取共用视觉声明，只分开旧 HTML 和 SDK 的状态/结构选择器。迁完该处后删掉不再用的旧选择器和行为；不要长期维护 `legacy.css` + 一整套 `sdk-overrides.css`。

## 例 1：Popover，表面 CSS 和定位分开

`styles/components/overlays.css` 里，先把旧浮层的色、描边、圆角、阴影、内容尺寸和内边距提成可直接挂的 `.popover-surface`。下面只展示边界，迁移时沿用现有的完整视觉声明。**旧的 `position-area`、`margin: 4px` 等定位规则不挂到新表面上。** 距离在 SDK 组件中设 `sideOffset={4}`，避免计算两次。

```css
@scope ([data-ui]) {
  :where(.popover-anchor) { display: inline-grid; }
  :where(.popover-surface) {
    box-sizing: border-box;
    border-radius: var(--radius-lg);
    background: var(--color-surface);
    color: var(--color-text);
    box-shadow: var(--shadow-overlay);
  }
}
```

```tsx
import { useState } from 'react';
import {
  Popover, PopoverTrigger, PopoverContent, PopoverTitle,
} from '@ui-sdk/react/popover';

function OptionsPopover({ container }: { container: HTMLElement | null }) {
  const [anchor, setAnchor] = useState<HTMLSpanElement | null>(null);
  return (
    <Popover container={container}>
      <span className="popover-anchor" ref={setAnchor}>
        <PopoverTrigger className="button">选项</PopoverTrigger>
      </span>
      <PopoverContent
        className="popover-surface"
        anchor={anchor ?? undefined}
        sideOffset={4}
        align="end"
      >
        <PopoverTitle>显示选项</PopoverTitle>
      </PopoverContent>
    </Popover>
  );
}
```

按钮沿用 `.button` 的按压缩放，定位量的是外层 `span`，各做各的。`container` 由库的 React 组合层传入实际主题容器；如果只有全站主题（`<html data-ui>`），通常无需传。局部主题或嵌套主题要在真实 DOM 中检查浮层是否还在最近的作用域内，不依赖 React context 替代 CSS 继承。不要加按压缩放到 anchor，不动画 SDK 持续使用的定位属性。需要入场过渡时优先在内容表面做，并按 SDK 已文档化的过渡状态处理。

## 例 2：Segmented Control，SDK 给几何，CSS 给动效

把 `.segmented`、`.segment`、`.segment-indicator` 分别挂到 `SegmentedControl`、`SegmentedControlItem`、`SegmentedControlIndicator`。保留当前轨道、按钮尺寸和底板填色。把原来依赖 `:has(> input:checked)` 的 SDK 分支换成文档中的状态属性，不需要业务层再更新底板位置。

```css
@scope ([data-ui]) {
  /* SDK 部件分支；基础几何和色彩继续来自现有规则。 */
  :where(.segment[data-slot='segmented-control-item']) {
    border: 0;
    background: transparent;
  }
  :where(.segment[data-slot='segmented-control-item'][data-checked]) {
    color: var(--color-text);
  }
  :where(.segment[data-slot='segmented-control-item'][data-disabled]) {
    opacity: .45;
    cursor: not-allowed;
  }
  :where(.segment-indicator[data-slot='segmented-control-indicator']) {
    top: var(--segmented-control-indicator-top);
    left: var(--segmented-control-indicator-left);
    width: var(--segmented-control-indicator-width);
    height: var(--segmented-control-indicator-height);
    transition: left var(--motion-fast) var(--motion-ease),
                width var(--motion-fast) var(--motion-ease);
  }
  @media (prefers-reduced-motion: no-preference) {
    :where(.segment[data-slot='segmented-control-item']:not([data-disabled])):active {
      scale: .97;
    }
  }
}
```

这里假定已有轨道定位 `position: relative; isolation: isolate`，底板为 `position: absolute`。例中只演示横向的滑动；如果保留可换行行为，也过渡 `top`/`height`，并验证窄屏换行后选中项对齐。`--motion-fast` 已在减少动态效果时归零。原有 DOM `mountSegmented` 的测量和事件不用跟着迁；SDK 的值可以直接从受控 props 和表单读取。试点过后再定要不要用内部 `data-slot` 限定共存规则，或在 `.segment` 上直接使用 `[data-checked]`。

## 迁移时检验

先对照浅深主题的尺寸、描边、状态和动效，再看受控使用、表单值和弹层关闭；不因换组件就恢复 ring、改标签造型或加 provider。两个小样已在 Chrome 通过主要几何、状态及按压测试；文档里的最终库接法仍需覆盖嵌套浮层、窄屏换行和实际宿主浏览器。资料：[UI SDK 样式约定](https://ui-sdk.dev/docs/core/kernel/style-a-component)、[Popover](https://ui-sdk.dev/docs/react/components/popover)、[Segmented Control](https://ui-sdk.dev/docs/react/components/segmented-control)。
