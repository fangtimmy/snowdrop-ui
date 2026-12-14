# Snowdrop UI

雪滴花是雪还没化就先开花的那一种。这里是 UI SDK 的主题层：交互、真实状态和浮层定位来自 [UI SDK](https://ui-sdk.dev)，颜色、密度、描边、动效和视觉变体在这里定义。默认外观是扁平的，其他外观以皮肤（skins）形式提供。

- **只面向 React 19**，不提供 Vue、Solid 或纯 HTML 入口。
- 不导入 `@ui-sdk/core/web.css`。生产样式只匹配 SDK 公开的 `data-slot`、状态属性和 CSS 变量。
- 不绘制焦点环；键盘顺序、焦点返回和事件语义仍由浏览器与 SDK 负责。
- 当前验证版本：`@ui-sdk/react` / `@ui-sdk/core` `0.1.0-beta.25`。

## 文档

| 文件 | 内容 |
| --- | --- |
| [样式参考](https://github.com/fangtimmy/snowdrop-ui/blob/main/docs/reference.md) | 全部 token、公开类、`data-*` 取值和已样式化的部件（由样式生成） |
| [设计规则](https://github.com/fangtimmy/snowdrop-ui/blob/main/docs/design-rules.md) | 圆角、尺寸、字号、状态和适配清单 |
| [变更记录](CHANGELOG.md) | 每个版本的新增、行为变化和破坏性变更 |
| [历史](https://github.com/fangtimmy/snowdrop-ui/tree/main/docs/history) | 重建计划与工作日志；记录当时的决定，不代表当前接口 |

`docs/` 和 `templates/` 不随 npm 包发布，所以上面两行指到 GitHub；包内只有 `styles/`、`motion/`、README 和 CHANGELOG。

能生成的东西不手写：`docs/reference.md` 从 `styles/` 生成，`tests/docs.ts` 校验它、文档里的相对链接、`snowdrop-ui/*` 导出路径、SDK 版本号和 token 名称都还成立。改了样式或皮肤后跑 `bun run docs`。

## 安装

```sh
bun add snowdrop-ui @ui-sdk/react @ui-sdk/core
```

UI SDK 是 peer 依赖：交互、无障碍和浮层定位都在它那里，本包只提供样式和一小段分栏动效，因此 SDK 的版本由应用自己锁定。当前验证版本是 `0.1.0-beta.25`。

本包是纯样式加一个 ESM 模块，没有构建产物：装好即可导入 `snowdrop-ui/styles.css`，不需要 PostCSS 插件或配置。npm 包的 `files` 只含 `styles/`、`motion/`、README 和 CHANGELOG。

在本仓库里同时改样式和应用时，用路径依赖或链接，避免每次改完都要重新发布：

```sh
bun add snowdrop-ui@file:../snowdrop-ui   # 复制进 node_modules，改完样式要重跑一次
bun link snowdrop-ui                      # 链接，改样式即时生效
```

样式需要 `@scope`、`light-dark()` 和 `:has()`。目标为较新的 Chrome、Safari 和 Firefox。

## 接入

不要把 SDK 的默认主题 `@ui-sdk/core/web.css` 加进生产样式。直接导入本包，`styles/index.css` 已声明层顺序：

```css
@import 'snowdrop-ui/styles.css';
```

如果只挑单个文件导入，需要在最前面自己声明同一套层：

```css
@layer ui-sdk, tokens, base, components, compositions;
```

```tsx
// 根元素加上 data-ui，样式只在这个范围内生效
<html data-ui lang="zh-CN">
```

配色默认跟随系统；设定根元素的 `data-theme="light"` 或 `data-theme="dark"` 可固定浅色或深色。要改变外观，在 `snowdrop-ui/styles.css` 之后加载自己的变量覆盖或一个皮肤文件，不需要 React 包装或样式属性。公开变量见 `snowdrop-ui/tokens.css`，具体规则见 [设计规则](docs/design-rules.md)。

### 自定义外观

| 变量 | 影响范围 |
| --- | --- |
| `--color-frame` | 面板、工具栏、表格、命令面板、内联日历等的外框。不影响分隔线、浮层外框或明确要求描边的变体。 |
| `--color-overlay-line` | 菜单、选择器、Popover、对话框、Toast 等的外框。默认透明，靠阴影区分层级；如需描边，可单独设置。 |
| `--color-segmented-line`、`--color-segmented-selected`、`--color-segmented-selected-hover` | 分段控件的边线、已选块底色和已选块的悬停底色。默认不显示边线，已选块只轻微变色，不使用整档悬停灰；底色必须在两种外观下都比轨道亮一档，不能直接用 `--color-surface`。 |
| `--color-button-fill`、`--color-button-line` | 普通按钮及沿用普通按钮样式的触发器；悬停可独立覆盖 `--color-button-fill-hover`、`--color-button-line-hover`。主按钮、危险和幽灵变体保留原有语义。 |
| `--color-field-fill`、`--color-field-line` | 原生及 SDK 文本字段、组合输入和分段日期时间；对应的 `-hover` 变量只改悬停。编辑和错误仍可给原有 1px 边框着色。 |
| `--color-switch-track`、`--color-switch-track-hover` | 未开启开关的轨道，与复选框、单选框和输入边线独立；开启状态仍用强调色。 |
| `--shadow-small`、`--shadow-overlay` | 分别控制日常浅阴影与浮层深度。 |
| `--shadow-button-solid` | 着色按钮（主操作、危险操作）共用的底部内嵌细线，与普通按钮阴影独立。 |

## 皮肤

默认外观是扁平的：层次只靠填充色区分，框架边线透明，控件保留 1px 边框但在默认外观下不可见。输入状态边框、拖拽分隔线和浮层层次仍然保留。去掉边线后，注意测试字段底色在实际背景上是否可辨；需要更高对比度时可以单独恢复字段描边。

其他外观是独立的皮肤文件，只声明变量，在基础样式之后导入：

```css
@import 'snowdrop-ui/styles.css';
@import 'snowdrop-ui/skins/soft.css';
```

| 皮肤 | 外观 |
| --- | --- |
| 默认（扁平） | 透明框架、灰度填充、无日常阴影 |
| `skins/soft.css` | 面板、工具栏和表格带描边；按钮与字段用表面色，阴影轻微 |

皮肤只改 `:root` 上的自定义属性，不改几何、层级或任何组件规则，因此互换皮肤不会移动布局，也不会让组件失去状态反馈。新增皮肤只需在 `styles/skins/` 下放一个同样只含变量覆盖的文件，`snowdrop-ui/skins/*` 已按通配导出，不需要改 `package.json`。

皮肤不做运行时切换：换皮肤就是换一张样式表。浅/深色仍由 `data-theme` 或系统配色控制。

`snowdrop-ui/flat.css` 保留为兼容别名：扁平外观已是默认，导入它不再改变任何东西。手册用 `?skin=soft` 预览柔和皮肤。

## 触摸

触屏上只做了手势和反馈层的基础处理，不改变尺寸：

- 不绘制系统点击高亮（`-webkit-tap-highlight-color: transparent`）；按压反馈来自各自的 `:active` 状态。
- 可点元素用 `touch-action: manipulation`：去掉双击缩放延迟，保留双指缩放。
- `text-size-adjust: 100%` 阻止 Safari 横屏时自行放大正文。
- 所有 `:hover` 规则都在 `@media (hover: hover)` 内，点完不会留下悬停颜色（`tests/browser.ts` 会扫描源码断言）。
- 按钮、标签页、分段项、日历日期等可点控件长按不弹系统菜单、不选中文字；文本框和正文保持可选中、可长按操作。
- 标签页在 320px 下横向滚动，不再把页面撑宽；隐藏滚动条但保留触摸滑动。
- 保留原生 overscroll：回弹和下拉刷新都还在，主题不改根元素的滚动行为；浮层内部仍用 `overscroll-behavior: contain` 防止滚动链。
- Toast 区四边都让开安全区；Dialog 的宽高和菜单、选择器、Popover 的最大宽度同样扣除 `env(safe-area-inset-*)`。Dialog 的高度读取 `--viewport-height`，应用可以用它换成 `visualViewport.height`，让键盘弹出时面板跟着缩小。

**有意不做**：粗指针下不放大控件、不改输入字号。控件仍是 30px、字段值仍是 13.5px，触摸目标大小由应用自己决定。注意 iOS Safari 会把小于 16px 的字段在聚焦时放大整页；需要避免时，应用自己把这几个字段在粗指针下覆盖成 16px。安全区需要应用在 viewport meta 里写 `viewport-fit=cover`，否则 `env()` 恒为 0。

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

- `data-variant`：默认 `secondary`，另有 `primary`、`ghost`、`danger`、`text`（无表面、无固定高度，用于正文里的动作）。
- `data-size`：默认 30px，另有 `sm`（26px）、`lg`（36px）、`icon`、`icon-sm`。
- `data-block`：占满可用宽度。
- 文本和图标按钮按下时均整体缩到 `.97`，松开恢复；减少动效时只改变颜色。
- 禁用和异步处理中来自 SDK：`:disabled`、`data-pending`、`aria-busy`。没有 `variant="loading"`。

同一套外观也用于 `dialog-trigger`、`dialog-close`、`alert-dialog-trigger`、`alert-dialog-close`、`popover-trigger`、`popover-close`、`menu-trigger`、`tooltip-trigger`、`toggle`、`toast-action`、`toast-close` 和日历翻页按钮。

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

`.popover-anchor` 把定位和按压缩放分开：触发按钮按下缩到 `.97`，面板和 `--anchor-width` 都不移动。用 `anchor="#id"` 指向这个外层元素。Popover、Menu 和 Select 都可以这样组合。

Tooltip 直接用 `Tooltip`、`TooltipTrigger`、`TooltipContent`；Segmented Control 用 `SegmentedControl`、`SegmentedControlItem`、`SegmentedControlIndicator`，滑块变量由 SDK 写入。

## 通知

```tsx
import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastRegion,
  ToastTitle,
  createToaster,
} from '@ui-sdk/react/toast';

const [toaster] = useState(() => createToaster());
useEffect(() => () => toaster.dismiss(), [toaster]);

<ToastRegion toaster={toaster} side="bottom" align="end" aria-label="通知">
  {() => (
    <Toast>
      <div className="toast-copy">
        <ToastTitle />
        <ToastDescription />
      </div>
      <ToastAction data-variant="ghost" data-size="sm" />
      <ToastClose data-variant="ghost" data-size="icon-sm" aria-label="关闭通知">…</ToastClose>
    </Toast>
  )}
</ToastRegion>;

toaster.success('设置已保存', {
  description: '工作区设置已同步给 3 位成员。',
  action: { label: '撤销', onAction: undo },
});
```

- 区域在应用根部放一次；`side` / `align` 决定贴边位置，宽度最多 360px。
- 类型通过 `data-type` 暴露为左侧 6px 圆点（success、info、warning、error、loading），标题和说明保持中性文字色。
- 堆叠、悬停或聚焦暂停、Escape、划动关闭和屏幕阅读器播报都由 SDK 负责；默认最多同时显示 3 条。

## 菜单

```tsx
import { Menu, MenuCheckboxItem, MenuContent, MenuItem, MenuSeparator, MenuShortcut, MenuTrigger } from '@ui-sdk/react/menu';

<Menu>
  <MenuTrigger data-size="sm">更多</MenuTrigger>
  <MenuContent align="end">
    <MenuItem value="edit" onSelect={edit}>
      编辑
      <MenuShortcut>⌘E</MenuShortcut>
    </MenuItem>
    <MenuSeparator />
    <MenuCheckboxItem value="done" checked={showDone} onCheckedChange={setShowDone}>
      显示已完成
    </MenuCheckboxItem>
    <MenuItem value="delete" destructive>删除</MenuItem>
  </MenuContent>
</Menu>
```

条目 28px 高，键盘高亮用 `data-highlighted`；复选和单选项默认保持菜单打开（`closeOnSelect={false}`）。`MenuItemIndicator` 放在文字后面，勾会靠右对齐。`data-destructive` 使用危险色。

## 选择器

```tsx
<Select name="owner" value={owner} onValueChange={setOwner}>
  <SelectLabel>负责人</SelectLabel>
  <SelectTrigger>
    <SelectValue placeholder="选择成员" />
    <ChevronDown aria-hidden="true" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="lin">林知<SelectItemIndicator><Check aria-hidden="true" /></SelectItemIndicator></SelectItem>
    <SelectItem value="chen">陈默<SelectItemIndicator><Check aria-hidden="true" /></SelectItemIndicator></SelectItem>
  </SelectContent>
</Select>
```

触发器复用按钮皮肤，宽 168px 起；展开时内部箭头旋转 180°。面板最小宽度跟随 `--anchor-width`，选项 28px 高，禁用项降低透明度。和组合框一样，灰底标记 SDK 当前高亮，右侧勾号标记已选。选择值通过隐藏的 `textarea` 参与表单提交。

## 组合框

输入即筛选；选中后，值是列表里的选项，不是临时输入的文本：

```tsx
<Combobox name="assignee" defaultValue="lin" itemToLabel={labelOf}>
  <ComboboxLabel>负责人</ComboboxLabel>
  <div className="input-group">
    <Search aria-hidden="true" />
    <ComboboxInput className="input" placeholder="搜索成员…" />
    <ComboboxTrigger className="input-action" aria-label="显示成员">
      <ChevronDown aria-hidden="true" />
    </ComboboxTrigger>
  </div>
  <ComboboxContent>
    <ComboboxEmpty>没有匹配的成员。</ComboboxEmpty>
    <ComboboxList>
      <ComboboxItem value="lin" label="林知">
        <ComboboxItemText />
        <ComboboxItemIndicator><Check aria-hidden="true" /></ComboboxItemIndicator>
      </ComboboxItem>
    </ComboboxList>
  </ComboboxContent>
</Combobox>
```

单选复用 `.input-group` 的 30px 外框；多选把 `ComboboxInput` 放进 `ComboboxChips`，每个值渲染成 20px 的 chip，并用 `ComboboxChipRemove` 提供移除按钮。`ComboboxContent` 沿用浮层表面和 28px 行高；表单提交的是选项值，查询文本不会提交。

## 命令

常驻的搜索框加动作列表；放进对话框就是命令面板：

```tsx
<Command onAction={run}>
  <div className="command-search">
    <Search aria-hidden="true" />
    <CommandInput aria-label="搜索命令" placeholder="搜索命令…" />
  </div>
  <CommandEmpty>没有匹配的命令。</CommandEmpty>
  <CommandList>
    <CommandGroup>
      <CommandGroupLabel>项目</CommandGroupLabel>
      <CommandItem value="new-project" shortcut="mod+n">
        <CommandItemIcon><Plus aria-hidden="true" /></CommandItemIcon>
        <span>新建项目</span>
        <CommandShortcut />
      </CommandItem>
    </CommandGroup>
  </CommandList>
</Command>
```

`.command-search` 负责 40px 搜索行；列表最高 260px 后内部滚动，条目 32px。`CommandShortcut` 会按平台格式化快捷键，匹配到的文字用强调色标出。没有结果时 `CommandEmpty` 显示说明，有结果时不占高度。

## 分页

```tsx
<Pagination aria-label="项目分页" pageCount={12} page={page} onPageChange={setPage}>
  <PaginationList>
    {({ items }) => (
      <>
        <PaginationItem>
          <PaginationPrevious aria-label="上一页"><ChevronLeft /></PaginationPrevious>
        </PaginationItem>
        {items.map((item, index) =>
          typeof item === 'number' ? (
            <PaginationItem key={item}><PaginationLink page={item} /></PaginationItem>
          ) : (
            <PaginationItem key={`gap-${index}`}><PaginationEllipsis /></PaginationItem>
          ),
        )}
        <PaginationItem>
          <PaginationNext aria-label="下一页"><ChevronRight /></PaginationNext>
        </PaginationItem>
      </>
    )}
  </PaginationList>
</Pagination>
```

页面链接和上/下一步都是 28px 方形，当前页使用 `--color-accent-soft` 与强调色文字。两端的步骤保持可聚焦，只加 `data-disabled` 和 `.45` 透明度；页数、`siblings` 和 `boundaries` 由 SDK 计算。

## 表单

原生表单控件可以使用短类名：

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

<label className="settings-row">
  <span className="settings-copy">
    <span className="field-label">桌面通知</span>
    <span className="field-hint">只在被提及时提醒。</span>
  </span>
  <input className="switch" type="checkbox" role="switch" />
</label>
```

另有 `.textarea`、`.input-group`、`.input-addon`、`.input-action`、`.field-row`、`.field-error`、`.radio`。原生字段用 `aria-invalid="true"` 标记错误；`.input-addon` 放固定前后缀，`.field-row` 把标签和状态并排放。

SDK 的 `Input`、`Textarea`、`InputGroup`、`InputClear`、`DateInput`、`TimeInput`、`Checkbox` 和 `Switch` 无需添加同名类或 React 包装。编辑时只改变 1px 外框颜色，SDK 的校验错误色优先。`InputClear` 自动控制显隐、清空并归还焦点。

```tsx
import { Input, InputClear, InputGroup } from '@ui-sdk/react/input';
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox';

<InputGroup>
  <Input aria-label="查找项目" />
  <InputClear aria-label="清除"><X aria-hidden="true" /></InputClear>
</InputGroup>

<label className="choice">
  <Checkbox><CheckboxIndicator /></Checkbox>
  <span>显示日程</span>
</label>
```

空的 `CheckboxIndicator` 会绘制勾号或半选短线，也可传入自己的图标。`Switch` 内直接放 `SwitchThumb`。日期和时间可用 `FieldLabel` 命名，分段、键盘步进和表单值由 SDK 管理。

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

需要明确回答时用 `AlertDialog`：点击遮罩不会关闭，Esc 关闭并把焦点还给触发按钮。`AlertDialogClose` 的 `action` 会在关闭前运行，返回 Promise 时按钮保持处理中状态。

```tsx
<AlertDialog>
  <AlertDialogTrigger data-variant="danger">删除工作区</AlertDialogTrigger>
  <AlertDialogBackdrop />
  <AlertDialogContent>
    <AlertDialogTitle>删除工作区？</AlertDialogTitle>
    <AlertDialogDescription>所有项目、成员和集成会永久删除。</AlertDialogDescription>
    <AlertDialogClose data-variant="ghost">取消</AlertDialogClose>
    <AlertDialogClose data-variant="danger" value="confirm">确认删除</AlertDialogClose>
  </AlertDialogContent>
</AlertDialog>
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

中文月历的日期格只显示数字（如 `1`、`12`），月份标题和星期名仍用 `zh-CN`。空的 `CalendarGrid` 会使用 SDK 的本地化文案（如「12日」）；要与手册一致，可显式渲染日格内容，不覆盖 SDK 的完整日期标签：

```tsx
<CalendarGrid>
  <CalendarWeekdays>{(index) => <CalendarWeekday index={index} />}</CalendarWeekdays>
  <CalendarWeeks>{({ date }) => <CalendarDay value={date}>{Number(date.slice(-2))}</CalendarDay>}</CalendarWeeks>
</CalendarGrid>
```

这些部件从 `@ui-sdk/react/calendar` 或 `@ui-sdk/react/date-picker` 导入，分别用在内联日历或日期选择器里。

## 滑块

```tsx
<Slider defaultValue={42} min={0} max={100} aria-label="音量">
  <SliderControl>
    <SliderTrack><SliderIndicator /></SliderTrack>
    <SliderThumb index={0} aria-label="音量" />
  </SliderControl>
</Slider>
```

轨道 5px，把手是 8 × 16px 的圆角短块，与已填充的轨道共用强调色；拖动或按下时加深颜色，允许动效时轻微放大。区间用两个 `SliderThumb`，`SliderValue` 自动用短横线连接。隐藏的原生范围输入负责键盘、步长和表单提交。

## 折叠

```tsx
<Accordion defaultValue={['basics']} collapsible>
  <AccordionItem value="basics">
    <AccordionHeader>
      <AccordionTrigger>基础说明<ChevronDown /></AccordionTrigger>
    </AccordionHeader>
    <AccordionPanel>…</AccordionPanel>
  </AccordionItem>
</Accordion>
```

条目 38px 高，标题是真实按钮；展开时箭头旋转 180°。默认单项展开，`collapsible` 允许再次收起。

独立的展开区域可直接用 `Collapsible`（从 `@ui-sdk/react/collapsible` 导入），与 Accordion 共用标题行和 SDK 实测高度动效。默认用向下的箭头；侧栏里可给它加 `data-disclosure-icon="side"`，收起时朝向行尾，展开时朝下。

```tsx
<Collapsible>
  <CollapsibleTrigger>显示高级选项<ChevronDown aria-hidden="true" /></CollapsibleTrigger>
  <CollapsiblePanel>…</CollapsiblePanel>
</Collapsible>
```

## 可拖拽分栏

用 SDK 的 `Resizable`、`ResizablePanel`、`ResizableHandle`。大小限制、拖拽阈值、方向键、Enter 折叠/恢复和 Escape 取消都由 SDK 管理。分隔线视觉上只有 1px，保留 SDK 的指针和触屏命中区。

```tsx
import { useRef, useState } from 'react';
import { Resizable, ResizableHandle, ResizablePanel } from '@ui-sdk/react/resizable';
import { createResizableSidebarMotion } from 'snowdrop-ui/resizable-sidebar';

function Workspace() {
  const sidebar = useRef<HTMLDivElement>(null);
  const [motion] = useState(() => createResizableSidebarMotion(() => sidebar.current));
  return (
    <Resizable onLayoutChange={motion}>
      <ResizablePanel ref={sidebar} className="resizable-sidebar"
        defaultSize="264px" minSize="200px" maxSize="360px" collapsible>
        <aside className="resizable-sidebar-content">导航</aside>
      </ResizablePanel>
      <ResizableHandle aria-label="调整导航宽度" />
      <ResizablePanel>工作区</ResizablePanel>
    </Resizable>
  );
}
```

动效是可选的：宽度随指针即时变化，只在进入或退出 0 宽度时过渡；动画期间裁切内容，不改变内容的排版宽度。使用不带 `defaultSize` 的主区吸收剩余空间；`onLayoutCommit` 可用于保存偏好。右侧栏在面板上加 `data-resizable-sidebar-edge="end"`，使内容固定在行尾并从靠近分隔线的一侧裁切。窄屏何时换成抽屉由应用决定。

## 头像与进度

```tsx
<Avatar data-size="lg">
  <AvatarImage src={portrait} alt="林知" />
  <AvatarFallback>林</AvatarFallback>
</Avatar>

<Progress value={64} max={100}>
  <ProgressLabel>上传设计资源</ProgressLabel>
  <ProgressValue />
  <ProgressTrack><ProgressIndicator /></ProgressTrack>
</Progress>
```

头像默认 28px，`data-size` 支持 `sm`（22px）和 `lg`（36px）；`.avatar-group` 让同组头像叠放，并用画布色描边隔开。进度轨道 6px，`data-complete` 时自动换成成功色。

## 表格

原生 `<table>` 语义，外面套一层 `.table-frame` 负责边界、圆角和横向滚动：

```tsx
<div className="table-frame">
  <table className="table" data-sticky>
    <caption className="visually-hidden">项目列表</caption>
    <thead>
      <tr>
        <th scope="col" className="table-check">…</th>
        <th scope="col">项目</th>
        <th scope="col" className="table-num">预算</th>
        <th scope="col" className="table-actions">…</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td className="table-check"><input className="checkbox" type="checkbox" aria-label="选择设计系统" /></td>
        <td>设计系统</td>
        <td className="table-num">48,000</td>
        <td className="table-actions">…</td>
      </tr>
    </tbody>
  </table>
</div>
```

- 表头 32px，行高默认 38px；`data-density="compact"` 收紧到 30px。
- `data-sticky` 让表头吸附在 `.table-frame` 的滚动区域顶部；需要给容器高度或放在页面滚动位置才会出现滚动。
- 勾选行内的 `.checkbox` 会自动高亮整行（`:has()`）；没有复选框时也可以用 `data-selected="true"` 标记当前行。
- `.table-check`、`.table-num`、`.table-actions` 分别处理选择列、数字列和行操作列；数字列右对齐并使用等宽数字。
- 表头没有自定义排序行为；需要排序时把按钮放进 `<th>`，行为仍由调用方提供。

## 面板与设置

`.panel` 把标题、内容和底部操作分成三段；适合项目概览、设置表单和详情摘要。

```tsx
<div className="panel">
  <div className="panel-head">
    <div>
      <h3 className="panel-title">通知</h3>
      <p className="panel-description">选择哪些事件会提醒你。</p>
    </div>
    <div className="panel-actions">…</div>
  </div>
  <div className="panel-body">
    <div className="settings-list">
      <label className="settings-row">
        <span className="settings-copy">
          <span className="field-label">桌面通知</span>
          <span className="field-hint">只在被提及时提醒。</span>
        </span>
        <input className="switch" type="checkbox" role="switch" />
      </label>
    </div>
  </div>
  <div className="panel-footer">
    <Button data-size="sm" data-variant="primary">保存</Button>
  </div>
</div>
```

`.settings-list` 在相邻行之间加分隔线；`.settings-row` 单独使用时没有分隔线，可直接放进 `.panel-body`。

## 提示条

```tsx
<div className="notice" data-tone="warning" role="status">
  <TriangleAlert className="notice-icon" aria-hidden="true" />
  <div className="notice-body">
    <p className="notice-title">存储空间接近上限</p>
    <p className="notice-description">已使用 92%，建议清理历史版本。</p>
  </div>
  <Button data-size="sm" data-variant="ghost">清理</Button>
</div>
```

`data-tone` 支持 `info`、`success`、`warning`、`danger`；不写时为中性。图标和背景取同一色调，正文仍用正文色。需要即时消失的反馈用 Toast；提示条留在页面里，适合需要停留或带下一步操作的说明。

## 空状态

```tsx
<div className="empty-state">
  <span className="empty-state-icon"><LayoutGrid aria-hidden="true" /></span>
  <p className="empty-state-title">还没有项目</p>
  <p className="empty-state-description">新建项目后，成员、文件和部署会出现在这里。</p>
  <div className="empty-state-actions">
    <Button data-size="sm" data-variant="primary">新建项目</Button>
  </div>
</div>
```

## 模板

`templates/` 里有两套页面骨架：

- `templates/workbench.tsx`：工作台 / 项目列表，包含侧栏、页头、指标、筛选、表格和分页。
- `templates/settings.tsx`：设置 / 通知，包含设置导航、提醒列表、工作区字段和保存状态。
- `templates/templates.css`：两套模板共享的 `.tpl-*` 布局，不改变设计系统组件的外观。

模板把页面外壳固定为 184px 侧栏加主区；主区独立滚动，顶栏吸顶。容器窄于 700px 时隐藏侧栏，接自己的抽屉或移动导航。预览容器需要固定高度（工作台 620px、设置 720px）；独立页面给 `.tpl` 的父容器 `block-size: 100dvh`。

复制三个文件到项目中，保留 `.tpl-*` 和设计系统类名，替换示例数据、`href` 与提交逻辑即可。

## 组合

- `.toolbar-region` + `.toolbar` + `.toolbar-group`：把图标按钮、分段控制和浮层放在一起。`toolbar-group` 内的控件不会被换行拆开，把 `.toolbar-separator` 放在相邻组的边缘，让竖线随组一起换行。外层 `.toolbar-region` 在自身不超过 380px 时隐藏分隔线，即使视口很宽也生效。`data-block` 撑满可用宽度，`.toolbar-spacer` 把后面的主操作推到右侧。
- `.panel` + `.panel-head` + `.panel-body` + `.panel-footer`：三段式容器，头部放标题和操作，底栏放保存或确认。
- `.settings-list` + `.settings-row` + `.settings-copy`：设置行的标签在左、控件在右，列表模式自动加分隔线。
- `.notice` + `.notice-icon` + `.notice-body`：页面内的持久提示，用 `data-tone` 选择语义色。
- `.empty-state` + `.empty-state-icon/title/description/actions`：居中的空状态，给出原因和下一步。
- `.command-search`：命令面板的 40px 搜索行，和 SDK 的 `CommandInput` 搭配。
- `.input-group`：图标、输入框和清除按钮共用一层边界。
- `.avatar-group`：同组头像叠放，保留回退和边界。

## 目录

```text
styles/
  index.css            层顺序与全部样式
  tokens.css           颜色、字号、间距、圆角、动效（默认扁平外观）
  base.css             根范围、隐藏规则、基础重置
  flat.css             兼容别名；扁平外观已是默认，不声明规则
  skins/               soft.css：只含变量覆盖的可选外观
  components/          每个 SDK 部件一份样式，文件清单见 index.css 的导入顺序
  compositions/        segmented toolbar panel notice empty-state
motion/
  resizable-sidebar   可选的分栏裁切动效
scripts/
  docs.ts             从样式生成 docs/reference.md
src/                  手册（不随包发布）
templates/            可复制的页面骨架（不随包发布）
tests/                browser.ts 视觉与交互，docs.ts 文档契约
docs/
  reference.md        生成的样式参考
  design-rules.md     设计规则
  history/            重建计划与工作日志
LICENSE               MIT
```

## 验证

```sh
bun run typecheck
bun run docs          # 改了样式或皮肤后重新生成参考
CHROMIUM_PATH=/opt/google/chrome/chrome bun run test
```

浏览器测试覆盖浅深主题、320px 与工具栏换行、按压与悬停、真实表单提交、浮层关闭与焦点返回、菜单/选择器/组合框键盘操作、命令执行、分页、折叠、滑块、头像回退、进度值、减少动效、模板筛选与保存、默认扁平外观与 `soft` 皮肤并存，以及浅深主题下 axe 的 WCAG A/AA 检查。axe 会分别检查页面初始状态和菜单、选择器、组合框、Popover、对话框、AlertDialog、通知和日期面板打开后的状态。`tests/docs.ts` 不需要浏览器，负责拦住文档与样式、包导出、SDK 版本之间的漂移。跨浏览器与屏幕阅读器审计尚未完成。

## 发布

发布是打 tag，不是推分支：

```sh
# 1. 改 package.json 的 version 和 CHANGELOG.md，提交并推送
# 2. 打同名 tag
git tag v0.1.1 && git push github v0.1.1
```

`.github/workflows/release.yml` 会跑和 CI 同样的检查，校验 tag 与 `package.json` 的版本一致，然后 `npm publish --provenance --access public`。tag 写错会直接失败，而不是发出去一个版本号对不上的包 —— tag 一旦用在错误的提交上就不能复用。

认证走 GitHub OIDC 的可信发布，仓库里不放 npm token。npm 页面会显示这个版本由哪个 commit、哪个工作流运行构建。它需要在包设置里配置一次：publisher 选 GitHub Actions，org `fangtimmy`，repository `snowdrop-ui`，workflow `release.yml`。

`0.1.0` 是手工发的，没有 provenance；从下一个版本开始才有。

## 许可证

[MIT](LICENSE)，版权归 Timmy Fang。可以商用、修改、闭源分发；保留版权声明即可。皮肤和变量覆盖属于你自己的作品，不必回馈到本仓库。
