# Design System

一套面向桌面工作台的紧凑 React 样式层。交互、真实状态和浮层定位来自 [UI SDK](https://ui-sdk.dev)，颜色、密度、描边、动效和视觉变体在这里定义。

- **只面向 React 19**，不提供 Vue、Solid 或纯 HTML 入口。
- 不导入 `@ui-sdk/core/web.css`。生产样式只匹配 SDK 公开的 `data-slot`、状态属性和 CSS 变量。
- 不绘制焦点环；键盘顺序、焦点返回和事件语义仍由浏览器与 SDK 负责。
- 当前验证版本：`@ui-sdk/react` / `@ui-sdk/core` `0.1.0-beta.13`。

## 安装

```sh
bun add design-system @ui-sdk/react @ui-sdk/core
```

样式需要 `@scope`、`light-dark()` 和 `:has()`。目标为较新的 Chrome、Safari 和 Firefox。

## 接入

不要把 SDK 的默认主题 `@ui-sdk/core/web.css` 加进生产样式。直接导入本包，`styles/index.css` 已声明层顺序：

```css
@import 'design-system/styles.css';
```

如果只挑单个文件导入，需要在最前面自己声明同一套层：

```css
@layer ui-sdk, tokens, base, components, compositions;
```

```tsx
// 根元素加上 data-ui，样式只在这个范围内生效
<html data-ui lang="zh-CN">
```

主题默认跟随系统。需要固定主题时，在根元素上设置 `data-theme="light"` 或 `data-theme="dark"`。token 在 `design-system/tokens.css`，可以单独导入并覆盖。

## 按钮

```tsx
import { Button } from '@ui-sdk/react/button';

<Button>取消</Button>
<Button data-variant="primary">保存</Button>
<Button data-variant="ghost" data-size="sm">更多</Button>
<Button data-variant="danger">删除</Button>
<Button data-size="icon" data-variant="ghost" aria-label="新建项目">
  <PlusIcon aria-hidden="true" />
</Button>
```

- `data-variant`：默认 `secondary`，另有 `primary`、`ghost`、`danger`。
- `data-size`：默认 30px，另有 `sm`（26px）、`lg`（36px）、`icon`、`icon-sm`。
- `data-block`：占满可用宽度。
- 禁用和异步处理中来自 SDK：`:disabled`、`data-pending`、`aria-busy`。没有 `variant="loading"`。

同一套外观也用于 `dialog-trigger`、`dialog-close`、`popover-trigger`、`popover-close`、`menu-trigger`、`tooltip-trigger`、`toggle` 和日历翻页按钮。

## 标签

```tsx
<span className="badge">草稿</span>
<span className="badge" data-tone="success">已完成</span>
<span className="badge" data-variant="outline" data-shape="pill">稳定</span>
```

- `data-variant`：默认 `secondary`，另有 `outline`、`ghost`、`solid`。
- `data-tone`：`success`、`warning`、`danger`、`info`。
- `data-shape="pill"`：胶囊形状。变体、色调和形状可独立组合。

## 浮层

```tsx
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from '@ui-sdk/react/popover';

<Popover>
  <span className="popover-anchor" id="view-options">
    <PopoverTrigger data-variant="primary">视图选项</PopoverTrigger>
  </span>
  <PopoverContent anchor="#view-options" side="bottom" align="start">
    <PopoverTitle>视图选项</PopoverTitle>
    <PopoverDescription>调整列表密度。</PopoverDescription>
    <PopoverClose data-variant="primary">完成</PopoverClose>
  </PopoverContent>
</Popover>
```

`.popover-anchor` 把定位和按压缩放分开：触发按钮按下缩到 `.97`，面板和 `--anchor-width` 都不移动。用 `anchor="#id"` 指向这个外层元素。

Tooltip 直接用 `Tooltip`、`TooltipTrigger`、`TooltipContent`；Segmented Control 用 `SegmentedControl`、`SegmentedControlItem`、`SegmentedControlIndicator`，滑块变量由 SDK 写入。

## 表单

文本、复选、单选和开关使用原生元素与短类名：

```tsx
<label className="field">
  <span className="field-label">项目名称</span>
  <input className="input" name="projectName" />
  <span className="field-hint">显示在侧栏和页面标题上。</span>
</label>

<label className="choice">
  <input className="checkbox" type="checkbox" />
  <span>在列表中显示图标</span>
</label>

<label className="switch-row">
  <span className="field-label">桌面通知</span>
  <input className="switch" type="checkbox" role="switch" />
</label>
```

另有 `.textarea`、`.input-group`、`.input-addon`、`.input-action`、`.field-error`、`.radio`。校验状态用 `aria-invalid="true"`；输入组里的清除按钮保持普通按钮语义。

对话框、标签页和日期选择使用 SDK：

```tsx
<Dialog>
  <DialogTrigger data-variant="danger">删除项目</DialogTrigger>
  <DialogBackdrop />
  <DialogContent>
    <DialogTitle>删除项目？</DialogTitle>
    <DialogDescription>此操作无法撤销。</DialogDescription>
    <DialogClose data-variant="danger">确认删除</DialogClose>
  </DialogContent>
</Dialog>
```

```tsx
<Tabs defaultValue="overview" aria-label="项目信息">
  <TabsList>
    <TabsIndicator />
    <TabsTab value="overview">概览</TabsTab>
    <TabsTab value="members">成员</TabsTab>
  </TabsList>
  <TabsPanel value="overview">…</TabsPanel>
</Tabs>
```

日期选择用 `DatePicker`、`DatePickerInput`、`DatePickerTrigger`、`DatePickerContent`；内联日历用 `Calendar`。组件保留 SDK 的网格、方向键、min/max 和表单 ISO 值。

## 组合

- `.toolbar` + `.toolbar-separator`：一条工具栏，把图标按钮、分段控制和浮层放在一起。
- `.input-group`：图标、输入框和清除按钮共用一层边界。
- `.settings-card` 只用于手册示例，不在包内。

## 目录

```text
styles/
  index.css            层顺序与全部样式
  tokens.css           颜色、字号、间距、圆角、动效
  base.css             根范围、隐藏规则、基础重置
  components/          button badge fields choices tooltip popover dialog tabs calendar
  compositions/        segmented toolbar
```

## 验证

```sh
bun run typecheck
CHROMIUM_PATH=/opt/google/chrome/chrome bun run test
```

浏览器测试覆盖浅深主题、320px、按压与悬停、真实表单提交、浮层关闭与焦点返回、日期选择、减少动效，以及浅深主题下 axe 的 WCAG A/AA 检查。跨浏览器与屏幕阅读器审计尚未完成。
