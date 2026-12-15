# 样式参考

> 这一页的每个值都从 `styles/` 直接读出，不是手写的：改 token 就改这里。

## 皮肤

默认外观没有单独的文件，它写在 `styles/tokens.css` 里：其他皮肤只覆盖其中一部分变量。导入顺序见[主题与皮肤](theming.md)。

| 文件 | 覆盖的变量 |
| --- | --- |
| `snowdrop-ui/skins/soft.css` | `--color-canvas`、`--color-surface`、`--color-subtle`、`--color-hover`、`--color-pressed`、`--color-sunken`、`--color-frame`、`--color-button-fill`、`--color-button-fill-hover`、`--color-button-line`、`--color-button-line-hover`、`--color-field-fill`、`--color-field-fill-hover`、`--color-field-line`、`--color-field-line-hover`、`--color-switch-track`、`--color-switch-track-hover`、`--shadow-small` |

## Token

浅色与深色同时给出的变量随系统配色切换；只有一列的变量与配色无关。

| 变量 | 浅色或固定值 | 深色 |
| --- | --- | --- |
| `--color-canvas` | `oklch(0.978 0.0015 265)` | `oklch(0.163 0.004 265)` |
| `--color-surface` | `oklch(1 0 0)` | `oklch(0.215 0.005 265)` |
| `--color-subtle` | `color-mix(in srgb, oklch(0.245 0.004 265) 7%, transparent)` | `color-mix(in srgb, oklch(0.955 0.003 265) 5%, transparent)` |
| `--color-hover` | `color-mix(in srgb, oklch(0.245 0.004 265) 10%, transparent)` | `color-mix(in srgb, oklch(0.955 0.003 265) 8%, transparent)` |
| `--color-pressed` | `color-mix(in srgb, oklch(0.245 0.004 265) 14%, transparent)` | `color-mix(in srgb, oklch(0.955 0.003 265) 12%, transparent)` |
| `--color-sunken` | `oklch(0.962 0.002 265)` | `oklch(0.148 0.004 265)` |
| `--color-line` | `oklch(0.912 0.004 265)` | `oklch(0.288 0.005 265)` |
| `--color-control-line` | `oklch(0.868 0.005 265)` | `oklch(0.345 0.006 265)` |
| `--color-control-line-hover` | `color-mix(in srgb, var(--color-control-line) 66%, var(--color-icon))` | — |
| `--color-divider` | `oklch(0.952 0.003 265)` | `oklch(0.242 0.005 265)` |
| `--color-text` | `oklch(0.245 0.004 265)` | `oklch(0.955 0.003 265)` |
| `--color-muted` | `oklch(0.49 0.007 265)` | `oklch(0.735 0.007 265)` |
| `--color-faint` | `oklch(0.54 0.007 265)` | `oklch(0.68 0.007 265)` |
| `--color-icon` | `oklch(0.60 0.007 265)` | `oklch(0.64 0.007 265)` |
| `--color-inverse` | `oklch(1 0 0)` | `oklch(0.16 0.004 265)` |
| `--color-frame` | `transparent` | — |
| `--color-overlay-line` | `transparent` | — |
| `--color-segmented-line` | `transparent` | — |
| `--color-segmented-selected` | `oklch(1 0 0)` | `oklch(0.325 0.006 265)` |
| `--color-segmented-selected-hover` | `color-mix(in srgb, var(--color-segmented-selected) 80%, var(--color-hover))` | — |
| `--color-button-fill` | `oklch(0.955 0.002 265)` | `oklch(0.246 0.005 265)` |
| `--color-button-fill-hover` | `oklch(0.932 0.003 265)` | `oklch(0.278 0.006 265)` |
| `--color-button-line` | `transparent` | — |
| `--color-button-line-hover` | `transparent` | — |
| `--color-field-fill` | `var(--color-surface)` | — |
| `--color-field-fill-hover` | `oklch(0.966 0.002 265)` | `oklch(0.235 0.005 265)` |
| `--color-field-line` | `var(--color-control-line)` | — |
| `--color-field-line-hover` | `var(--color-control-line-hover)` | — |
| `--color-switch-track` | `oklch(0.888 0.005 265)` | `oklch(0.42 0.006 265)` |
| `--color-switch-track-hover` | `oklch(0.84 0.006 265)` | `oklch(0.47 0.007 265)` |
| `--color-accent` | `oklch(0.55 0.185 262)` | `oklch(0.74 0.14 262)` |
| `--color-accent-text` | `var(--color-accent)` | — |
| `--color-on-accent` | `oklch(1 0 0)` | `oklch(0.17 0.02 262)` |
| `--color-accent-hover` | `color-mix(in srgb, var(--color-accent) 88%, var(--color-text))` | — |
| `--color-accent-active` | `color-mix(in srgb, var(--color-accent) 78%, var(--color-text))` | — |
| `--color-accent-soft` | `color-mix(in srgb, var(--color-accent) 10%, transparent)` | — |
| `--color-accent-line` | `color-mix(in srgb, var(--color-accent) 38%, transparent)` | — |
| `--color-focus-line` | `color-mix(in srgb, var(--color-accent) 62%, transparent)` | — |
| `--color-success` | `oklch(0.49 0.12 158)` | `oklch(0.74 0.13 158)` |
| `--color-warning` | `oklch(0.51 0.12 75)` | `oklch(0.80 0.12 78)` |
| `--color-danger` | `oklch(0.53 0.18 27)` | `oklch(0.72 0.15 27)` |
| `--color-on-danger` | `oklch(1 0 0)` | `oklch(0.18 0.03 27)` |
| `--color-info` | `oklch(0.51 0.13 255)` | `oklch(0.75 0.11 255)` |
| `--color-success-soft` | `color-mix(in srgb, var(--color-success) 11%, transparent)` | — |
| `--color-warning-soft` | `color-mix(in srgb, var(--color-warning) 12%, transparent)` | — |
| `--color-danger-soft` | `color-mix(in srgb, var(--color-danger) 10%, transparent)` | — |
| `--color-info-soft` | `color-mix(in srgb, var(--color-info) 10%, transparent)` | — |
| `--color-overlay` | `oklch(0.18 0.01 265 / .28)` | `oklch(0 0 0 / .55)` |
| `--shadow-small` | `none` | — |
| `--shadow-button-solid` | `inset 0 -1px 0 rgb(0 0 0 / .12)` | — |
| `--shadow-thumb` | `0 1px 2px rgb(0 0 0 / .25)` | — |
| `--shadow-overlay` | `0 12px 32px -8px light-dark(oklch(0.18 0.01 265 / .16), rgb(0 0 0 / .6)), 0 2px 6px -2px light-dark(oklch(0.18 0.01 265 / .06), transparent)` | — |
| `--shadow-tooltip` | `0 4px 12px -4px rgb(0 0 0 / .35)` | — |
| `--font-sans` | `'Geist Variable', 'Geist', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans CJK SC', 'Source Han Sans SC', 'Microsoft YaHei', Arial, sans-serif` | — |
| `--font-mono` | `'Geist Mono Variable', 'Geist Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | — |
| `--text-xs` | `0.75rem` | — |
| `--text-sm` | `0.8125rem` | — |
| `--text-md` | `0.875rem` | — |
| `--text-lg` | `1rem` | — |
| `--text-xl` | `1.1875rem` | — |
| `--text-2xl` | `1.4375rem` | — |
| `--text-3xl` | `1.8125rem` | — |
| `--leading` | `1.45` | — |
| `--space-1` | `0.25rem` | — |
| `--space-2` | `0.5rem` | — |
| `--space-3` | `0.75rem` | — |
| `--space-4` | `1rem` | — |
| `--space-5` | `1.25rem` | — |
| `--space-6` | `1.5rem` | — |
| `--space-8` | `2rem` | — |
| `--space-10` | `2.5rem` | — |
| `--space-12` | `3rem` | — |
| `--radius-xs` | `4px` | — |
| `--radius-control` | `6px` | — |
| `--radius-panel` | `8px` | — |
| `--radius-overlay` | `12px` | — |
| `--radius-dialog` | `14px` | — |
| `--radius-pill` | `999px` | — |
| `--control-xs` | `24px` | — |
| `--control-sm` | `28px` | — |
| `--control-md` | `32px` | — |
| `--control-lg` | `36px` | — |
| `--row-xs` | `30px` | — |
| `--row-sm` | `32px` | — |
| `--row-md` | `34px` | — |
| `--row-lg` | `38px` | — |
| `--icon-sm` | `14px` | — |
| `--icon-md` | `16px` | — |
| `--icon-lg` | `20px` | — |
| `--opacity-disabled` | `0.45` | — |
| `--motion-press` | `75ms` | — |
| `--motion-fast` | `140ms` | — |
| `--motion-base` | `180ms` | — |
| `--motion-slow` | `320ms` | — |
| `--motion-ease` | `cubic-bezier(0.23, 1, 0.32, 1)` | — |
| `--motion-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | — |
| `--z-overlay` | `50` | — |
| `--z-tooltip` | `60` | — |
| `--z-backdrop` | `70` | — |
| `--z-dialog` | `71` | — |

## 公开类

可以写在标记里的类名；组件其余内部类名不属于对外接口。

| 类名 | 定义位置 |
| --- | --- |
| `.avatar-group` | `components/avatar.css` |
| `.badge` | `components/badge.css` |
| `.badge-dot` | `components/badge.css` |
| `.input-action` | `components/button.css`、`components/fields.css` |
| `.calendar-head` | `components/calendar.css` |
| `.choice` | `components/choices.css` |
| `.choice-stack` | `components/choices.css` |
| `.choice-hint` | `components/choices.css` |
| `.checkbox` | `components/choices.css`、`components/table.css` |
| `.radio` | `components/choices.css` |
| `.switch` | `components/choices.css` |
| `.command-search` | `components/command.css` |
| `.dialog-actions` | `components/dialog.css` |
| `.field` | `components/fields.css` |
| `.field-label` | `components/fields.css` |
| `.field-hint` | `components/fields.css` |
| `.field-error` | `components/fields.css` |
| `.field-row` | `components/fields.css` |
| `.input` | `components/fields.css` |
| `.textarea` | `components/fields.css` |
| `.input-group` | `components/fields.css` |
| `.input-addon` | `components/fields.css` |
| `.popover-anchor` | `components/popover.css` |
| `.table-frame` | `components/table.css` |
| `.table` | `components/table.css` |
| `.table-check` | `components/table.css` |
| `.table-num` | `components/table.css` |
| `.table-actions` | `components/table.css` |
| `.toast-copy` | `components/toast.css` |
| `.empty-state` | `compositions/empty-state.css` |
| `.empty-state-icon` | `compositions/empty-state.css` |
| `.empty-state-title` | `compositions/empty-state.css` |
| `.empty-state-description` | `compositions/empty-state.css` |
| `.empty-state-actions` | `compositions/empty-state.css` |
| `.notice` | `compositions/notice.css` |
| `.notice-icon` | `compositions/notice.css` |
| `.notice-body` | `compositions/notice.css` |
| `.notice-title` | `compositions/notice.css` |
| `.notice-description` | `compositions/notice.css` |
| `.panel` | `compositions/panel.css` |
| `.panel-head` | `compositions/panel.css` |
| `.panel-title` | `compositions/panel.css` |
| `.panel-description` | `compositions/panel.css` |
| `.panel-actions` | `compositions/panel.css` |
| `.panel-body` | `compositions/panel.css` |
| `.panel-footer` | `compositions/panel.css` |
| `.settings-row` | `compositions/panel.css` |
| `.settings-copy` | `compositions/panel.css` |
| `.settings-list` | `compositions/panel.css` |
| `.resizable-sidebar` | `compositions/resizable-sidebar.css` |
| `.resizable-sidebar-content` | `compositions/resizable-sidebar.css` |
| `.toolbar-region` | `compositions/toolbar.css` |
| `.toolbar` | `compositions/toolbar.css` |
| `.toolbar-group` | `compositions/toolbar.css` |
| `.toolbar-separator` | `compositions/toolbar.css` |
| `.toolbar-spacer` | `compositions/toolbar.css` |

## data 属性

除 `data-slot` 外，样式会读取的属性及其取值；`（存在即可）` 表示只看属性在不在。根元素始终需要 `data-ui`，浅深色由根上的 `data-theme` 控制。

| 属性 | 取值 | 定义位置 |
| --- | --- | --- |
| `data-ui` | （存在即可） | `components/accordion.css`、`components/avatar.css`、`components/badge.css`、`components/button.css`、`components/calendar.css`、`components/choices.css`、`components/combobox.css`、`components/command.css`、`components/dialog.css`、`components/fields.css`、`components/menu.css`、`components/overlay.css`、`components/pagination.css`、`components/popover.css`、`components/progress.css`、`components/resizable.css`、`components/select.css`、`components/slider.css`、`components/table.css`、`components/tabs.css`、`components/toast.css`、`components/token-input.css`、`components/tooltip.css`、`components/trigger-menu.css`、`compositions/empty-state.css`、`compositions/notice.css`、`compositions/panel.css`、`compositions/resizable-sidebar.css`、`compositions/segmented.css`、`compositions/toolbar.css` |
| `data-slot` | `accordion`、`accordion-item`、`accordion-header`、`accordion-trigger`、`collapsible-trigger`、`accordion-panel`、`collapsible-panel`、`avatar`、`avatar-image`、`avatar-fallback`、`button`、`tooltip-trigger`、`toggle`、`popover-trigger`、`popover-close`、`dialog-trigger`、`dialog-close`、`alert-dialog-trigger`、`alert-dialog-close`、`menu-trigger`、`menu-content`、`select-trigger`、`calendar-previous`、`calendar-next`、`toast-action`、`toast-close`、`input-clear`、`combobox-chip-remove`、`pagination-previous`、`pagination-next`、`pagination-first`、`pagination-last`、`pagination-link`、`calendar`、`calendar-heading`、`calendar-grid`、`calendar-weekday`、`calendar-day`、`date-picker`、`date-picker-content`、`checkbox`、`checkbox-indicator`、`switch`、`switch-thumb`、`combobox-content`、`combobox-list`、`combobox-empty`、`combobox-trigger`、`combobox-chips`、`combobox-input`、`combobox-chip`、`command`、`command-list`、`command-item`、`command-item-icon`、`command-shortcut`、`command-empty`、`dialog-backdrop`、`alert-dialog-backdrop`、`dialog-content`、`alert-dialog-content`、`dialog-title`、`alert-dialog-title`、`dialog-description`、`alert-dialog-description`、`field`、`field-label`、`field-description`、`input`、`textarea`、`input-group`、`trigger-menu-trigger`、`date-input`、`time-input`、`date-picker-input`、`date-input-segment`、`time-input-segment`、`menu-shortcut`、`menu-item-icon`、`trigger-menu-content`、`select-content`、`popover-content`、`menu-item`、`trigger-menu-item`、`menu-checkbox-item`、`menu-radio-item`、`select-item`、`combobox-item`、`menu-item-indicator`、`select-item-indicator`、`combobox-item-indicator`、`menu-separator`、`select-separator`、`combobox-separator`、`command-separator`、`menu-group-label`、`select-group-label`、`combobox-group-label`、`command-group-label`、`combobox-item-text`、`command-item-text`、`pagination`、`pagination-list`、`pagination-item`、`pagination-ellipsis`、`popover-title`、`popover-description`、`progress`、`progress-label`、`progress-value`、`progress-track`、`progress-indicator`、`resizable-handle`、`select-label`、`select-value-icon`、`select-item-icon`、`select-value`、`slider`、`slider-control`、`slider-track`、`slider-indicator`、`slider-thumb`、`slider-value`、`tabs`、`tabs-list`、`tabs-tab`、`tabs-indicator`、`tabs-panel`、`toast-region`、`toast-list`、`toast`、`toast-title`、`toast-description`、`token-input`、`token-input-editor`、`token-input-host`、`token-input-token`、`token-input-token-remove`、`tooltip-content`、`trigger-menu-list`、`trigger-menu-item-icon`、`trigger-menu-status`、`trigger-menu-empty`、`trigger-menu-hint`、`resizable-panel`、`segmented-control`、`segmented-control-item`、`segmented-control-indicator` | `components/accordion.css`、`components/avatar.css`、`components/button.css`、`components/calendar.css`、`components/choices.css`、`components/combobox.css`、`components/command.css`、`components/dialog.css`、`components/fields.css`、`components/menu.css`、`components/overlay.css`、`components/pagination.css`、`components/popover.css`、`components/progress.css`、`components/resizable.css`、`components/select.css`、`components/slider.css`、`components/table.css`、`components/tabs.css`、`components/toast.css`、`components/token-input.css`、`components/tooltip.css`、`components/trigger-menu.css`、`compositions/resizable-sidebar.css`、`compositions/segmented.css` |
| `data-open` | （存在即可） | `components/accordion.css`、`components/button.css`、`components/combobox.css`、`components/fields.css`、`components/overlay.css`、`components/select.css` |
| `data-disabled` | （存在即可） | `components/accordion.css`、`components/button.css`、`components/calendar.css`、`components/choices.css`、`components/command.css`、`components/fields.css`、`components/overlay.css`、`components/pagination.css`、`components/resizable.css`、`components/slider.css`、`components/tabs.css`、`components/token-input.css`、`compositions/segmented.css` |
| `data-disclosure-icon` | `side` | `components/accordion.css` |
| `data-starting-style` | （存在即可） | `components/accordion.css`、`components/dialog.css`、`components/overlay.css`、`components/toast.css`、`components/tooltip.css` |
| `data-ending-style` | （存在即可） | `components/accordion.css`、`components/dialog.css`、`components/overlay.css`、`components/toast.css`、`components/tooltip.css` |
| `data-size` | `sm`、`lg`、`icon`、`icon-sm` | `components/avatar.css`、`components/button.css`、`components/fields.css` |
| `data-tone` | `accent`、`success`、`warning`、`danger`、`info`、（存在即可） | `components/badge.css`、`components/button.css`、`compositions/notice.css` |
| `data-variant` | `outline`、`ghost`、`solid`、`primary`、`danger`、`text` | `components/badge.css`、`components/button.css` |
| `data-shape` | `pill` | `components/badge.css` |
| `data-pending` | （存在即可） | `components/button.css`、`components/overlay.css`、`components/token-input.css` |
| `data-block` | （存在即可） | `components/button.css`、`compositions/segmented.css`、`compositions/toolbar.css` |
| `data-pressed` | （存在即可） | `components/button.css` |
| `data-outside` | （存在即可） | `components/calendar.css` |
| `data-today` | （存在即可） | `components/calendar.css` |
| `data-selected` | （存在即可）、`true` | `components/calendar.css`、`components/table.css`、`components/tabs.css`、`components/token-input.css` |
| `data-readonly` | （存在即可） | `components/choices.css`、`components/fields.css`、`components/token-input.css`、`compositions/segmented.css` |
| `data-checked` | （存在即可） | `components/choices.css`、`components/table.css`、`compositions/segmented.css` |
| `data-indeterminate` | （存在即可） | `components/choices.css` |
| `data-invalid` | （存在即可） | `components/fields.css` |
| `data-type` | `literal`、`year`、`dayPeriod`、`success`、`info`、`warning`、`error`、`loading` | `components/fields.css`、`components/toast.css` |
| `data-highlighted` | （存在即可） | `components/overlay.css` |
| `data-destructive` | （存在即可） | `components/overlay.css` |
| `data-current` | （存在即可） | `components/pagination.css` |
| `data-complete` | （存在即可） | `components/progress.css` |
| `data-orientation` | `horizontal`、`vertical` | `components/resizable.css`、`components/tabs.css`、`compositions/segmented.css` |
| `data-hovering` | （存在即可） | `components/resizable.css` |
| `data-dragging` | （存在即可） | `components/resizable.css`、`components/slider.css` |
| `data-placeholder` | （存在即可） | `components/select.css` |
| `data-density` | `compact` | `components/table.css` |
| `data-sticky` | （存在即可） | `components/table.css` |
| `data-expanded` | （存在即可） | `components/toast.css` |
| `data-front` | （存在即可） | `components/toast.css` |
| `data-swiping` | （存在即可） | `components/toast.css` |
| `data-empty` | （存在即可） | `components/token-input.css`、`components/trigger-menu.css` |
| `data-token-type` | `mention` | `components/token-input.css` |
| `data-unresolved` | （存在即可） | `components/token-input.css` |
| `data-instant` | （存在即可） | `components/tooltip.css` |
| `data-resizable-sidebar-edge` | `end` | `compositions/resizable-sidebar.css` |
| `data-collapsed` | （存在即可） | `compositions/resizable-sidebar.css` |
| `data-resizing-transition` | （存在即可） | `compositions/resizable-sidebar.css` |

## 已样式化的 SDK 部件

按 `data-slot` 列出当前有外观规则的 SDK 部件；没有列出的部件会保持 SDK 的原始 DOM，没有本主题的视觉。

| `data-slot` | 定义位置 |
| --- | --- |
| `accordion` | `components/accordion.css` |
| `accordion-item` | `components/accordion.css` |
| `accordion-header` | `components/accordion.css` |
| `accordion-trigger` | `components/accordion.css` |
| `collapsible-trigger` | `components/accordion.css` |
| `accordion-panel` | `components/accordion.css` |
| `collapsible-panel` | `components/accordion.css` |
| `avatar` | `components/avatar.css` |
| `avatar-image` | `components/avatar.css` |
| `avatar-fallback` | `components/avatar.css` |
| `button` | `components/button.css` |
| `tooltip-trigger` | `components/button.css` |
| `toggle` | `components/button.css` |
| `popover-trigger` | `components/button.css` |
| `popover-close` | `components/button.css` |
| `dialog-trigger` | `components/button.css` |
| `dialog-close` | `components/button.css` |
| `alert-dialog-trigger` | `components/button.css` |
| `alert-dialog-close` | `components/button.css` |
| `menu-trigger` | `components/button.css`、`components/menu.css`、`components/overlay.css` |
| `menu-content` | `components/button.css`、`components/menu.css`、`components/overlay.css` |
| `select-trigger` | `components/button.css`、`components/fields.css`、`components/select.css` |
| `calendar-previous` | `components/button.css`、`components/calendar.css` |
| `calendar-next` | `components/button.css`、`components/calendar.css` |
| `toast-action` | `components/button.css` |
| `toast-close` | `components/button.css` |
| `input-clear` | `components/button.css`、`components/fields.css` |
| `combobox-chip-remove` | `components/button.css`、`components/combobox.css`、`components/fields.css` |
| `pagination-previous` | `components/button.css`、`components/pagination.css` |
| `pagination-next` | `components/button.css`、`components/pagination.css` |
| `pagination-first` | `components/button.css`、`components/pagination.css` |
| `pagination-last` | `components/button.css`、`components/pagination.css` |
| `pagination-link` | `components/button.css`、`components/pagination.css` |
| `calendar` | `components/calendar.css` |
| `calendar-heading` | `components/calendar.css` |
| `calendar-grid` | `components/calendar.css` |
| `calendar-weekday` | `components/calendar.css` |
| `calendar-day` | `components/calendar.css` |
| `date-picker` | `components/calendar.css` |
| `date-picker-content` | `components/calendar.css`、`components/overlay.css` |
| `checkbox` | `components/choices.css`、`components/table.css` |
| `checkbox-indicator` | `components/choices.css` |
| `switch` | `components/choices.css` |
| `switch-thumb` | `components/choices.css` |
| `combobox-content` | `components/combobox.css`、`components/overlay.css` |
| `combobox-list` | `components/combobox.css` |
| `combobox-empty` | `components/combobox.css` |
| `combobox-trigger` | `components/combobox.css` |
| `combobox-chips` | `components/combobox.css`、`components/fields.css` |
| `combobox-input` | `components/combobox.css`、`components/fields.css` |
| `combobox-chip` | `components/combobox.css` |
| `command` | `components/command.css` |
| `command-list` | `components/command.css` |
| `command-item` | `components/command.css`、`components/overlay.css` |
| `command-item-icon` | `components/command.css` |
| `command-shortcut` | `components/command.css` |
| `command-empty` | `components/command.css` |
| `dialog-backdrop` | `components/dialog.css` |
| `alert-dialog-backdrop` | `components/dialog.css` |
| `dialog-content` | `components/dialog.css` |
| `alert-dialog-content` | `components/dialog.css` |
| `dialog-title` | `components/dialog.css` |
| `alert-dialog-title` | `components/dialog.css` |
| `dialog-description` | `components/dialog.css` |
| `alert-dialog-description` | `components/dialog.css` |
| `field` | `components/fields.css` |
| `field-label` | `components/fields.css` |
| `field-description` | `components/fields.css` |
| `input` | `components/fields.css` |
| `textarea` | `components/fields.css` |
| `input-group` | `components/fields.css` |
| `trigger-menu-trigger` | `components/fields.css` |
| `date-input` | `components/fields.css` |
| `time-input` | `components/fields.css` |
| `date-picker-input` | `components/fields.css` |
| `date-input-segment` | `components/fields.css` |
| `time-input-segment` | `components/fields.css` |
| `menu-shortcut` | `components/menu.css` |
| `menu-item-icon` | `components/menu.css` |
| `trigger-menu-content` | `components/overlay.css`、`components/trigger-menu.css` |
| `select-content` | `components/overlay.css`、`components/select.css` |
| `popover-content` | `components/overlay.css`、`components/popover.css` |
| `menu-item` | `components/overlay.css` |
| `trigger-menu-item` | `components/overlay.css`、`components/trigger-menu.css` |
| `menu-checkbox-item` | `components/overlay.css` |
| `menu-radio-item` | `components/overlay.css` |
| `select-item` | `components/overlay.css` |
| `combobox-item` | `components/overlay.css` |
| `menu-item-indicator` | `components/overlay.css` |
| `select-item-indicator` | `components/overlay.css` |
| `combobox-item-indicator` | `components/overlay.css` |
| `menu-separator` | `components/overlay.css` |
| `select-separator` | `components/overlay.css` |
| `combobox-separator` | `components/overlay.css` |
| `command-separator` | `components/overlay.css` |
| `menu-group-label` | `components/overlay.css` |
| `select-group-label` | `components/overlay.css` |
| `combobox-group-label` | `components/overlay.css` |
| `command-group-label` | `components/overlay.css` |
| `combobox-item-text` | `components/overlay.css` |
| `command-item-text` | `components/overlay.css` |
| `pagination` | `components/pagination.css` |
| `pagination-list` | `components/pagination.css` |
| `pagination-item` | `components/pagination.css` |
| `pagination-ellipsis` | `components/pagination.css` |
| `popover-title` | `components/popover.css` |
| `popover-description` | `components/popover.css` |
| `progress` | `components/progress.css` |
| `progress-label` | `components/progress.css` |
| `progress-value` | `components/progress.css` |
| `progress-track` | `components/progress.css` |
| `progress-indicator` | `components/progress.css` |
| `resizable-handle` | `components/resizable.css` |
| `select-label` | `components/select.css` |
| `select-value-icon` | `components/select.css` |
| `select-item-icon` | `components/select.css` |
| `select-value` | `components/select.css` |
| `slider` | `components/slider.css` |
| `slider-control` | `components/slider.css` |
| `slider-track` | `components/slider.css` |
| `slider-indicator` | `components/slider.css` |
| `slider-thumb` | `components/slider.css` |
| `slider-value` | `components/slider.css` |
| `tabs` | `components/tabs.css` |
| `tabs-list` | `components/tabs.css` |
| `tabs-tab` | `components/tabs.css` |
| `tabs-indicator` | `components/tabs.css` |
| `tabs-panel` | `components/tabs.css` |
| `toast-region` | `components/toast.css` |
| `toast-list` | `components/toast.css` |
| `toast` | `components/toast.css` |
| `toast-title` | `components/toast.css` |
| `toast-description` | `components/toast.css` |
| `token-input` | `components/token-input.css` |
| `token-input-editor` | `components/token-input.css` |
| `token-input-host` | `components/token-input.css` |
| `token-input-token` | `components/token-input.css` |
| `token-input-token-remove` | `components/token-input.css` |
| `tooltip-content` | `components/tooltip.css` |
| `trigger-menu-list` | `components/trigger-menu.css` |
| `trigger-menu-item-icon` | `components/trigger-menu.css` |
| `trigger-menu-status` | `components/trigger-menu.css` |
| `trigger-menu-empty` | `components/trigger-menu.css` |
| `trigger-menu-hint` | `components/trigger-menu.css` |
| `resizable-panel` | `compositions/resizable-sidebar.css` |
| `segmented-control` | `compositions/segmented.css` |
| `segmented-control-item` | `compositions/segmented.css` |
| `segmented-control-indicator` | `compositions/segmented.css` |
