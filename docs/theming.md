# 主题与皮肤

默认跟随系统配色。在 `<html data-ui>` 上加 `data-theme="dark"` 或 `data-theme="light"` 可固定配色。移除 `data-theme` 即可恢复跟随系统。

## 皮肤

默认外观扁平，框架边线透明。要给面板加描边、给普通按钮加浅阴影，在主题之后导入 Soft 皮肤。主按钮仍用强调色。

```css
@import 'snowdrop-ui/styles.css';
@import 'snowdrop-ui/skins/soft.css';
```

皮肤只覆盖变量。也可以用[皮肤工坊](https://fangtimmy.github.io/snowdrop-ui/skins)生成自己的样式表。

## 自定义变量

`styles.css` 已包含 `snowdrop-ui/tokens.css`。在主题和可选皮肤之后写 `:root`。`light-dark()` 的两个值依次用于浅色和深色。

```css
:root {
  --color-accent: oklch(0.6 0.13 150);
  --radius-control: 4px;
}
```

| 变量 | 影响范围 |
| --- | --- |
| `--color-table-selection` | 表格选中行的背景，默认取 `--color-current-neutral`。表格上的 `data-selection="accent"` 直接读取 `--color-selection`。 |
| `--color-frame` | 面板、工具栏、表格、命令面板、内联日历等的外框。不影响分隔线、浮层外框或明确要求描边的变体。 |
| `--color-overlay-line` | 菜单、选择器、Popover、对话框、Toast 等的外框。默认透明，靠阴影区分层级；如需描边，可单独设置。 |
| `--color-accent`、`--color-accent-solid`、`--color-accent-text` | 选中标记、白字实底、浅底或深底上的强调文字。后两者从第一项派生；自定义实底时一并检查 `--color-on-accent`。 |
| `--color-segmented-line`、`--color-segmented-selected`、`--color-segmented-selected-hover` | 分段控件的边线、已选块底色和已选块的悬停底色。 |
| `--color-button-fill`、`--color-button-line` | 普通按钮及沿用普通按钮样式的触发器；悬停可独立覆盖 `--color-button-fill-hover`、`--color-button-line-hover`。主按钮、危险和幽灵变体保留原有语义。 |
| `--color-field-fill`、`--color-field-line` | 原生及 SDK 文本字段、组合输入和分段日期时间；对应的 `-hover` 变量只改悬停。编辑时填充变为 `--color-field-editing`，预留的 2px 边界着色，错误优先。 |
| `--color-switch-track`、`--color-switch-track-hover` | 未开启开关的轨道，与复选框、单选框和输入边线独立；开启状态仍用强调色。 |
| `--shadow-small`、`--shadow-overlay` | 分别控制日常浅阴影与浮层深度。 |
| `--shadow-button-solid` | 主操作、危险操作共用的阴影，默认关闭。 |

全部变量的当前值见 [Token 参考](reference.md#token)。

## 尺寸与圆角

密度只调留白，缩放同时影响文字、图标和几何，通用圆角不改变复选框、单选框和开关的识别形态。下面的设置会收紧行距但放大字号，按钮改为跟随控件圆角，侧栏与选中行都用中性色。

```css
:root {
  --ui-scale: 1.05;
  --ui-density: .8;
  --ui-roundness: .75;
  --radius-button: var(--radius-control);
  --radius-checkbox: calc(3 * var(--ui-unit));
  --color-table-selection: var(--color-current-neutral);
}
```

默认按钮为胶囊，复选框圆角为 4 个设计单位，上限为 5。当前导航读 `--color-current`，表格选中行独立读 `--color-table-selection`。局部调整基础参数时，在该元素上加 `data-ui-theme` 重新计算派生变量；可用 `data-ui-theme="dark"` 或 `"light"` 指定配色。这个边界会按默认公式重算派生值，直接覆盖的派生角色需在边界上再声明。Portal 若挂到区域外不会继承局部值，请选择同主题挂载点。

工坊按已加载的皮肤初始化，柔和皮肤默认开启面板描边和浅阴影，浮层描边可单独开关。左侧面板可以选预设，调颜色、字体、圆角和密度。锁住满意的参数，再用「随机皮肤」探索组合。按住顶栏的眼睛图标可临时查看初始皮肤。

拖动组件墙的空白处平移，双击卡片空白处聚焦，按住 Ctrl 或 ⌘ 滚动缩放。键盘聚焦画布时，用方向键平移、加减键缩放、Home 键复位。将鼠标移到卡片上或轻触卡片空白处，可收藏或查看源码。「换一批」只改变排列。

顶栏可切换工作台、看板、日程、会话和设置。「对照」按组件家族展示示例，点击标题进入组件页。草稿自动保存在当前浏览器，刷新后可以继续编辑。点击「恢复默认」清除当前皮肤的草稿。

用「分享皮肤」复制当前参数与场景的链接。点击「获取代码」复制 CSS 或下载 `skin.css`，放到主题和所选基础皮肤之后。默认导出修改过的变量，勾选「包含默认值」可查看全部工坊参数。

更多角色见 [设计规则](https://github.com/fangtimmy/snowdrop-ui/blob/main/docs/design-rules.md)。
