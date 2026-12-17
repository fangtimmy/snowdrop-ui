# 组件用法

外观由本包的样式提供，交互、真实状态和浮层定位来自 UI SDK。样式按视觉家族组织，共享的配方在 [视觉原语与家族](architecture.md) 里登记；下面按家族列出标记写法、公开类名、`data-*` 取值和当前尺寸，token、公开类汇总和 `data-slot` 清单见 [样式参考](reference.md)。

| 家族 | 在手册里相邻的页面 | 相关样式 |
| --- | --- | --- |
| 基础 | 颜色与尺度、排版 | tokens |
| 动作 | 按钮、开关按钮、工具栏 | button / toggle |
| 输入 | 文本输入与输入组、表单与校验、数字输入、密码、验证码、行内标记输入、文件上传、图片裁剪 | field |
| 选择 | 选择控件、分段控制、滑块、选择器、组合框、自动补全、列表框、取色器 | choice-mark / selection-strip / field / collection |
| 日期与时间 | 日历与日期选择、日程 | field / surface |
| 导航与菜单 | 标签页、菜单、菜单栏、导航菜单、命令、分页 | selection-strip / menu-bar / surface / collection |
| 浮层 | 弹出面板与提示、对话框、抽屉、悬停卡片 | surface |
| 布局与层级 | 面板与设置、折叠、树、可拖拽分栏、轮播、滚动区、分隔线 | surface / tree-row |
| 反馈 | 通知、提示条、空状态、进度、度量条、评分 | progress / surface |
| 数据展示 | 标签、头像、表格、时间线、瀑布流时间轴、指标卡、小组件面板、图表、列表视图 | choice-mark / rail |
| 模板 | 应用外壳、顶栏、侧栏、看板、卡片网格、步骤条、发布面板、设置页、批量操作条、文件树、会话 | compositions |

在[组件总览](https://fangtimmy.github.io/snowdrop-ui/components)选择组件。先用「用法」右上角的调节按钮试参数，再切到「代码」复制当前配置。长代码可以在原位滚动或展开。带图标的示例使用 `kubai-icons-react/line`。按 ⌘K 或 Ctrl+K 搜索部件名（如 `SwitchThumb`）或变量名（如 `--control-sm`），回车跳到对应定义。

## 表单与输入

原生字段使用公开类名；SDK 字段来自 `@ui-sdk/react/input`、`@ui-sdk/react/checkbox`、`@ui-sdk/react/switch`、`@ui-sdk/react/date-input`、`@ui-sdk/react/time-input`、`@ui-sdk/react/calendar`、`@ui-sdk/react/date-picker` 和 `@ui-sdk/react/slider`。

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

公开类：`.field`、`.field-label`、`.field-hint`、`.field-error`、`.field-row`、`.input`、`.textarea`、`.input-group`、`.input-addon`、`.input-action`、`.choice`、`.choice-stack`、`.choice-hint`、`.checkbox`、`.radio`、`.switch`。

- 输入框、组合输入、日期时间字段和选择器触发器默认高 `--control-md`，紧凑位置写 `data-size="sm"`，高 `--control-sm`。
- `.textarea` 最小高度 72px，`block-size` 随内容增长；`.input-addon` 放固定前后缀，`.field-row` 把标签和状态并排放。
- 原生字段用 `aria-invalid="true"` 标记错误，也接受 `data-invalid`；`readonly` 或 `data-readonly` 使用下沉底色。
- 窄于 40rem 时常规输入框最小高度为 `--control-lg`，字号为 `--text-lg`；桌面字段值用 `--text-md`，线索文字用 `--text-xs`；字段内动作按钮用 `--control-xs`，图标用 `--icon-sm`。
- 编辑、错误和禁用分别来自 `:focus`、`aria-invalid`、`:disabled`，SDK 的校验错误色优先。

SDK 的 `Input`、`Textarea`、`InputGroup`、`InputClear`、`DateInput`、`TimeInput`、`Checkbox`、`Switch` 无需添加同名类或 React 包装。`InputClear` 自动控制显隐、清空并归还焦点。

```tsx
import { Input, InputClear, InputGroup } from '@ui-sdk/react/input';
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox';

<InputGroup>
  <Input aria-label="查找项目" />
  <InputClear aria-label="清除"><span aria-hidden="true">×</span></InputClear>
</InputGroup>

<label className="choice">
  <Checkbox><CheckboxIndicator /></Checkbox>
  <span>显示日程</span>
</label>
```

- 空的 `CheckboxIndicator` 绘制勾号或半选短线，也可传入自己的图标；`Switch` 内直接放 `SwitchThumb`。
- 复选框和单选框为 16 个设计单位，开关为 40 × 20，滑块轨道 20、把手 28 × 20；它们随缩放变化，不随密度变化。
- 日期和时间可用 `FieldLabel` 命名；分段、键盘步进和表单值由 SDK 管理。

[行内标记输入](https://fangtimmy.github.io/snowdrop-ui/components/token-input)来自 `@ui-sdk/react/token-input`。用 `TokenInputEditor` 接收文字，在 `renderToken` 里用 `TokenInputToken` 呈现文件名或提及对象。把光标放在标记后按 Backspace 可整项删除，按 ⌘Z 或 Ctrl+Z 撤销。`TokenInputTokenRemove` 提供 24px 的点击区域，长文件名会在编辑框内换行。

日期选择用 `DatePicker`、`DatePickerInput`、`DatePickerTrigger`、`DatePickerContent`；内联日历用 `Calendar`。组件保留 SDK 的网格、方向键、min/max 和表单 ISO 值。中文月历的日期格只显示数字（如 `1`、`12`），月份标题和星期名仍用 `zh-CN`。空的 `CalendarGrid` 会使用 SDK 的本地化文案；要与示例一致，可显式渲染日格内容，不覆盖 SDK 的完整日期标签：

```tsx
<CalendarGrid>
  <CalendarWeekdays>{(index) => <CalendarWeekday index={index} />}</CalendarWeekdays>
  <CalendarWeeks>{({ date }) => <CalendarDay value={date}>{Number(date.slice(-2))}</CalendarDay>}</CalendarWeeks>
</CalendarGrid>
```

日历日期格以 `--row-xs` 为上限，翻页按钮用 `--control-sm`；月份标题是格的标签而不是页标题——14/500，和日期数字同档，免得月份压过它自己的内容。相邻月份的日期用与星期名相同的 muted 色（参照把它们淡到 50%，那在仍可点击的文字上低于 AA），不可选的日期只取本库统一的禁用透明度，不再叠一层浅色。七列轨道加上两侧 1px 边框正好等于 `--row-xs` 的整数倍，所以整块最大宽度比只有内边距时多 2px。这些部件分别从 `@ui-sdk/react/calendar` 或 `@ui-sdk/react/date-picker` 导入。

范围选择（`DatePicker mode="range"`）不是一串实心圆：起点和终点是实心圆，中间日期只染一条浅色带，带子由一个贴在格子后面的伪元素向两侧各伸出 1px、盖住网格的 2px 缝隙，所以跨单元格是连续的一条；起点只伸向右、终点只伸向左，单日范围两边重合就不画带子。今天落在带子中间时保留自己的浅圆（`--color-accent-line`），和端点区分开。`forced-colors` 下浅色带会被压平，于是带子改用 `Highlight` 30% 的底、数字用 `HighlightText`。底部预设（`DatePickerPreset`）是一颗 32 高的幽灵按钮，读 14/500，不再是一颗浏览器默认的灰按钮。

```tsx
<Slider defaultValue={42} min={0} max={100} thumbAlignment="edge" aria-label="发布面板灰度">
  <div className="spread">
    <span className="field-label">发布面板灰度（%）</span>
    <SliderValue />
  </div>
  <SliderControl>
    <SliderTrack><SliderIndicator /></SliderTrack>
    <SliderThumb index={0} aria-label="发布面板灰度" />
  </SliderControl>
  <div className="slider-marks">
    <span className="slider-mark">0</span>
    <span className="slider-mark">50</span>
    <span className="slider-mark">100</span>
  </div>
</Slider>
```

滑块来自 `@ui-sdk/react/slider`：`Slider` 管值、键盘和表单，`SliderControl` 收按压，`SliderTrack` / `SliderIndicator` 是轨道和填充，`SliderThumb` 里的透明原生范围输入拿焦点，`SliderValue` 是读数。轨道 20、把手 28 × 20、内芯 24 × 14 个设计单位，随缩放变化、不随密度变化；控件区高一档读 `--control-xs`。区间用两个 `SliderThumb` 加 `index`，`SliderValue` 自动用短横线连接，拇指的 `min` / `max` 就是邻居的值。

- 轨道是这一族里唯一粗的一条：进度和度量条只报读数、永远从一端长满，滑块是被拖的控件，把手要坐进轨道里；颜色、胶囊圆角和刻度仍与它们同一套。轨道两端各留半个把手的透明边框（14 个设计单位），可见的轨道只画中间那段：SDK 的 `edge` 对齐把把手中心映射到这段行程上，填充按同一条可见轨道算百分比，所以把手中心与蓝条端点始终重合。
- `thumbAlignment="edge"` 让把手在 0 和 100 时留在轨道内；默认的 `center` 让把手中心对准值，两端会各伸出一半。
- 横向等距刻度用 `.slider-marks` 包住一组 `.slider-mark`。首尾刻度的中心对准把手行程两端，中间按数量均分。竖向滑块用读数表达大小。
- 读数和标签同一档（`--text-md`、500、等宽数字）；键盘焦点是把手内 1px 的一条线，不画外扩光圈。
- `orientation="vertical"` 把同一套部件竖起来：轨道 20 宽、把手 20 × 28、内芯 14 × 24，底部是最小值、`ArrowUp` 加值。列宽由容器给（手册的示例给 96），读数在上、名字在下；容器不给高度时列自己站 160，因为一根没有行程的轨道不是控件。

**字段族。** `@ui-sdk/react/field` 提供 `Field`、`FieldLabel`、`FieldControl`、`FieldDescription`、`FieldError`，以及分组的 `FieldSet` / `FieldLegend` / `FieldGroup`。手写 `.field` 的标记仍然可用，两者外观相同；区别在关联：`Field` 把标签、说明和错误绑到控件上，`data-invalid` 挂在外层时整条字段的标签、说明和边界一起变色，而不是只红一个框。

- `NumberInput`、`PasswordInput` 用 `--control-md`，`OTPInput` 的方格用 `--control-lg`，步进按钮和密码的眼睛在壳的内边距里，不额外长出一个盒子。
- 验证码的每一格是画出来的，只有一层透明原生输入持有值和选区；所以粘贴、退格和方向键仍是浏览器行为。
- `Autocomplete` 是「把选择器的弹层挂在输入框上」：字段和输入框是 `.input` 那一套，建议行的几何和 `Select` 完全一致；指针悬停和键盘所在行用 `--color-default` 的灰底，已选行只留勾号，不把灰底带出弹层。
- `Listbox` 是选择器弹层「常驻」的形态：行还是那些行，但不加外框；它在文档流里，表面由所在的卡片或面板提供，行距 4 个设计单位，指针悬停才出现灰底。
- `ColorPicker` 是一台仪器：色板、色相与透明度轨道、十六进制字段和预设方块，形状分别借自滑块、开关和复选框，没有第二套皮肤。

## 按钮与标签

按钮和触发器来自 `@ui-sdk/react/button`、`@ui-sdk/react/toggle`，分段控制来自 `@ui-sdk/react/segmented-control`；标签是 `.badge` 类名，不引入 SDK 模块。

```tsx
import { Button } from '@ui-sdk/react/button';

<Button>取消</Button>
<Button data-variant="primary">保存</Button>
<Button data-variant="ghost" data-size="sm">更多</Button>
<Button data-variant="primary" data-tone="danger">删除</Button>
<Button data-size="icon" data-variant="ghost" aria-label="新建项目">
  <PlusIcon aria-hidden="true" />
</Button>
```

- `data-variant`：默认 `secondary`，另有 `primary`、`ghost`、`danger`、`text`（无表面、无固定高度，用于正文里的动作）。
- `data-size`：默认 `md`，另有 `sm`、`lg`、`icon`、`icon-sm`。
- `data-block`：占满可用宽度。
- 视口窄于 48rem 时，独立按钮高度上调一档，表格行和分段等保持原密度。
- 小、中、大按钮按下分别缩到 `.98`、`.97`、`.96`，往返 250ms；减少动效时只改变颜色。`primary` 和 `ghost` 可配 `data-tone="danger"`，旧 `data-variant="danger"` 仍可用。
- 禁用和异步处理中来自 SDK：`:disabled`、`data-pending`、`aria-busy`。没有 `variant="loading"`。

同一套外观也用于 `dialog-trigger`、`dialog-close`、`alert-dialog-trigger`、`alert-dialog-close`、`popover-trigger`、`popover-close`、`menu-trigger`、`tooltip-trigger`、`toggle`、`toast-action`、`toast-close` 和日历翻页按钮。

```tsx
<span className="badge">草稿</span>
<span className="badge" data-tone="success">已完成</span>
<span className="badge" data-variant="outline">稳定</span>
```

- `data-variant`：默认 `secondary`，另有 `outline`、`ghost`、`solid`。
- `data-tone`：`accent`、`success`、`warning`、`danger`、`info`。
- 标签默认是胶囊，独立于通用圆角。趋势可直接组合图标和数字，涨跌的语义由业务决定。
- `.badge-dot` 直径为 6 个设计单位，标签最小高度为 `--control-xs`，默认中性底，文字表达语义。

分段控制直接用 `SegmentedControl`、`SegmentedControlItem`、`SegmentedControlIndicator`；选项高 `--control-sm`，轨道内边距 `--space-1`，`data-block` 撑满宽度，滑块变量由 SDK 写入。它的轨道、单元格和滑动胶囊与 Tabs 的 `data-variant="primary"` 是同一个选择条原语（`primitives/selection-strip.css`），差别在语义：Segmented 选一个表单值，Tabs 切换面板。

### 连续操作与快捷键

并排执行的动作放进 `.button-group`；每个按钮仍可独立聚焦，不用它代替选项组。键帽用原生 `kbd`，只展示按键，不拦截键盘事件。

```tsx
import { Button } from '@ui-sdk/react/button';

<div className="button-group" role="group" aria-label="编辑记录">
  <Button>撤销</Button>
  <Button disabled>重做</Button>
</div>
```

```tsx
<kbd className="kbd">Esc</kbd>
```

## 浮层与菜单

Popover、Tooltip、Menu、Select、Combobox、Command、Dialog 和 AlertDialog 来自同名的 `@ui-sdk/react/*` 模块；浮层表面、选项行和分隔线由 `primitives/surface.css` 统一。

```tsx
import {
  Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger,
} from '@ui-sdk/react/popover';

<Popover>
  <span className="popover-anchor" id="view-options">
    <PopoverTrigger data-variant="primary" onMouseDown={(event) => {
      if (event.button === 0 && event.currentTarget.ariaExpanded === 'true') event.preventDefault();
    }}>视图选项</PopoverTrigger>
  </span>
  <PopoverContent anchor="#view-options" side="bottom" align="start">
    <PopoverTitle>视图选项</PopoverTitle>
    <PopoverDescription>调整列表密度。</PopoverDescription>
    <PopoverClose data-variant="primary">完成</PopoverClose>
  </PopoverContent>
</Popover>
```

`.popover-anchor` 把定位和按压缩放分开：用 `anchor="#id"` 指向这个外层元素，触发按钮按下缩到 `.97` 时面板和 `--anchor-width` 都不移动。Popover、Menu 和 Select 都可以这样组合。Popover 的宽度在 240–320 个设计单位之间，并受视口限制。

Tooltip 直接用 `Tooltip`、`TooltipTrigger`、`TooltipContent`，最宽 `20rem`。气泡和其他浮层一样是表面色加 `--shadow-popup`，不是反白的一块：反白在小页面上像“掉进来的另一套主题”。四边都是 8，一行气泡高 32；强制颜色下阴影会被丢掉，所以留一条内描边把气泡和触发器分开。

```tsx
import { Menu, MenuCheckboxItem, MenuContent, MenuItem, MenuSeparator, MenuShortcut, MenuTrigger } from '@ui-sdk/react/menu';

<Menu>
  <MenuTrigger data-tone="accent">更多</MenuTrigger>
  <MenuContent align="end" sideOffset={8}>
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

菜单默认最小宽度为 220 个设计单位，窄屏按可用宽度收缩，高度受锚点可用空间约束。普通项最小高度 `--row-sm`，双行项用 `<span>标题<small>说明</small></span>`；`shortcut="mod+n"` 生成平台对应的按键提示，不注册业务快捷键。键盘高亮用 `data-highlighted`。复选和单选项默认保持菜单打开（`closeOnSelect={false}`），`MenuItemIndicator` 放在文字后面，勾会靠右对齐。`data-destructive` 使用危险色。

二级菜单用 `MenuSub` 包住 `MenuSubTrigger` 和 `MenuSubContent`：触发行还是 `menu-trigger`（`role=menuitem`，展开时带 `data-open`），子面板还是 `menu-content`（带 `data-nested`），所以行高、权重、表面和留白都跟上一层同一套，不需要第二份样式。SDK 不画箭头，行尾那个指标由你放：用 `MenuItemIcon mirror` 包一个 `ChevronRight`，主题会让它靠右、在 16 的图标盒里画 14 的箭头，并在 RTL 下翻转。键盘是右方向键进下一层，`Esc` 只退一层并把焦点还给触发行；`forced-colors` 下展开中的触发行留一条内描边，因为底色在那里会被压成 Canvas。

```tsx
<Menu>
  <MenuTrigger data-tone="accent">文件操作</MenuTrigger>
  <MenuContent side="bottom" align="start" sideOffset={8}>
    <MenuItem value="open">打开文件</MenuItem>
    <MenuSub>
      <MenuSubTrigger>
        归入项目
        <MenuItemIcon mirror><ChevronRight trigger="auto" /></MenuItemIcon>
      </MenuSubTrigger>
      <MenuSubContent>
        <MenuItem value="design-system">设计系统</MenuItem>
        <MenuItem value="archive" disabled>归档到 2026-11-12</MenuItem>
      </MenuSubContent>
    </MenuSub>
  </MenuContent>
</Menu>
```

什么时候用它：一个动作的目标属于固定的几个（项目、负责人、状态）时，把它折进第二层；目标清单是开放的要搜索时用 `Select` 或命令面板。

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

选择器触发器复用字段外框，宽 168px 起；展开时内部箭头旋转 180°。面板宽度跟随 `--anchor-width`，但不超过 320px 或视口，选项最小高度 `--row-md`，禁用项降低透明度。灰底标记指针或键盘当前所在的行，右侧勾号标记已选；已选行不带灰底。选择值通过隐藏的 `textarea` 参与表单提交。

选项多时，把 `SelectInput` 放进 `SelectContent`、把选项包进 `SelectList`：筛选框占面板顶部 12 个设计单位的边距，是 `.input-group` 加 `data-variant="secondary"` 的填充字段，列表在它下方滚动，`SelectEmpty` 在没有匹配时出现。`SelectInput` 也可以不加外壳直接写，样式相同。

```tsx
<SelectContent sideOffset={8}>
  <div className="input-group" data-variant="secondary">
    <Search aria-hidden="true" />
    <SelectInput className="input" aria-label="查找成员" placeholder="查找成员" />
  </div>
  <SelectEmpty>没有匹配的成员。</SelectEmpty>
  <SelectList>
    <SelectItem value="lin" label="林知">
      林知
      <span className="field-hint">设计系统</span>
      <SelectItemIndicator><Check aria-hidden="true" /></SelectItemIndicator>
    </SelectItem>
  </SelectList>
</SelectContent>
```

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

单选复用 `.input-group` 的字段外框；多选把 `ComboboxInput` 放进 `ComboboxChips`，输入位与标签高度均取 `--control-xs`，并用 `ComboboxChipRemove` 提供移除按钮。面板宽 220px 起、320px 止，列表最多约六行，按浮层可用高度收缩，选项行最小高度 `--row-md`。输入即筛选；选中后，值是列表里的选项，不是临时输入的文本。表单提交的是选项值，查询文本不会提交。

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

常驻的搜索框加动作列表；放进对话框就是命令面板。`.command-search` 是字段阶梯上的搜索行：桌面 36 高、14 号字，窄于 40rem 升到 40/16（否则 iOS 会放大小字号输入框）；它只画一条底部分隔线，聚焦时这条线换成强调色，强制颜色下换成行内 1px `CanvasText` 描边。条目最小高度 `--row-sm`，和菜单行同一条阶梯（动作是 400，比选择项轻一档）；`CommandShortcut` 和 `menu-shortcut` 同一配方——14/500、muted、半格字距，并按平台格式化快捷键。列表的高度上限按「六条结果 + 它们的三个分组标题」算成九行高，第七条结果才开始滚动，所以带分组的面板不会把最后一条藏在一个看不见的滚动条后面。没有结果时 `CommandEmpty` 占据列表的位置（20/12 内边距、居中、一句说明，可带一个清除查询的按钮），有结果时不占高度。第一条默认就高亮，回车执行它。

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

对话框垂直居中，默认宽 448 个设计单位（HeroUI 的 `md`），内边距 `--space-6`；标题 16/500、说明 14 次要色，两者与回答之间是 8 再 20，回答间距 `--space-2`。需要明确回答时用 `AlertDialog`：点击遮罩不会关闭，Esc 关闭并把焦点还给触发按钮。`AlertDialogClose` 的 `action` 会在关闭前运行，返回 Promise 时按钮保持处理中状态。

正文可能长过一屏时放进 `.dialog-body`（并给 `tabIndex={0}`，键盘才能滚）：只有中间那段滚动，标题和两个回答留在原处，对话框自己不再滚。要在一页里静态展示打开的样子，用 `DialogContent inline` 配 `modal={false}` 与 `initialFocus="none"`：它不进顶层、不锁页面、不抢焦点，所以预览就是真的那个对话框。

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

**导航类浮层。**

- `NavigationMenu` 是一行触发器加一块共享面板：触发器读 `--control-md`，面板最小 `200` 个设计单位、最大 560，当前页或展开项用 2px 底边线标记，面板切换时两个面板叠放在同一个网格里，所以高度变化不推着页面动。面板表面与 Menubar、Menu 共用 `primitives/surface.css`。
- `Menubar` 是一条工具栏形状的菜单座，里面的触发器和下拉沿用菜单族的面板与行；两条菜单栏的触发器墨色、hover/open 和焦点线在 `primitives/menu-bar.css` 里共用。
- `HoverCard` 用指针停留打开、键盘聚焦也能开：浮层是标准表面，触发器是一段行内链接，只在悬停、聚焦或展开时加下划线。

## 数据展示

头像和进度来自 `@ui-sdk/react/avatar`、`@ui-sdk/react/progress`；表格是原生 `<table>` 加 `.table-frame`、`.table` 类名，不引入 SDK 模块。

**其余展示部件。**

- `Meter` 回答「现在是多少」，`Progress` 回答「做到哪一步」。阈值不在组件里：调用方按自己的规则给 `data-tone="warning"` 或 `data-tone="danger"`。
- 环形进度跟参照同一组直径：`data-size="sm|md|lg"` 是 20 / 28 / 36，不写就是 36；环带是直径的十分之一。块里的仪表盘要在环心放读数，就把 `<span className="progress-ring-text" aria-hidden="true">72%</span>` 放进 `ProgressTrack`（轨道自己画环带，所以不会把字遮掉），并可用 `--progress-size` 把环放大到需要的尺寸。
- `Rating` 的星用 `--icon-lg`，只读状态写 `data-readonly`，不靠灰色暗示。
- `Timeline` 是一条 `--color-line` 竖线加压在它上面的圆点；线穿过每个条目的内边距，所以条目之间没有断口。竖轨的线宽、列间距和项底距与纵向 Stepper 共用 `primitives/rail.css`；圆点是事件，编号圆是步骤，两种标记各自保留。
- `Waterfall` 是表格形状的耗时条：整段淡色表示等待，实心尾巴是自己的时间，时间和量都用等宽数字。
- `ImageCropper` 的视口是页面上唯一的下沉面，裁剪框是一条强调色线加遮罩（遮罩不是阴影）；旋转、翻转和缩放是工具条上的小控件。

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

头像默认 40 个设计单位，`data-size` 支持 `xs`（紧凑行 24）、`sm`（32）和 `lg`（48），随缩放变化，不随密度变化；`.avatar-group` 让同组头像叠放，并用画布色描边隔开。进度轨道 8 个设计单位，`data-complete` 时自动换成成功色。

任务用 Progress，容量用 Meter。进度环与加载圈共享同一结构：传入数值表示确定的进度，省略值或传 null 表示未知进度。没有可见标签时提供名称。

```tsx
import { Progress, ProgressTrack, ProgressIndicator } from '@ui-sdk/react/progress';

<Progress data-shape="circle" value={72} aria-label="预览构建">
  <ProgressTrack><ProgressIndicator /></ProgressTrack>
</Progress>
```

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

- 表头 `--row-sm`，行高默认 `--row-lg`；`data-density="compact"` 收紧到 `--row-xs`。中性外壳内表体共用四角，单元格左右内边距 `--space-4`，勾选列与第一列共用同一条 16 的内边距。
- 选中行读取 `--color-table-selection`，默认为中性灰。给单张表加 `data-selection="accent"` 可以使用主题选中色。强制颜色模式通过行内描边标明选择。
- `data-sticky` 让表头吸附在 `.table-frame` 的滚动区域顶部；需要给容器高度或放在页面滚动位置才会出现滚动。
- 勾选行内的 `.checkbox` 会自动高亮整行（`:has()`）；没有复选框时也可以用 `data-selected="true"` 标记当前行。
- `.table-check`、`.table-num`、`.table-actions` 分别处理选择列、数字列和行操作列；数字列右对齐并使用等宽数字。
- 表头没有自定义排序行为；需要排序时把按钮放进 `<th>`，行为仍由调用方提供。

## 导航与分页

标签页、分页、折叠和独立展开区域来自 `@ui-sdk/react/tabs`、`@ui-sdk/react/pagination`、`@ui-sdk/react/accordion`、`@ui-sdk/react/collapsible`。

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

标签页高 `--control-sm`，底部主题色指示条 2px；长标签集在窄屏横向滚动，隐藏滚动条但保留触摸滑动。方向键、`data-selected` 和面板切换由 SDK 管理。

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

页码和上/下一步使用 `--control-sm` 高度的圆形按钮，长页码自然延伸；当前页用 `--color-current` 与正文色。两端的步骤保持可聚焦，只加 `data-disabled` 和 `--opacity-disabled` 透明度；页数、`siblings` 和 `boundaries` 由 SDK 计算。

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

折叠条目的标题内边距为 `--space-4`，标题是真实按钮；展开时箭头旋转 180°。默认单项展开，`collapsible` 允许再次收起。

独立的展开区域直接用 `Collapsible`（从 `@ui-sdk/react/collapsible` 导入），与 Accordion 共用标题行和 SDK 实测高度动效：

```tsx
<Collapsible>
  <CollapsibleTrigger>显示高级选项<ChevronDown aria-hidden="true" /></CollapsibleTrigger>
  <CollapsiblePanel>…</CollapsiblePanel>
</Collapsible>
```

默认用向下的箭头；侧栏里可加 `data-disclosure-icon="side"`，收起时朝向行尾，展开时朝下。

路径导航不需要额外的 React 组件。用 `.breadcrumbs` 排列上级链接、装饰性图标和当前位置；放进栏顶时沿用 `.navbar-path-parent` 和 `.navbar-page` 收窄长文本。

```tsx
import { ChevronRight } from 'kubai-icons-react/line';

<nav className="breadcrumbs" aria-label="当前位置">
  <a href="/projects">项目</a>
  <ChevronRight trigger="auto" />
  <span aria-current="page">设计系统</span>
</nav>
```

## 反馈

Toast 来自 `@ui-sdk/react/toast`；提示条和空状态是 `compositions/` 里的类名，不引入 SDK 模块。

一张通知是 460 宽（窄于约 492 时由视口决定），上下 12、左右 16，内部按「类型标记 — 消息 — 操作」三栏排；窄于 48rem 时操作落到消息下面，消息就不必按一个字一行去折。类型标记占参照里图标的 24 槽位，所以标题在两边的缩进相同；本库不发图标集，标记是一颗 6 的点，靠给槽位留透明内边距把它放到图标中心，强制颜色下改画 `CanvasText`，否则那个槽位会是一圈 24 的边框。后面的卡片按索引缩小 5%（是形状，不是动效），键盘焦点用 1px 内描边。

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

- 区域在应用根部放一次，`side` 和 `align` 决定贴边位置。要把消息保留在通知历史里，用 `<div className="toast-copy" data-type="success"><strong>设置已保存</strong><p>工作区设置已同步。</p></div>`。
- 类型通过 `data-type` 暴露为左侧 6px 圆点（`success`、`info`、`warning`、`error`、`loading`），标题和说明保持中性文字色。
- 堆叠、悬停或聚焦暂停、Escape、划动关闭和屏幕阅读器播报都由 SDK 负责；默认最多同时显示 3 条。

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

空状态使用 `--icon-lg` 图标，不另加装饰框；说明文字最宽 38ch；居中的内容给出原因和下一步操作。

## 布局与分栏

可拖拽分栏来自 `@ui-sdk/react/resizable`，分栏动效来自 `snowdrop-ui/resizable-sidebar`；面板、设置行和工具栏是本包 `compositions/` 的类名。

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

`.panel` 把标题、内容和底部操作分成三段，适合项目概览、设置表单和详情摘要。`.settings-list` 在相邻行之间加分隔线；`.settings-row` 单独使用时没有分隔线，可直接放进 `.panel-body`。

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

大小限制、拖拽阈值、方向键、Enter 折叠/恢复和 Escape 取消都由 SDK 管理；分隔线视觉上只有 1px，保留 SDK 的指针和触屏命中区。动效是可选的：宽度随指针即时变化，只在进入或退出 0 宽度时过渡，动画期间裁切内容。使用不带 `defaultSize` 的主区吸收剩余空间；`onLayoutCommit` 可用于保存偏好。右侧栏在面板上加 `data-resizable-sidebar-edge="end"`，使内容固定在行尾并从靠近分隔线的一侧裁切。窄屏何时换成抽屉由应用决定。

- `.toolbar-region` + `.toolbar` + `.toolbar-group`：把图标按钮、分段控制和浮层放在一起。`toolbar-group` 内的控件不会被换行拆开，把 `.toolbar-separator` 放在相邻组的边缘，让竖线随组一起换行。外层 `.toolbar-region` 在自身不超过 380px 时隐藏分隔线，即使视口很宽也生效。`data-block` 撑满可用宽度，`.toolbar-spacer` 把后面的主操作推到右侧。分隔线高 `calc(18 * var(--ui-unit))`。

**其余结构部件。**

- `Drawer` 的遮罩颜色归样式，`data-slot` 的位置和尺寸归 SDK。抽屉是对话框的一种摆法：`side` 为 `start`/`end` 时是贴边的整高抽屉（≥48rem 384 宽、窄屏 320，朝页面的那条边不收角），`bottom`/`top` 是带圆角的纵向抽屉。头是一行：标题 16/500 over 24，关闭钮是 24 的实心圆盘（低于 48rem 升到 36）。内容超过一屏时把中间那段放进 `.drawer-body`，只有它滚，标题和 `.drawer-actions` 留在原处；它需要 `tabIndex={0}` 才能从键盘滚动。改一小块、可以中途收回的场景用它，必须回答的问题用对话框。
- `Tree` 的缩进只有一个 `calc()`：SDK 把层级写成 `--tree-level`，行高统一读 `--row-*`，所以第三层和第一层的行高一样。
- `FileInput` 的投递区是字段形状的虚线框，文件名和大小各自一行，过长的名字换行而不是截断。
- `Carousel` 在文档里是一张卡片而不是满屏主图：舞台固定宽高比，页码与箭头在同一行，不动画高度。
- `ScrollArea` 不接管滚动：浏览器仍然是滚动者（滚轮、键盘、页内查找都不过这里），样式只画一根细滚动条。SDK 会给出 `data-at-y-start` / `data-at-y-end`，哪一侧还有内容就在那一侧做淡出；强制颜色下这个遮罩关掉，因为那时内容被遮住不是提示而是丢失。
- `Separator` 是一条线、两个方向、没有外边距：空白属于两侧的块，不属于线。

### 表面与加载占位

只需区分背景层级时用 `.surface`，它不增加间距或裁切。次级表面的字段会获得独立填充。需要分区和操作时用 `.panel`。加载时用空的 `.skeleton` 占位，状态信息放在忙碌区域之外，不要用骨架遮住仍可聚焦的真实控件。

```tsx
<section className="surface" data-variant="secondary">
  <span role="status">正在载入发布摘要</span>
  <div className="panel-body" aria-busy="true">
    <span className="skeleton" aria-hidden="true" />
  </div>
</section>
```

## 模板与组合

预制块是**可复制的源码**，不在 npm 包里（包仍然只发 `styles/`）。每个块是一个自包含的 `.tsx` 文件：`templates/blocks/<id>.tsx`，只 import `@ui-sdk/react/*`、`react` 和图标，状态写在文件里。它需要的结构样式发布在 `styles/compositions/<id>.css`，所以复制这一个文件过去就能用。

| 块 | 它解决什么 |
| --- | --- |
| `app-shell` | 侧栏、栅顶、内容区、可选侧面板；内容区自己滚 |
| `navbar` | 页头：面包屑、搜索入口、主操作、头像菜单 |
| `sidebar` | 分组的导航条目，可只留图标 |
| `kpi` | 一个数字：值、环比、迷你图、可选进度 |
| `widget` | 带标题和页脚的面板，三态：有数据 / 骨架 / 空 |
| `charts` | 柱、折、环三种小图表，带图例和摘要 |
| `list-view` | 工具条 + 行 + 选中态 + 空态 |
| `kanban` | 四列看板，列内滚动 |
| `item-cards` | 网格卡片：媒体、标题、元信息、操作 |
| `stepper` | 横向或纵向的步骤条，带错误态 |
| `settings` | 设置行 + 分节导航 + 有改动才出现的保存条 |
| `action-bar` | 选中多行后浮在底部的操作条 |
| `file-tree` | 展开的文件树，当前项标记，行尾菜单 |
| `chat` | 会话：同一个人连发的几条算一段，日期一条线，引用带出处，输入区 ⌘↵ 发送 |
| `agenda` | 一周或一天的时间网格：按开始时间和时长安放日程，重叠并排、全天事件、当前时间线 |

在块页面切到「代码」即可复制完整的模板文件。右侧参数用于试用不同的调用方式。块的类名是 `.<块名>` 与 `.<块名>-部位`，尺寸只读 token，变体用 props 和 `data-*`，只改结构或密度，不换颜色。

安排发布窗口、找出会议冲突时，用日程块。复制 [agenda.tsx](../templates/blocks/agenda.tsx) 到项目，用 `view="week"` 看跨天安排，用 `view="day"` 看同一天的重叠会议。

```tsx
import { useState } from 'react';
import Agenda, { week } from './agenda';

export default function Schedule() {
  const [events, setEvents] = useState(week);
  return <Agenda date="2026-11-12" events={events} onEventsChange={setEvents} />;
}
```

传入 `defaultEvents` 可以让块自行保存本次编辑，传入 `events` 和 `onEventsChange` 可以在父组件接收完整日程。单独传 `events` 时只读，`onOpenEvent` 可接管已有日程的打开操作。

新建或打开一条日程可以修改日期、全天状态和时间，删除需要再次确认。工作时间为 08:00 至 18:00。桌面拖动按 15 分钟吸附并保留时长，键盘和触屏可在对话框精确修改。全天事件排在顶部，同时段会议按列并排，窄屏可沿日期横向滚动。

会话（`templates/blocks/chat.tsx`）按工作线程排版，不画气泡：同一个人连发的几条合成一段，只有一个头像和一次名字，后来几句对齐正文列；跨天的第一条前面是一条日期线（`2026-11-12 周四`），未读处的线用品牌色。引用不是卡片，是一条 2px 的边线加「谁：哪一句」的一行摘要，超过一行截断，输入区的待发送引用是同一个形状——所以引用和正文一眼能分开，又不占一张卡的高度。附件是一行：32 的图标块、文件名、`CSV · 48 KB · 33,120 次调用` 和下载按钮。每一段行尾的两个操作（引用、更多菜单）平时收起，指针落在这一段或键盘进来时才出现；面板窄于 480 时引用让位，只留更多。`variant="compact"` 去掉头像、正文降到 12px，给侧栏用。正文列固定 420，面板最宽 600——再宽就只是多出空白，行尾的操作会漂到离字很远的地方。发送是数据变化：草稿变成下一条消息、带上待发送的引用、清空输入区和引用条。

组合类名的固定结构：

- `.toolbar-region` + `.toolbar` + `.toolbar-group`：图标按钮、分段控制和浮层共用一行。
- `.panel` + `.panel-head` + `.panel-body` + `.panel-footer`：三段式容器，头部放标题和操作，底栏放保存或确认。
- `.settings-list` + `.settings-row` + `.settings-copy`：设置行的标签在左、控件在右，列表模式自动加分隔线。
- `.notice` + `.notice-icon` + `.notice-body`：页面内的持久提示，用 `data-tone` 选择语义色。
- `.empty-state` + `.empty-state-icon`/`-title`/`-description`/`-actions`：居中的空状态，给出原因和下一步。
- `.command-search`：命令面板的字段级搜索行（桌面 36/14，窄于 40rem 40/16），和 SDK 的 `CommandInput` 搭配。
- `.input-group`：图标、输入框和清除按钮共用一层边界。
- `.avatar-group`：同组头像叠放，保留回退和边界。

## 状态矩阵

状态属性由下面各章对应的 SDK 模块产生；`样式` 表示主题层自己生成的外观。

| 部件分类 | disabled | pending(aria-busy) | invalid(aria-invalid) | readonly | 键盘高亮 | 深色主题 |
| --- | --- | --- | --- | --- | --- | --- |
| 表单字段 | SDK | — | SDK | SDK | — | 样式 |
| 复选、单选与开关 | SDK | — | — | SDK | — | 样式 |
| 按钮与触发器 | SDK | SDK | — | — | — | 样式 |
| 分段控制 | SDK | — | — | — | — | 样式 |
| 菜单、选择与命令 | SDK | SDK | — | — | SDK | 样式 |
| 浮层与对话框 | — | — | — | — | — | 样式 |
| 标签页与分页 | SDK | — | — | — | — | 样式 |
| 折叠 | SDK | — | — | — | — | 样式 |
| 滑块 | SDK | — | — | — | — | 样式 |
| 表格、头像与进度 | — | — | — | — | — | 样式 |
| 通知、提示条与空状态 | — | — | — | — | — | 样式 |
| 布局、工具栏与模板 | — | — | — | — | — | 样式 |
