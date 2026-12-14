# 主题与皮肤

外观由两层决定：**皮肤**换掉整组默认值，**变量**微调单处颜色或阴影。两层都是样式表，没有运行时状态。

## 皮肤

默认外观是扁平的：层次只靠填充色区分，框架边线透明；输入状态边框、拖拽分隔线和浮层层次仍然保留。

其他外观是只声明变量的皮肤文件，在基础样式之后导入：

```css
@import 'snowdrop-ui/styles.css';
@import 'snowdrop-ui/skins/soft.css';
```

| 皮肤 | 外观 |
| --- | --- |
| 默认（扁平） | 透明框架、灰度填充、无日常阴影 |
| `skins/soft.css` | 面板、工具栏和表格带描边；按钮与字段用表面色，阴影轻微 |

皮肤不做运行时切换：换皮肤就是换一张样式表，浅色和深色仍由 `data-theme` 或系统配色控制。想自己造一套，用[皮肤工坊](https://fangtimmy.github.io/snowdrop-ui/skins)。

## 自定义变量

公开变量全部在 `snowdrop-ui/tokens.css`，在 `snowdrop-ui/styles.css` 之后覆盖：

```css
@import 'snowdrop-ui/styles.css';

:root {
  --color-accent: oklch(0.58 0.16 150);
  --radius-control: 4px;
}
```

| 变量 | 影响范围 |
| --- | --- |
| `--color-frame` | 面板、工具栏、表格、命令面板、内联日历等的外框。不影响分隔线、浮层外框或明确要求描边的变体。 |
| `--color-overlay-line` | 菜单、选择器、Popover、对话框、Toast 等的外框。默认透明，靠阴影区分层级；如需描边，可单独设置。 |
| `--color-segmented-line`、`--color-segmented-selected`、`--color-segmented-selected-hover` | 分段控件的边线、已选块底色和已选块的悬停底色。 |
| `--color-button-fill`、`--color-button-line` | 普通按钮及沿用普通按钮样式的触发器；悬停可独立覆盖 `--color-button-fill-hover`、`--color-button-line-hover`。主按钮、危险和幽灵变体保留原有语义。 |
| `--color-field-fill`、`--color-field-line` | 原生及 SDK 文本字段、组合输入和分段日期时间；对应的 `-hover` 变量只改悬停。编辑和错误状态仍用原有 1px 边框着色。 |
| `--color-switch-track`、`--color-switch-track-hover` | 未开启开关的轨道，与复选框、单选框和输入边线独立；开启状态仍用强调色。 |
| `--shadow-small`、`--shadow-overlay` | 分别控制日常浅阴影与浮层深度。 |
| `--shadow-button-solid` | 着色按钮（主操作、危险操作）共用的底部内嵌细线，与普通按钮阴影独立。 |

全部变量的当前值见 [Token 参考](reference.md)。

## 尺寸与圆角

控件高度、圆角和字号是档位制：改 token 会同时改变所有用到该档位的部件。当前值和档位用途见 [设计规则](https://github.com/fangtimmy/snowdrop-ui/blob/main/docs/design-rules.md#3-尺寸与节奏)。
