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
| `--ui-scale` | `1` | — |
| `--ui-density` | `1` | — |
| `--ui-roundness` | `1` | — |
| `--color-canvas` | `oklch(0.9702 0 0)` | `oklch(0.12 0.005 285.823)` |
| `--color-surface` | `white` | `oklch(0.2103 0.0059 285.89)` |
| `--color-surface-secondary` | `oklch(0.9524 0.0013 286.37)` | `oklch(0.257 0.0037 286.14)` |
| `--color-sunken` | `oklch(0.962 0.002 265)` | `oklch(0.148 0.004 265)` |
| `--color-line` | `oklch(0.9 0.004 286.32)` | `oklch(0.28 0.006 286.033)` |
| `--color-divider` | `oklch(0.92 0.004 286.32)` | `oklch(0.25 0.006 286.033)` |
| `--color-control-line` | `oklch(0.81 0.005 265)` | `oklch(0.49 0.006 265)` |
| `--color-text` | `oklch(0.2103 0.0059 285.89)` | `oklch(0.9911 0 0)` |
| `--color-muted` | `oklch(0.508 0.0138 285.94)` | `oklch(0.705 0.015 286.067)` |
| `--color-faint` | `oklch(0.51 0.007 265)` | `oklch(0.7 0.007 265)` |
| `--color-icon` | `oklch(0.58 0.007 265)` | `oklch(0.66 0.007 265)` |
| `--color-inverse` | `white` | `oklch(0.16 0.004 265)` |
| `--color-frame` | `transparent` | — |
| `--color-overlay-line` | `transparent` | — |
| `--color-segmented-line` | `transparent` | — |
| `--color-segmented-selected` | `white` | `oklch(0.3964 0.01 285.93)` |
| `--color-default` | `oklch(0.94 0.001 286.375)` | `oklch(0.274 0.006 286.033)` |
| `--color-button-fill` | `var(--color-default)` | — |
| `--color-switch-track` | `var(--color-default)` | — |
| `--color-switch-track-hover` | `color-mix(in oklab, var(--color-switch-track) 80%, transparent)` | — |
| `--color-fill` | `color-mix(in oklab, var(--color-text) 4.5%, transparent)` | `color-mix(in oklab, var(--color-text) 9%, transparent)` |
| `--color-field-fill` | `var(--color-fill)` | — |
| `--color-field-fill-hover` | `color-mix(in oklab, var(--color-text) 7%, transparent)` | `color-mix(in oklab, var(--color-text) 12%, transparent)` |
| `--color-button-line` | `transparent` | — |
| `--color-button-line-hover` | `transparent` | — |
| `--color-field-editing` | `var(--color-surface)` | — |
| `--color-field-line` | `transparent` | — |
| `--color-field-line-hover` | `transparent` | — |
| `--color-thumb` | `white` | — |
| `--color-accent` | `oklch(0.6204 0.195 254)` | — |
| `--color-on-accent` | `white` | — |
| `--color-success` | `oklch(0.7329 0.1935 150.81)` | — |
| `--color-warning` | `oklch(0.7819 0.1585 72.33)` | `oklch(0.8203 0.1388 76.34)` |
| `--color-danger` | `oklch(0.556 0.2 25.74)` | `oklch(0.72 0.17 25.74)` |
| `--color-danger-solid` | `oklch(0.575 0.215 25.74)` | `oklch(0.55 0.2 25.74)` |
| `--color-on-danger` | `white` | — |
| `--color-info` | `oklch(0.49 0.13 255)` | `oklch(0.75 0.11 255)` |
| `--color-overlay` | `oklch(0.18 0.01 265 / .42)` | `rgb(0 0 0 / .62)` |
| `--shadow-small` | `none` | — |
| `--shadow-button-solid` | `none` | — |
| `--shadow-thumb` | `0 0 0 1px light-dark(rgb(0 0 0 / .04), rgb(255 255 255 / .14)), 0 1px 2px light-dark(rgb(0 0 0 / .04), rgb(0 0 0 / .4))` | — |
| `--shadow-knob` | `0 1px 2px light-dark(rgb(0 0 0 / .06), rgb(0 0 0 / .4))` | — |
| `--shadow-popup` | `0 2px 8px light-dark(rgb(0 0 0 / .06), transparent), 0 -6px 12px light-dark(rgb(0 0 0 / .03), transparent), 0 14px 28px light-dark(rgb(0 0 0 / .08), transparent), inset 0 0 1px light-dark(transparent, rgb(255 255 255 / .3))` | — |
| `--shadow-overlay` | `0 12px 32px -8px light-dark(oklch(0.18 0.01 265 / .18), rgb(0 0 0 / .6)), 0 2px 6px -2px light-dark(oklch(0.18 0.01 265 / .08), transparent)` | — |
| `--shadow-tooltip` | `0 4px 12px -4px rgb(0 0 0 / .35)` | — |
| `--font-sans` | `'Geist Variable', 'Geist', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans CJK SC', 'Source Han Sans SC', 'Microsoft YaHei', Arial, sans-serif` | — |
| `--font-mono` | `'Geist Mono Variable', 'Geist Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | — |
| `--leading` | `1.45` | — |
| `--radius-pill` | `999px` | — |
| `--field-border` | `2px` | — |
| `--opacity-disabled` | `0.5` | — |
| `--motion-press` | `75ms` | — |
| `--motion-fast` | `140ms` | — |
| `--motion-base` | `180ms` | — |
| `--motion-slow` | `320ms` | — |
| `--motion-button` | `250ms` | — |
| `--motion-button-fill` | `100ms` | — |
| `--motion-ease` | `cubic-bezier(0.23, 1, 0.32, 1)` | — |
| `--motion-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | — |
| `--z-overlay` | `50` | — |
| `--z-tooltip` | `60` | — |
| `--z-backdrop` | `70` | — |
| `--z-dialog` | `71` | — |
| `--color-subtle` | `color-mix(in srgb, var(--color-text) 6%, transparent)` | — |
| `--color-hover` | `color-mix(in srgb, var(--color-text) 9%, transparent)` | — |
| `--color-pressed` | `color-mix(in srgb, var(--color-text) 14%, transparent)` | — |
| `--color-current-neutral` | `color-mix(in srgb, var(--color-text) 12%, transparent)` | — |
| `--color-current` | `var(--color-current-neutral)` | — |
| `--color-selection` | `color-mix(in srgb, var(--color-accent) 8%, transparent)` | — |
| `--color-table-selection` | `var(--color-current-neutral)` | — |
| `--color-control-line-hover` | `color-mix(in srgb, var(--color-control-line) 66%, var(--color-icon))` | — |
| `--color-segmented-selected-hover` | `color-mix(in srgb, var(--color-segmented-selected) 80%, var(--color-hover))` | — |
| `--color-button-fill-hover` | `color-mix(in oklab, var(--color-button-fill) 96%, var(--color-text))` | — |
| `--color-button-open` | `var(--color-button-fill-hover)` | — |
| `--color-accent-solid` | `color-mix(in oklab, var(--color-accent) 82%, oklch(0.16 0.004 265))` | — |
| `--color-accent-text` | `color-mix(in oklab, var(--color-accent) 70%, var(--color-text))` | — |
| `--color-accent-hover` | `color-mix(in oklab, var(--color-accent-solid) 90%, var(--color-on-accent))` | — |
| `--color-accent-active` | `var(--color-accent-solid)` | — |
| `--color-accent-soft` | `color-mix(in srgb, var(--color-accent) 10%, transparent)` | — |
| `--color-accent-line` | `color-mix(in srgb, var(--color-accent) 38%, transparent)` | — |
| `--color-focus-line` | `var(--color-accent)` | — |
| `--color-success-soft` | `color-mix(in srgb, var(--color-success) 11%, transparent)` | — |
| `--color-warning-soft` | `color-mix(in srgb, var(--color-warning) 12%, transparent)` | — |
| `--color-danger-soft` | `color-mix(in srgb, var(--color-danger) 10%, transparent)` | — |
| `--color-info-soft` | `color-mix(in srgb, var(--color-info) 10%, transparent)` | — |
| `--ui-unit` | `calc(.0625rem * var(--ui-scale))` | — |
| `--ui-space-unit` | `calc(var(--ui-unit) * var(--ui-density))` | — |
| `--ui-curve-unit` | `calc(var(--ui-unit) * var(--ui-roundness))` | — |
| `--text-xs` | `calc(12 * var(--ui-unit))` | — |
| `--text-sm` | `calc(13 * var(--ui-unit))` | — |
| `--text-md` | `calc(14 * var(--ui-unit))` | — |
| `--text-lg` | `calc(16 * var(--ui-unit))` | — |
| `--text-xl` | `calc(19 * var(--ui-unit))` | — |
| `--text-2xl` | `calc(23 * var(--ui-unit))` | — |
| `--text-3xl` | `calc(29 * var(--ui-unit))` | — |
| `--icon-xs` | `calc(12 * var(--ui-unit))` | — |
| `--icon-sm` | `calc(14 * var(--ui-unit))` | — |
| `--icon-md` | `calc(16 * var(--ui-unit))` | — |
| `--icon-lg` | `calc(20 * var(--ui-unit))` | — |
| `--space-1` | `calc(4 * var(--ui-space-unit))` | — |
| `--space-2` | `calc(8 * var(--ui-space-unit))` | — |
| `--space-3` | `calc(12 * var(--ui-space-unit))` | — |
| `--space-4` | `calc(16 * var(--ui-space-unit))` | — |
| `--space-5` | `calc(20 * var(--ui-space-unit))` | — |
| `--space-6` | `calc(24 * var(--ui-space-unit))` | — |
| `--space-8` | `calc(32 * var(--ui-space-unit))` | — |
| `--space-10` | `calc(40 * var(--ui-space-unit))` | — |
| `--space-12` | `calc(48 * var(--ui-space-unit))` | — |
| `--radius-xs` | `calc(6 * var(--ui-curve-unit))` | — |
| `--radius-control` | `calc(12 * var(--ui-curve-unit))` | — |
| `--radius-panel` | `calc(16 * var(--ui-curve-unit))` | — |
| `--radius-overlay` | `calc(20 * var(--ui-curve-unit))` | — |
| `--radius-dialog` | `calc(24 * var(--ui-curve-unit))` | — |
| `--overlay-inset` | `calc(1.5 * var(--space-1) - 1px)` | — |
| `--radius-button` | `var(--radius-pill)` | — |
| `--radius-checkbox` | `calc(4 * var(--ui-unit))` | — |
| `--control-xs` | `max(24px, calc(16 * var(--ui-unit) + var(--space-2)))` | — |
| `--control-sm` | `max(24px, calc(20 * var(--ui-unit) + var(--space-3)))` | — |
| `--control-md` | `max(24px, calc(20 * var(--ui-unit) + var(--space-4)))` | — |
| `--control-lg` | `max(24px, calc(20 * var(--ui-unit) + var(--space-5)))` | — |
| `--row-xs` | `calc(22 * var(--ui-unit) + var(--space-3))` | — |
| `--row-sm` | `calc(20 * var(--ui-unit) + var(--space-4))` | — |
| `--row-md` | `calc(22 * var(--ui-unit) + var(--space-4))` | — |
| `--row-lg` | `calc(20 * var(--ui-unit) + var(--space-6))` | — |

## 公开类

可以写在标记里的类名；组件其余内部类名不属于对外接口。

| 类名 | 定义位置 |
| --- | --- |
| `.checkbox` | `primitives/choice-mark.css`、`components/choices.css`、`components/table.css`、`compositions/action-bar.css` |
| `.radio` | `primitives/choice-mark.css`、`components/choices.css` |
| `.field` | `primitives/field.css` |
| `.field-label` | `primitives/field.css` |
| `.field-hint` | `primitives/field.css` |
| `.field-error` | `primitives/field.css` |
| `.field-row` | `primitives/field.css` |
| `.input` | `primitives/field.css` |
| `.textarea` | `primitives/field.css` |
| `.input-group` | `primitives/field.css`、`components/select.css` |
| `.input-action` | `primitives/field.css`、`components/button.css` |
| `.input-addon` | `primitives/field.css` |
| `.stepper` | `primitives/rail.css`、`compositions/stepper.css` |
| `.toast-copy` | `primitives/surface.css`、`components/toast.css` |
| `.tree-demo` | `primitives/tree-row.css` |
| `.avatar-group` | `components/avatar.css` |
| `.badge` | `components/badge.css`、`compositions/app-shell.css`、`compositions/list-view.css`、`compositions/sidebar.css` |
| `.badge-dot` | `components/badge.css` |
| `.button-group` | `components/button.css` |
| `.calendar-head` | `components/calendar.css` |
| `.calendar-jump` | `components/calendar.css` |
| `.calendar-options` | `components/calendar.css` |
| `.row` | `components/calendar.css`、`components/table.css` |
| `.carousel-demo` | `components/carousel.css` |
| `.carousel-stage` | `components/carousel.css` |
| `.carousel-cover` | `components/carousel.css` |
| `.carousel-caption` | `components/carousel.css` |
| `.carousel-bar` | `components/carousel.css` |
| `.choice` | `components/choices.css` |
| `.choice-stack` | `components/choices.css` |
| `.choice-hint` | `components/choices.css` |
| `.switch` | `components/choices.css` |
| `.kbd` | `components/command.css` |
| `.command-search` | `components/command.css` |
| `.dialog-icon` | `components/dialog.css` |
| `.dialog-actions` | `components/dialog.css` |
| `.dialog-body` | `components/dialog.css` |
| `.dialog-stage` | `components/dialog.css` |
| `.drawer-actions` | `components/drawer.css` |
| `.drawer-head` | `components/drawer.css` |
| `.drawer-body` | `components/drawer.css` |
| `.file-dropzone-title` | `components/file-input.css` |
| `.file-dropzone-hint` | `components/file-input.css` |
| `.file-name` | `components/file-input.css` |
| `.file-size` | `components/file-input.css` |
| `.file-input-demo` | `components/file-input.css` |
| `.listbox-label` | `components/listbox.css` |
| `.popover-anchor` | `components/popover.css` |
| `.progress-ring-text` | `components/progress.css` |
| `.slider-marks` | `components/slider.css` |
| `.slider-mark` | `components/slider.css` |
| `.table-frame` | `components/table.css` |
| `.table` | `components/table.css` |
| `.table-check` | `components/table.css` |
| `.table-num` | `components/table.css` |
| `.table-actions` | `components/table.css` |
| `.action-bar` | `compositions/action-bar.css` |
| `.action-bar-scroll` | `compositions/action-bar.css` |
| `.action-bar-list` | `compositions/action-bar.css` |
| `.action-bar-row` | `compositions/action-bar.css` |
| `.action-bar-check` | `compositions/action-bar.css` |
| `.action-bar-title` | `compositions/action-bar.css` |
| `.action-bar-project` | `compositions/action-bar.css` |
| `.action-bar-due` | `compositions/action-bar.css` |
| `.action-bar-dock` | `compositions/action-bar.css` |
| `.action-bar-count` | `compositions/action-bar.css` |
| `.action-bar-actions` | `compositions/action-bar.css` |
| `.agenda` | `compositions/agenda.css` |
| `.agenda-head` | `compositions/agenda.css` |
| `.agenda-heading` | `compositions/agenda.css` |
| `.agenda-title` | `compositions/agenda.css` |
| `.agenda-range` | `compositions/agenda.css` |
| `.agenda-tools` | `compositions/agenda.css` |
| `.agenda-step` | `compositions/agenda.css` |
| `.agenda-body` | `compositions/agenda.css` |
| `.agenda-corner` | `compositions/agenda.css` |
| `.agenda-band-label` | `compositions/agenda.css` |
| `.agenda-hours` | `compositions/agenda.css` |
| `.agenda-side` | `compositions/agenda.css` |
| `.agenda-heads` | `compositions/agenda.css` |
| `.agenda-band` | `compositions/agenda.css` |
| `.agenda-timeline` | `compositions/agenda.css` |
| `.agenda-dayhead` | `compositions/agenda.css` |
| `.agenda-band-cell` | `compositions/agenda.css` |
| `.agenda-weekday` | `compositions/agenda.css` |
| `.agenda-date` | `compositions/agenda.css` |
| `.agenda-hour` | `compositions/agenda.css` |
| `.agenda-day` | `compositions/agenda.css` |
| `.agenda-slot` | `compositions/agenda.css` |
| `.agenda-now` | `compositions/agenda.css` |
| `.agenda-now-label` | `compositions/agenda.css` |
| `.agenda-event-slot` | `compositions/agenda.css` |
| `.agenda-event` | `compositions/agenda.css` |
| `.agenda-event-title` | `compositions/agenda.css` |
| `.agenda-event-meta` | `compositions/agenda.css` |
| `.agenda-event-grip` | `compositions/agenda.css` |
| `.agenda-empty` | `compositions/agenda.css` |
| `.agenda-empty-title` | `compositions/agenda.css` |
| `.agenda-empty-note` | `compositions/agenda.css` |
| `.agenda-times` | `compositions/agenda.css` |
| `.app-shell` | `compositions/app-shell.css` |
| `.app-shell-navbar` | `compositions/app-shell.css` |
| `.app-shell-sidebar` | `compositions/app-shell.css` |
| `.app-shell-content` | `compositions/app-shell.css` |
| `.app-shell-aside` | `compositions/app-shell.css` |
| `.app-shell-head` | `compositions/app-shell.css` |
| `.app-shell-heading` | `compositions/app-shell.css` |
| `.app-shell-title` | `compositions/app-shell.css` |
| `.app-shell-note` | `compositions/app-shell.css` |
| `.app-shell-rows` | `compositions/app-shell.css` |
| `.app-shell-row` | `compositions/app-shell.css` |
| `.app-shell-row-name` | `compositions/app-shell.css` |
| `.app-shell-row-owner` | `compositions/app-shell.css` |
| `.app-shell-row-date` | `compositions/app-shell.css` |
| `.app-shell-menu` | `compositions/app-shell.css` |
| `.app-shell-close` | `compositions/app-shell.css` |
| `.app-shell-scrim` | `compositions/app-shell.css` |
| `.sidebar` | `compositions/app-shell.css`、`compositions/sidebar.css` |
| `.charts` | `compositions/charts.css`、`compositions/panel.css` |
| `.charts-summary` | `compositions/charts.css` |
| `.charts-summary-value` | `compositions/charts.css` |
| `.charts-summary-label` | `compositions/charts.css` |
| `.charts-summary-change` | `compositions/charts.css` |
| `.charts-plot` | `compositions/charts.css` |
| `.charts-svg` | `compositions/charts.css` |
| `.charts-axis` | `compositions/charts.css` |
| `.charts-line` | `compositions/charts.css` |
| `.charts-dot` | `compositions/charts.css` |
| `.charts-tick` | `compositions/charts.css` |
| `.charts-plot-donut` | `compositions/charts.css` |
| `.charts-ring` | `compositions/charts.css` |
| `.charts-slice` | `compositions/charts.css` |
| `.charts-center` | `compositions/charts.css` |
| `.charts-center-value` | `compositions/charts.css` |
| `.charts-center-label` | `compositions/charts.css` |
| `.charts-legend` | `compositions/charts.css` |
| `.charts-legend-item` | `compositions/charts.css` |
| `.charts-swatch` | `compositions/charts.css` |
| `.charts-legend-label` | `compositions/charts.css` |
| `.charts-legend-value` | `compositions/charts.css` |
| `.charts-empty` | `compositions/charts.css` |
| `.charts-empty-title` | `compositions/charts.css` |
| `.charts-empty-note` | `compositions/charts.css` |
| `.chat` | `compositions/chat.css` |
| `.chat-log` | `compositions/chat.css` |
| `.chat-day` | `compositions/chat.css` |
| `.chat-run` | `compositions/chat.css` |
| `.chat-unread` | `compositions/chat.css` |
| `.chat-row` | `compositions/chat.css` |
| `.chat-avatar` | `compositions/chat.css` |
| `.chat-body` | `compositions/chat.css` |
| `.chat-meta` | `compositions/chat.css` |
| `.chat-author` | `compositions/chat.css` |
| `.chat-time` | `compositions/chat.css` |
| `.chat-actions` | `compositions/chat.css` |
| `.chat-attachment` | `compositions/chat.css` |
| `.chat-lines` | `compositions/chat.css` |
| `.chat-line` | `compositions/chat.css` |
| `.chat-text` | `compositions/chat.css` |
| `.chat-quote` | `compositions/chat.css` |
| `.chat-quote-author` | `compositions/chat.css` |
| `.chat-quote-body` | `compositions/chat.css` |
| `.chat-attachment-icon` | `compositions/chat.css` |
| `.chat-attachment-copy` | `compositions/chat.css` |
| `.chat-attachment-name` | `compositions/chat.css` |
| `.chat-attachment-meta` | `compositions/chat.css` |
| `.chat-typing` | `compositions/chat.css` |
| `.chat-dots` | `compositions/chat.css` |
| `.chat-composer` | `compositions/chat.css` |
| `.chat-composer-row` | `compositions/chat.css` |
| `.chat-reply-chip` | `compositions/chat.css` |
| `.chat-reply-author` | `compositions/chat.css` |
| `.chat-reply-body` | `compositions/chat.css` |
| `.chat-input` | `compositions/chat.css` |
| `.chat-reply` | `compositions/chat.css` |
| `.empty-state` | `compositions/chat.css`、`compositions/empty-state.css`、`compositions/file-tree.css` |
| `.empty-state-icon` | `compositions/empty-state.css` |
| `.empty-state-title` | `compositions/empty-state.css` |
| `.empty-state-description` | `compositions/empty-state.css` |
| `.empty-state-actions` | `compositions/empty-state.css` |
| `.file-tree` | `compositions/file-tree.css` |
| `.file-tree-head` | `compositions/file-tree.css` |
| `.file-tree-title` | `compositions/file-tree.css` |
| `.file-tree-name` | `compositions/file-tree.css` |
| `.file-tree-meta` | `compositions/file-tree.css` |
| `.file-tree-size` | `compositions/file-tree.css` |
| `.file-tree-date` | `compositions/file-tree.css` |
| `.file-tree-tree` | `compositions/file-tree.css` |
| `.file-tree-blank` | `compositions/file-tree.css` |
| `.item-cards` | `compositions/item-cards.css` |
| `.item-cards-grid` | `compositions/item-cards.css` |
| `.item-card` | `compositions/item-cards.css` |
| `.item-card-media` | `compositions/item-cards.css` |
| `.item-card-body` | `compositions/item-cards.css` |
| `.item-card-title` | `compositions/item-cards.css` |
| `.item-card-note` | `compositions/item-cards.css` |
| `.item-card-foot` | `compositions/item-cards.css` |
| `.item-card-meta` | `compositions/item-cards.css` |
| `.item-cards-empty` | `compositions/item-cards.css` |
| `.item-cards-empty-title` | `compositions/item-cards.css` |
| `.item-cards-empty-note` | `compositions/item-cards.css` |
| `.kanban` | `compositions/kanban.css` |
| `.kanban-track` | `compositions/kanban.css` |
| `.kanban-column` | `compositions/kanban.css` |
| `.kanban-head` | `compositions/kanban.css` |
| `.kanban-title` | `compositions/kanban.css` |
| `.kanban-count` | `compositions/kanban.css` |
| `.kanban-limit` | `compositions/kanban.css` |
| `.kanban-over` | `compositions/kanban.css` |
| `.kanban-add` | `compositions/kanban.css` |
| `.kanban-cards` | `compositions/kanban.css` |
| `.kanban-fields` | `compositions/kanban.css` |
| `.kanban-card-title` | `compositions/kanban.css` |
| `.kanban-card` | `compositions/kanban.css` |
| `.kanban-project` | `compositions/kanban.css` |
| `.kanban-mark` | `compositions/kanban.css` |
| `.kanban-project-name` | `compositions/kanban.css` |
| `.kanban-priority` | `compositions/kanban.css` |
| `.kanban-tags` | `compositions/kanban.css` |
| `.kanban-meta` | `compositions/kanban.css` |
| `.kanban-owner` | `compositions/kanban.css` |
| `.kanban-due` | `compositions/kanban.css` |
| `.kanban-empty` | `compositions/kanban.css` |
| `.kpi-stats` | `compositions/kpi.css` |
| `.kpi-skeletons` | `compositions/kpi.css` |
| `.kpi-stat` | `compositions/kpi.css` |
| `.kpi-label` | `compositions/kpi.css` |
| `.kpi-body` | `compositions/kpi.css` |
| `.kpi-reading` | `compositions/kpi.css` |
| `.kpi-value` | `compositions/kpi.css` |
| `.kpi-unit` | `compositions/kpi.css` |
| `.kpi-meta` | `compositions/kpi.css` |
| `.kpi-trend` | `compositions/kpi.css` |
| `.kpi-note-text` | `compositions/kpi.css` |
| `.kpi-spark` | `compositions/kpi.css` |
| `.kpi-quota` | `compositions/kpi.css` |
| `.kpi-foot` | `compositions/kpi.css` |
| `.kpi` | `compositions/kpi.css`、`compositions/panel.css` |
| `.kpi-skeleton` | `compositions/kpi.css`、`compositions/panel.css` |
| `.list-view` | `compositions/list-view.css` |
| `.list-view-head` | `compositions/list-view.css` |
| `.list-view-heading` | `compositions/list-view.css` |
| `.list-view-title` | `compositions/list-view.css` |
| `.list-view-note` | `compositions/list-view.css` |
| `.list-view-toolbar` | `compositions/list-view.css` |
| `.list-view-search` | `compositions/list-view.css` |
| `.list-view-filter` | `compositions/list-view.css` |
| `.list-view-selection` | `compositions/list-view.css` |
| `.list-view-selection-count` | `compositions/list-view.css` |
| `.list-view-selection-actions` | `compositions/list-view.css` |
| `.list-view-band` | `compositions/list-view.css` |
| `.list-view-band-caption` | `compositions/list-view.css` |
| `.list-view-check` | `compositions/list-view.css` |
| `.list-view-rows` | `compositions/list-view.css` |
| `.list-view-row` | `compositions/list-view.css` |
| `.list-view-name` | `compositions/list-view.css` |
| `.list-view-email` | `compositions/list-view.css` |
| `.list-view-avatar` | `compositions/list-view.css` |
| `.list-view-person` | `compositions/list-view.css` |
| `.list-view-copy` | `compositions/list-view.css` |
| `.list-view-role` | `compositions/list-view.css` |
| `.list-view-active` | `compositions/list-view.css` |
| `.list-view-status` | `compositions/list-view.css` |
| `.list-view-empty` | `compositions/list-view.css` |
| `.list-view-empty-icon` | `compositions/list-view.css` |
| `.list-view-empty-title` | `compositions/list-view.css` |
| `.list-view-empty-note` | `compositions/list-view.css` |
| `.list-view-foot` | `compositions/list-view.css` |
| `.list-view-foot-count` | `compositions/list-view.css` |
| `.navbar` | `compositions/navbar.css` |
| `.navbar-brand` | `compositions/navbar.css` |
| `.navbar-brand-mark` | `compositions/navbar.css` |
| `.navbar-start` | `compositions/navbar.css` |
| `.breadcrumbs` | `compositions/navbar.css` |
| `.navbar-path` | `compositions/navbar.css` |
| `.navbar-path-parent` | `compositions/navbar.css` |
| `.navbar-page` | `compositions/navbar.css` |
| `.navbar-center` | `compositions/navbar.css` |
| `.navbar-search` | `compositions/navbar.css` |
| `.navbar-end` | `compositions/navbar.css` |
| `.navbar-action-label` | `compositions/navbar.css` |
| `.notice` | `compositions/notice.css` |
| `.notice-icon` | `compositions/notice.css` |
| `.notice-body` | `compositions/notice.css` |
| `.notice-title` | `compositions/notice.css` |
| `.notice-description` | `compositions/notice.css` |
| `.surface` | `compositions/panel.css` |
| `.widget` | `compositions/panel.css` |
| `.panel` | `compositions/panel.css` |
| `.panel-head` | `compositions/panel.css` |
| `.kpi-head` | `compositions/panel.css` |
| `.widget-head` | `compositions/panel.css` |
| `.charts-head` | `compositions/panel.css` |
| `.kpi-heading` | `compositions/panel.css` |
| `.widget-heading` | `compositions/panel.css` |
| `.charts-heading` | `compositions/panel.css` |
| `.panel-title` | `compositions/panel.css` |
| `.kpi-title` | `compositions/panel.css` |
| `.widget-title` | `compositions/panel.css` |
| `.charts-title` | `compositions/panel.css` |
| `.panel-description` | `compositions/panel.css` |
| `.kpi-note` | `compositions/panel.css` |
| `.widget-note` | `compositions/panel.css` |
| `.charts-note` | `compositions/panel.css` |
| `.panel-actions` | `compositions/panel.css` |
| `.panel-footer` | `compositions/panel.css` |
| `.panel-body` | `compositions/panel.css` |
| `.settings-row` | `compositions/panel.css`、`compositions/settings.css` |
| `.settings-copy` | `compositions/panel.css` |
| `.settings-list` | `compositions/panel.css`、`compositions/settings.css` |
| `.skeleton` | `compositions/panel.css` |
| `.widget-skeleton` | `compositions/panel.css`、`compositions/widget.css` |
| `.release-panel` | `compositions/release-panel.css` |
| `.release-panel-head` | `compositions/release-panel.css` |
| `.release-panel-heading` | `compositions/release-panel.css` |
| `.release-panel-title` | `compositions/release-panel.css` |
| `.release-panel-version` | `compositions/release-panel.css` |
| `.release-panel-window` | `compositions/release-panel.css` |
| `.release-panel-status` | `compositions/release-panel.css` |
| `.release-panel-status-note` | `compositions/release-panel.css` |
| `.release-panel-body` | `compositions/release-panel.css` |
| `.release-panel-section` | `compositions/release-panel.css` |
| `.release-panel-checks` | `compositions/release-panel.css` |
| `.release-panel-rollout` | `compositions/release-panel.css` |
| `.release-panel-changes` | `compositions/release-panel.css` |
| `.release-panel-blockers` | `compositions/release-panel.css` |
| `.release-panel-section-head` | `compositions/release-panel.css` |
| `.release-panel-section-title` | `compositions/release-panel.css` |
| `.release-panel-section-meta` | `compositions/release-panel.css` |
| `.release-panel-list` | `compositions/release-panel.css` |
| `.release-panel-check` | `compositions/release-panel.css` |
| `.release-panel-mark` | `compositions/release-panel.css` |
| `.release-panel-check-copy` | `compositions/release-panel.css` |
| `.release-panel-check-label` | `compositions/release-panel.css` |
| `.release-panel-check-detail` | `compositions/release-panel.css` |
| `.release-panel-check-meta` | `compositions/release-panel.css` |
| `.release-panel-change` | `compositions/release-panel.css` |
| `.release-panel-change-text` | `compositions/release-panel.css` |
| `.release-panel-rollout-note` | `compositions/release-panel.css` |
| `.release-panel-blocker` | `compositions/release-panel.css` |
| `.release-panel-blocker-copy` | `compositions/release-panel.css` |
| `.release-panel-blocker-title` | `compositions/release-panel.css` |
| `.release-panel-blocker-meta` | `compositions/release-panel.css` |
| `.release-panel-issue` | `compositions/release-panel.css` |
| `.release-panel-blocker-owner` | `compositions/release-panel.css` |
| `.release-panel-blocker-date` | `compositions/release-panel.css` |
| `.release-panel-quiet` | `compositions/release-panel.css` |
| `.release-panel-skeleton` | `compositions/release-panel.css` |
| `.release-panel-foot` | `compositions/release-panel.css` |
| `.release-panel-foot-note` | `compositions/release-panel.css` |
| `.release-panel-actions` | `compositions/release-panel.css` |
| `.resizable-sidebar` | `compositions/resizable-sidebar.css` |
| `.resizable-sidebar-content` | `compositions/resizable-sidebar.css` |
| `.settings` | `compositions/settings.css` |
| `.settings-shell` | `compositions/settings.css` |
| `.settings-nav` | `compositions/settings.css` |
| `.settings-link` | `compositions/settings.css` |
| `.settings-body` | `compositions/settings.css` |
| `.settings-head` | `compositions/settings.css` |
| `.settings-title` | `compositions/settings.css` |
| `.settings-note` | `compositions/settings.css` |
| `.settings-scroll` | `compositions/settings.css` |
| `.settings-label` | `compositions/settings.css` |
| `.settings-control` | `compositions/settings.css` |
| `.settings-sub` | `compositions/settings.css` |
| `.settings-subhead` | `compositions/settings.css` |
| `.settings-subtitle` | `compositions/settings.css` |
| `.settings-subnote` | `compositions/settings.css` |
| `.settings-invites` | `compositions/settings.css` |
| `.settings-invite` | `compositions/settings.css` |
| `.settings-invite-end` | `compositions/settings.css` |
| `.settings-empty` | `compositions/settings.css` |
| `.settings-bar` | `compositions/settings.css` |
| `.settings-bar-count` | `compositions/settings.css` |
| `.settings-bar-actions` | `compositions/settings.css` |
| `.sidebar-header` | `compositions/sidebar.css` |
| `.sidebar-mark` | `compositions/sidebar.css` |
| `.sidebar-workspace` | `compositions/sidebar.css` |
| `.sidebar-body` | `compositions/sidebar.css` |
| `.sidebar-group` | `compositions/sidebar.css` |
| `.sidebar-group-label` | `compositions/sidebar.css` |
| `.sidebar-item` | `compositions/sidebar.css` |
| `.sidebar-item-label` | `compositions/sidebar.css` |
| `.sidebar-empty` | `compositions/sidebar.css` |
| `.sidebar-empty-title` | `compositions/sidebar.css` |
| `.sidebar-empty-note` | `compositions/sidebar.css` |
| `.sidebar-footer` | `compositions/sidebar.css` |
| `.sidebar-user` | `compositions/sidebar.css` |
| `.sidebar-user-name` | `compositions/sidebar.css` |
| `.sidebar-user-role` | `compositions/sidebar.css` |
| `.stepper-step` | `compositions/stepper.css` |
| `.stepper-copy` | `compositions/stepper.css` |
| `.stepper-mark` | `compositions/stepper.css` |
| `.stepper-line` | `compositions/stepper.css` |
| `.stepper-title` | `compositions/stepper.css` |
| `.stepper-note` | `compositions/stepper.css` |
| `.stepper-action` | `compositions/stepper.css` |
| `.toolbar-region` | `compositions/toolbar.css` |
| `.toolbar` | `compositions/toolbar.css` |
| `.toolbar-group` | `compositions/toolbar.css` |
| `.toolbar-separator` | `compositions/toolbar.css` |
| `.toolbar-spacer` | `compositions/toolbar.css` |
| `.widget-actions` | `compositions/widget.css` |
| `.widget-body` | `compositions/widget.css` |
| `.widget-rows` | `compositions/widget.css` |
| `.widget-row` | `compositions/widget.css` |
| `.widget-row-trailing` | `compositions/widget.css` |
| `.widget-row-copy` | `compositions/widget.css` |
| `.widget-row-title` | `compositions/widget.css` |
| `.widget-row-detail` | `compositions/widget.css` |
| `.widget-row-meta` | `compositions/widget.css` |
| `.widget-foot` | `compositions/widget.css` |
| `.widget-empty` | `compositions/widget.css` |
| `.widget-empty-title` | `compositions/widget.css` |
| `.widget-empty-note` | `compositions/widget.css` |
| `.widget-empty-action` | `compositions/widget.css` |
| `.widget-skeletons` | `compositions/widget.css` |

## data 属性

除 `data-slot` 外，样式会读取的属性及其取值；`（存在即可）` 表示只看属性在不在。根元素使用 `data-ui` 和可选的 `data-theme`，局部主题使用 `data-ui-theme`。

| 属性 | 取值 | 定义位置 |
| --- | --- | --- |
| `data-ui` | （存在即可） | `primitives/choice-mark.css`、`primitives/collection.css`、`primitives/field.css`、`primitives/menu-bar.css`、`primitives/rail.css`、`primitives/selection-strip.css`、`primitives/surface.css`、`primitives/tree-row.css`、`components/accordion.css`、`components/autocomplete.css`、`components/avatar.css`、`components/badge.css`、`components/button.css`、`components/calendar.css`、`components/carousel.css`、`components/choices.css`、`components/color-picker.css`、`components/combobox.css`、`components/command.css`、`components/dialog.css`、`components/drawer.css`、`components/file-input.css`、`components/hover-card.css`、`components/image-cropper.css`、`components/listbox.css`、`components/menu.css`、`components/menubar.css`、`components/meter.css`、`components/navigation-menu.css`、`components/number-input.css`、`components/otp-input.css`、`components/pagination.css`、`components/password-input.css`、`components/popover.css`、`components/progress.css`、`components/rating.css`、`components/resizable.css`、`components/scroll-area.css`、`components/select.css`、`components/separator.css`、`components/slider.css`、`components/table.css`、`components/tabs.css`、`components/timeline.css`、`components/toast.css`、`components/toggle.css`、`components/token-input.css`、`components/tooltip.css`、`components/trigger-menu.css`、`components/waterfall.css`、`compositions/action-bar.css`、`compositions/agenda.css`、`compositions/app-shell.css`、`compositions/charts.css`、`compositions/chat.css`、`compositions/empty-state.css`、`compositions/file-tree.css`、`compositions/item-cards.css`、`compositions/kanban.css`、`compositions/kpi.css`、`compositions/list-view.css`、`compositions/navbar.css`、`compositions/notice.css`、`compositions/panel.css`、`compositions/release-panel.css`、`compositions/resizable-sidebar.css`、`compositions/segmented.css`、`compositions/settings.css`、`compositions/sidebar.css`、`compositions/stepper.css`、`compositions/toolbar.css`、`compositions/widget.css` |
| `data-slot` | `checkbox`、`tree-checkbox`、`radio`、`checkbox-indicator`、`radio-indicator`、`select-content`、`combobox-content`、`autocomplete-content`、`trigger-menu-content`、`menu-content`、`select-list`、`combobox-list`、`autocomplete-list`、`trigger-menu-list`、`select-empty`、`combobox-empty`、`autocomplete-empty`、`menu-trigger`、`menu-item`、`trigger-menu-item`、`menu-checkbox-item`、`menu-radio-item`、`select-item`、`combobox-item`、`autocomplete-item`、`listbox-item`、`command-item`、`menu-item-icon`、`trigger-menu-item-icon`、`select-item-icon`、`select-value-icon`、`listbox-item-icon`、`autocomplete-item-icon`、`command-item-icon`、`listbox-item-indicator`、`menu-item-indicator`、`select-item-indicator`、`combobox-item-indicator`、`listbox-separator`、`autocomplete-separator`、`menu-separator`、`select-separator`、`combobox-separator`、`command-separator`、`listbox-group-label`、`autocomplete-group-label`、`menu-group-label`、`select-group-label`、`combobox-group-label`、`command-group-label`、`combobox-item-text`、`autocomplete-item-text`、`command-item-text`、`field`、`field-label`、`select-label`、`combobox-label`、`autocomplete-label`、`field-description`、`input`、`textarea`、`field-control`、`input-group`、`combobox-chips`、`number-input-group`、`password-input`、`token-input-editor`、`otp-input-slot`、`select-input`、`select-trigger`、`trigger-menu-trigger`、`date-input`、`time-input`、`input-clear`、`combobox-chip-remove`、`combobox-input`、`date-picker-input`、`date-input-segment`、`time-input-segment`、`number-input-increment`、`number-input-decrement`、`date-picker-trigger`、`field-set`、`field-legend`、`field-group`、`field-error`、`combobox-trigger`、`autocomplete-trigger`、`menubar`、`navigation-menu-trigger`、`timeline`、`segmented-control`、`tabs`、`tabs-list`、`segmented-control-item`、`tabs-tab`、`segmented-control-indicator`、`tabs-indicator`、`popover-content`、`tooltip-content`、`dialog-content`、`alert-dialog-content`、`drawer-content`、`toast`、`command`、`calendar`、`hover-card-content`、`date-picker-content`、`navigation-menu-viewport`、`navigation-menu-content`、`tree`、`tree-item`、`tree-label`、`tree-indicator`、`tree-group`、`accordion-item`、`accordion-header`、`accordion-trigger`、`collapsible-trigger`、`accordion-panel`、`collapsible-panel`、`autocomplete-status`、`avatar`、`avatar-image`、`avatar-fallback`、`button`、`tooltip-trigger`、`toggle`、`image-cropper-rotate`、`image-cropper-flip`、`popover-trigger`、`popover-close`、`dialog-trigger`、`dialog-close`、`alert-dialog-trigger`、`alert-dialog-close`、`calendar-previous`、`calendar-next`、`toast-action`、`toast-close`、`pagination-previous`、`pagination-next`、`pagination-first`、`pagination-last`、`pagination-link`、`calendar-heading`、`calendar-month-select`、`calendar-year-select`、`calendar-grid`、`calendar-weekday`、`calendar-day`、`date-picker-preset`、`carousel`、`carousel-viewport`、`carousel-content`、`carousel-item`、`carousel-previous`、`carousel-next`、`carousel-indicator-group`、`carousel-indicator`、`carousel-play-toggle`、`switch`、`switch-thumb`、`color-picker`、`color-picker-area`、`color-picker-area-canvas`、`color-picker-area-thumb`、`color-picker-slider-thumb`、`color-picker-slider`、`color-picker-swatch`、`color-picker-swatch-item`、`color-picker-swatches`、`color-picker-input`、`color-picker-channel-input`、`combobox-chip`、`command-list`、`command-shortcut`、`command-empty`、`dialog-backdrop`、`alert-dialog-backdrop`、`dialog-title`、`alert-dialog-title`、`dialog-description`、`alert-dialog-description`、`drawer-backdrop`、`drawer-title`、`drawer-description`、`drawer-handle`、`file-input`、`file-input-dropzone`、`file-input-trigger`、`file-input-list`、`file-input-item`、`file-input-item-remove`、`hover-card-trigger`、`hover-card-arrow`、`image-cropper`、`image-cropper-viewport`、`image-cropper-selection`、`image-cropper-grid`、`image-cropper-handle`、`image-cropper-zoom`、`listbox`、`menu-group`、`menu-radio-group`、`menu-shortcut`、`meter`、`meter-value`、`meter-track`、`navigation-menu`、`navigation-menu-list`、`navigation-menu-item`、`navigation-menu-indicator`、`navigation-menu-link`、`navigation-menu-link-icon`、`hint`、`number-input`、`number-input-control`、`number-input-scrub-area`、`number-input-scrub-area-cursor`、`otp-input`、`otp-input-group`、`otp-input-control`、`otp-input-separator`、`pagination`、`pagination-list`、`pagination-item`、`pagination-ellipsis`、`password-input-control`、`password-input-toggle`、`popover-title`、`popover-description`、`progress`、`progress-label`、`meter-label`、`progress-value`、`progress-track`、`progress-indicator`、`meter-indicator`、`rating`、`rating-item`、`rating-radio`、`resizable-handle`、`scroll-area`、`scroll-area-viewport`、`scroll-area-scrollbar`、`scroll-area-thumb`、`scroll-area-scroll-to-end`、`select-value`、`separator`、`slider`、`slider-control`、`slider-track`、`slider-indicator`、`slider-thumb`、`slider-value`、`tabs-panel`、`timeline-item`、`timeline-marker`、`timeline-connector`、`timeline-time`、`timeline-title`、`timeline-description`、`toast-region`、`toast-list`、`toast-title`、`toast-description`、`toggle-group`、`toggle-icon`、`token-input`、`token-input-host`、`token-input-token`、`token-input-token-remove`、`trigger-menu-status`、`trigger-menu-empty`、`trigger-menu-hint`、`waterfall`、`waterfall-header-row`、`waterfall-row`、`waterfall-column-header`、`waterfall-row-header`、`waterfall-cell`、`waterfall-tick`、`waterfall-mark`、`waterfall-bar`、`waterfall-indicator`、`waterfall-axis`、`resizable-panel` | `primitives/choice-mark.css`、`primitives/collection.css`、`primitives/field.css`、`primitives/menu-bar.css`、`primitives/rail.css`、`primitives/selection-strip.css`、`primitives/surface.css`、`primitives/tree-row.css`、`components/accordion.css`、`components/autocomplete.css`、`components/avatar.css`、`components/button.css`、`components/calendar.css`、`components/carousel.css`、`components/choices.css`、`components/color-picker.css`、`components/combobox.css`、`components/command.css`、`components/dialog.css`、`components/drawer.css`、`components/file-input.css`、`components/hover-card.css`、`components/image-cropper.css`、`components/listbox.css`、`components/menu.css`、`components/menubar.css`、`components/meter.css`、`components/navigation-menu.css`、`components/number-input.css`、`components/otp-input.css`、`components/pagination.css`、`components/password-input.css`、`components/popover.css`、`components/progress.css`、`components/rating.css`、`components/resizable.css`、`components/scroll-area.css`、`components/select.css`、`components/separator.css`、`components/slider.css`、`components/table.css`、`components/tabs.css`、`components/timeline.css`、`components/toast.css`、`components/toggle.css`、`components/token-input.css`、`components/tooltip.css`、`components/trigger-menu.css`、`components/waterfall.css`、`compositions/agenda.css`、`compositions/file-tree.css`、`compositions/list-view.css`、`compositions/resizable-sidebar.css`、`compositions/segmented.css`、`compositions/settings.css`、`compositions/toolbar.css` |
| `data-disabled` | （存在即可） | `primitives/choice-mark.css`、`primitives/collection.css`、`primitives/field.css`、`primitives/menu-bar.css`、`primitives/selection-strip.css`、`primitives/tree-row.css`、`components/accordion.css`、`components/button.css`、`components/calendar.css`、`components/carousel.css`、`components/choices.css`、`components/color-picker.css`、`components/command.css`、`components/file-input.css`、`components/image-cropper.css`、`components/listbox.css`、`components/menubar.css`、`components/number-input.css`、`components/otp-input.css`、`components/pagination.css`、`components/password-input.css`、`components/rating.css`、`components/resizable.css`、`components/select.css`、`components/slider.css`、`components/toggle.css`、`components/token-input.css`、`compositions/file-tree.css`、`compositions/segmented.css`、`compositions/settings.css` |
| `data-readonly` | （存在即可） | `primitives/choice-mark.css`、`primitives/field.css`、`primitives/selection-strip.css`、`components/choices.css`、`components/number-input.css`、`components/rating.css`、`components/token-input.css`、`compositions/settings.css` |
| `data-checked` | （存在即可） | `primitives/choice-mark.css`、`primitives/selection-strip.css`、`components/choices.css`、`components/table.css` |
| `data-indeterminate` | （存在即可） | `primitives/choice-mark.css`、`components/progress.css` |
| `data-open` | （存在即可） | `primitives/collection.css`、`primitives/field.css`、`primitives/menu-bar.css`、`components/accordion.css`、`components/button.css`、`components/hover-card.css`、`components/menu.css`、`components/navigation-menu.css` |
| `data-highlighted` | （存在即可） | `primitives/collection.css`、`components/rating.css` |
| `data-pending` | （存在即可） | `primitives/collection.css`、`components/button.css`、`components/token-input.css` |
| `data-destructive` | （存在即可） | `primitives/collection.css` |
| `data-modality` | `keyboard` | `primitives/collection.css` |
| `data-size` | `sm`、`xs`、`lg`、`icon-sm`、`icon`、`md`、（存在即可） | `primitives/field.css`、`components/avatar.css`、`components/button.css`、`components/dialog.css`、`components/drawer.css`、`components/progress.css`、`components/toast.css`、`compositions/agenda.css` |
| `data-active` | （存在即可） | `primitives/field.css`、`components/otp-input.css` |
| `data-invalid` | （存在即可） | `primitives/field.css` |
| `data-type` | `literal`、`year`、`dayPeriod`、（存在即可）、`success`、`info`、`warning`、`error`、`loading` | `primitives/field.css`、`primitives/surface.css`、`components/toast.css` |
| `data-variant` | `secondary`、`split`、`primary`、`outline`、`ghost`、`solid`、`danger`、（存在即可）、`text`、`chevrons`、`counter`、`ring`、`color`、`line`、`compact`、`panel` | `primitives/field.css`、`primitives/selection-strip.css`、`components/badge.css`、`components/button.css`、`components/number-input.css`、`components/slider.css`、`components/tabs.css`、`components/toggle.css`、`compositions/chat.css`、`compositions/panel.css`、`compositions/settings.css` |
| `data-orientation` | `vertical`、`horizontal` | `primitives/rail.css`、`primitives/selection-strip.css`、`components/color-picker.css`、`components/menubar.css`、`components/navigation-menu.css`、`components/number-input.css`、`components/resizable.css`、`components/scroll-area.css`、`components/separator.css`、`components/slider.css`、`components/tabs.css`、`components/timeline.css`、`components/toggle.css`、`compositions/segmented.css`、`compositions/stepper.css` |
| `data-selected` | （存在即可）、`true` | `primitives/selection-strip.css`、`primitives/tree-row.css`、`components/calendar.css`、`components/carousel.css`、`components/color-picker.css`、`components/listbox.css`、`components/table.css`、`components/token-input.css`、`components/waterfall.css`、`compositions/file-tree.css` |
| `data-activation-direction` | `none` | `primitives/selection-strip.css`、`components/tabs.css` |
| `data-starting-style` | （存在即可） | `primitives/surface.css`、`components/accordion.css`、`components/dialog.css`、`components/toast.css` |
| `data-ending-style` | （存在即可） | `primitives/surface.css`、`components/accordion.css`、`components/dialog.css`、`components/toast.css` |
| `data-instant` | （存在即可） | `primitives/surface.css` |
| `data-current` | （存在即可） | `primitives/tree-row.css`、`components/navigation-menu.css`、`components/pagination.css`、`components/timeline.css` |
| `data-expanded` | （存在即可） | `primitives/tree-row.css`、`components/toast.css`、`components/waterfall.css` |
| `data-disclosure-icon` | `side` | `components/accordion.css` |
| `data-loading` | （存在即可） | `components/autocomplete.css` |
| `data-tone` | `accent`、`success`、`warning`、`danger`、`info`、（存在即可） | `components/badge.css`、`components/button.css`、`components/meter.css`、`compositions/item-cards.css`、`compositions/notice.css` |
| `data-block` | （存在即可） | `components/button.css`、`compositions/segmented.css`、`compositions/toolbar.css` |
| `data-pressed` | （存在即可） | `components/button.css`、`components/toggle.css` |
| `data-outside` | （存在即可） | `components/calendar.css`、`components/waterfall.css` |
| `data-today` | （存在即可） | `components/calendar.css`、`compositions/agenda.css` |
| `data-range-start` | （存在即可） | `components/calendar.css` |
| `data-range-end` | （存在即可） | `components/calendar.css` |
| `data-range-middle` | （存在即可） | `components/calendar.css` |
| `data-unavailable` | （存在即可） | `components/calendar.css` |
| `data-playing` | （存在即可） | `components/carousel.css` |
| `data-channel` | `alpha` | `components/color-picker.css` |
| `data-side` | `bottom`、`top`、`left`、`right` | `components/drawer.css`、`components/hover-card.css` |
| `data-dragging` | （存在即可） | `components/drawer.css`、`components/file-input.css`、`components/image-cropper.css`、`components/resizable.css`、`components/scroll-area.css`、`components/slider.css` |
| `data-drag-reject` | （存在即可） | `components/file-input.css` |
| `data-shape` | `circle` | `components/image-cropper.css`、`components/progress.css` |
| `data-has-icons` | （存在即可） | `components/listbox.css` |
| `data-has-icon` | （存在即可） | `components/listbox.css` |
| `data-visible` | （存在即可） | `components/navigation-menu.css`、`components/scroll-area.css` |
| `data-fake-caret` | （存在即可） | `components/otp-input.css` |
| `data-complete` | （存在即可） | `components/progress.css` |
| `data-filled` | （存在即可） | `components/rating.css` |
| `data-partial` | （存在即可） | `components/rating.css` |
| `data-hovering` | （存在即可） | `components/resizable.css`、`components/scroll-area.css` |
| `data-overflow-x` | （存在即可） | `components/scroll-area.css` |
| `data-overflow-y` | （存在即可） | `components/scroll-area.css` |
| `data-scrolling` | （存在即可） | `components/scroll-area.css` |
| `data-placeholder` | （存在即可） | `components/select.css` |
| `data-index` | `1` | `components/slider.css` |
| `data-selection` | `accent` | `components/table.css` |
| `data-density` | `compact` | `components/table.css`、`compositions/file-tree.css`、`compositions/kanban.css` |
| `data-sticky` | （存在即可） | `components/table.css`、`compositions/navbar.css` |
| `data-last` | （存在即可） | `components/timeline.css` |
| `data-first` | （存在即可） | `components/timeline.css` |
| `data-align` | `center` | `components/toast.css` |
| `data-front` | （存在即可） | `components/toast.css` |
| `data-swiping` | （存在即可） | `components/toast.css` |
| `data-empty` | （存在即可） | `components/token-input.css`、`components/trigger-menu.css` |
| `data-token-type` | `mention` | `components/token-input.css` |
| `data-unresolved` | （存在即可） | `components/token-input.css` |
| `data-compact` | （存在即可） | `compositions/agenda.css` |
| `data-lines` | `2` | `compositions/agenda.css` |
| `data-allday` | （存在即可） | `compositions/agenda.css` |
| `data-state` | `past`、`declined`、`pass`、`fail` | `compositions/agenda.css`、`compositions/release-panel.css` |
| `data-view` | `day` | `compositions/agenda.css` |
| `data-sidebar` | `inset`、`floating` | `compositions/app-shell.css` |
| `data-scroll` | `content`、`page` | `compositions/app-shell.css` |
| `data-sidebar-open` | （存在即可） | `compositions/app-shell.css` |
| `data-series` | `1`、`2`、`3` | `compositions/charts.css` |
| `data-slice` | `1`、`2`、`3` | `compositions/charts.css` |
| `data-over` | （存在即可） | `compositions/kanban.css` |
| `data-drop` | （存在即可） | `compositions/kanban.css` |
| `data-project` | `设计系统`、`发布面板`、`计费后台` | `compositions/kanban.css` |
| `data-late` | （存在即可） | `compositions/kanban.css` |
| `data-layout` | `list` | `compositions/kpi.css` |
| `data-column` | `member`、`active`、`role` | `compositions/list-view.css` |
| `data-suspended` | （存在即可） | `compositions/list-view.css` |
| `data-bordered` | （存在即可） | `compositions/navbar.css` |
| `data-left` | （存在即可） | `compositions/release-panel.css` |
| `data-resizable-sidebar-edge` | `end` | `compositions/resizable-sidebar.css` |
| `data-collapsed` | （存在即可） | `compositions/resizable-sidebar.css`、`compositions/sidebar.css` |
| `data-resizing-transition` | （存在即可） | `compositions/resizable-sidebar.css` |
| `data-status` | `done`、`current`、`error` | `compositions/stepper.css` |

## 已样式化的 SDK 部件

按 `data-slot` 列出当前有外观规则的 SDK 部件；没有列出的部件会保持 SDK 的原始 DOM，没有本主题的视觉。

| `data-slot` | 定义位置 |
| --- | --- |
| `checkbox` | `primitives/choice-mark.css`、`components/choices.css`、`components/table.css` |
| `tree-checkbox` | `primitives/choice-mark.css`、`primitives/tree-row.css` |
| `radio` | `primitives/choice-mark.css`、`components/choices.css` |
| `checkbox-indicator` | `primitives/choice-mark.css` |
| `radio-indicator` | `primitives/choice-mark.css` |
| `select-content` | `primitives/collection.css`、`primitives/surface.css`、`components/select.css` |
| `combobox-content` | `primitives/collection.css`、`primitives/surface.css` |
| `autocomplete-content` | `primitives/collection.css`、`primitives/surface.css` |
| `trigger-menu-content` | `primitives/collection.css`、`primitives/surface.css` |
| `menu-content` | `primitives/collection.css`、`primitives/menu-bar.css`、`primitives/surface.css`、`components/button.css`、`components/menu.css`、`components/menubar.css` |
| `select-list` | `primitives/collection.css`、`components/select.css` |
| `combobox-list` | `primitives/collection.css` |
| `autocomplete-list` | `primitives/collection.css` |
| `trigger-menu-list` | `primitives/collection.css` |
| `select-empty` | `primitives/collection.css` |
| `combobox-empty` | `primitives/collection.css` |
| `autocomplete-empty` | `primitives/collection.css` |
| `menu-trigger` | `primitives/collection.css`、`primitives/menu-bar.css`、`components/button.css`、`components/menu.css`、`components/menubar.css` |
| `menu-item` | `primitives/collection.css`、`components/menu.css` |
| `trigger-menu-item` | `primitives/collection.css`、`components/trigger-menu.css` |
| `menu-checkbox-item` | `primitives/collection.css`、`components/menu.css` |
| `menu-radio-item` | `primitives/collection.css`、`components/menu.css` |
| `select-item` | `primitives/collection.css` |
| `combobox-item` | `primitives/collection.css` |
| `autocomplete-item` | `primitives/collection.css` |
| `listbox-item` | `primitives/collection.css`、`components/listbox.css` |
| `command-item` | `primitives/collection.css` |
| `menu-item-icon` | `primitives/collection.css`、`components/menu.css` |
| `trigger-menu-item-icon` | `primitives/collection.css` |
| `select-item-icon` | `primitives/collection.css` |
| `select-value-icon` | `primitives/collection.css` |
| `listbox-item-icon` | `primitives/collection.css` |
| `autocomplete-item-icon` | `primitives/collection.css` |
| `command-item-icon` | `primitives/collection.css` |
| `listbox-item-indicator` | `primitives/collection.css` |
| `menu-item-indicator` | `primitives/collection.css` |
| `select-item-indicator` | `primitives/collection.css` |
| `combobox-item-indicator` | `primitives/collection.css` |
| `listbox-separator` | `primitives/collection.css` |
| `autocomplete-separator` | `primitives/collection.css` |
| `menu-separator` | `primitives/collection.css` |
| `select-separator` | `primitives/collection.css` |
| `combobox-separator` | `primitives/collection.css` |
| `command-separator` | `primitives/collection.css` |
| `listbox-group-label` | `primitives/collection.css` |
| `autocomplete-group-label` | `primitives/collection.css` |
| `menu-group-label` | `primitives/collection.css` |
| `select-group-label` | `primitives/collection.css` |
| `combobox-group-label` | `primitives/collection.css` |
| `command-group-label` | `primitives/collection.css` |
| `combobox-item-text` | `primitives/collection.css` |
| `autocomplete-item-text` | `primitives/collection.css`、`components/autocomplete.css` |
| `command-item-text` | `primitives/collection.css` |
| `field` | `primitives/field.css` |
| `field-label` | `primitives/field.css` |
| `select-label` | `primitives/field.css` |
| `combobox-label` | `primitives/field.css` |
| `autocomplete-label` | `primitives/field.css` |
| `field-description` | `primitives/field.css` |
| `input` | `primitives/field.css`、`compositions/settings.css` |
| `textarea` | `primitives/field.css` |
| `field-control` | `primitives/field.css` |
| `input-group` | `primitives/field.css`、`components/select.css` |
| `combobox-chips` | `primitives/field.css`、`components/combobox.css` |
| `number-input-group` | `primitives/field.css`、`components/number-input.css` |
| `password-input` | `primitives/field.css`、`components/password-input.css` |
| `token-input-editor` | `primitives/field.css`、`components/token-input.css` |
| `otp-input-slot` | `primitives/field.css`、`components/otp-input.css` |
| `select-input` | `primitives/field.css`、`components/select.css` |
| `select-trigger` | `primitives/field.css`、`components/select.css`、`compositions/list-view.css`、`compositions/settings.css` |
| `trigger-menu-trigger` | `primitives/field.css` |
| `date-input` | `primitives/field.css` |
| `time-input` | `primitives/field.css` |
| `input-clear` | `primitives/field.css`、`components/button.css` |
| `combobox-chip-remove` | `primitives/field.css`、`components/button.css`、`components/combobox.css` |
| `combobox-input` | `primitives/field.css`、`components/combobox.css` |
| `date-picker-input` | `primitives/field.css` |
| `date-input-segment` | `primitives/field.css` |
| `time-input-segment` | `primitives/field.css` |
| `number-input-increment` | `primitives/field.css`、`components/number-input.css` |
| `number-input-decrement` | `primitives/field.css`、`components/number-input.css` |
| `date-picker-trigger` | `primitives/field.css` |
| `field-set` | `primitives/field.css` |
| `field-legend` | `primitives/field.css` |
| `field-group` | `primitives/field.css` |
| `field-error` | `primitives/field.css` |
| `combobox-trigger` | `primitives/field.css` |
| `autocomplete-trigger` | `primitives/field.css` |
| `menubar` | `primitives/menu-bar.css`、`components/button.css`、`components/menubar.css` |
| `navigation-menu-trigger` | `primitives/menu-bar.css`、`components/navigation-menu.css` |
| `timeline` | `primitives/rail.css`、`components/timeline.css` |
| `segmented-control` | `primitives/selection-strip.css`、`compositions/agenda.css`、`compositions/segmented.css` |
| `tabs` | `primitives/selection-strip.css`、`components/tabs.css` |
| `tabs-list` | `primitives/selection-strip.css`、`components/tabs.css` |
| `segmented-control-item` | `primitives/selection-strip.css`、`compositions/agenda.css`、`compositions/segmented.css`、`compositions/toolbar.css` |
| `tabs-tab` | `primitives/selection-strip.css` |
| `segmented-control-indicator` | `primitives/selection-strip.css`、`compositions/segmented.css` |
| `tabs-indicator` | `primitives/selection-strip.css`、`components/tabs.css` |
| `popover-content` | `primitives/surface.css`、`components/popover.css` |
| `tooltip-content` | `primitives/surface.css`、`components/tooltip.css` |
| `dialog-content` | `primitives/surface.css`、`components/dialog.css` |
| `alert-dialog-content` | `primitives/surface.css`、`components/dialog.css` |
| `drawer-content` | `primitives/surface.css`、`components/drawer.css` |
| `toast` | `primitives/surface.css`、`components/toast.css` |
| `command` | `primitives/surface.css`、`components/command.css` |
| `calendar` | `primitives/surface.css`、`components/calendar.css` |
| `hover-card-content` | `primitives/surface.css`、`components/hover-card.css` |
| `date-picker-content` | `primitives/surface.css`、`components/calendar.css` |
| `navigation-menu-viewport` | `primitives/surface.css`、`components/navigation-menu.css` |
| `navigation-menu-content` | `primitives/surface.css`、`components/navigation-menu.css` |
| `tree` | `primitives/tree-row.css` |
| `tree-item` | `primitives/tree-row.css`、`compositions/file-tree.css` |
| `tree-label` | `primitives/tree-row.css`、`compositions/file-tree.css` |
| `tree-indicator` | `primitives/tree-row.css` |
| `tree-group` | `primitives/tree-row.css` |
| `accordion-item` | `components/accordion.css` |
| `accordion-header` | `components/accordion.css` |
| `accordion-trigger` | `components/accordion.css` |
| `collapsible-trigger` | `components/accordion.css` |
| `accordion-panel` | `components/accordion.css` |
| `collapsible-panel` | `components/accordion.css` |
| `autocomplete-status` | `components/autocomplete.css` |
| `avatar` | `components/avatar.css` |
| `avatar-image` | `components/avatar.css` |
| `avatar-fallback` | `components/avatar.css` |
| `button` | `components/button.css`、`components/drawer.css`、`compositions/agenda.css` |
| `tooltip-trigger` | `components/button.css` |
| `toggle` | `components/button.css`、`components/toggle.css` |
| `image-cropper-rotate` | `components/button.css`、`components/image-cropper.css` |
| `image-cropper-flip` | `components/button.css`、`components/image-cropper.css` |
| `popover-trigger` | `components/button.css` |
| `popover-close` | `components/button.css` |
| `dialog-trigger` | `components/button.css` |
| `dialog-close` | `components/button.css`、`components/dialog.css` |
| `alert-dialog-trigger` | `components/button.css` |
| `alert-dialog-close` | `components/button.css`、`components/dialog.css` |
| `calendar-previous` | `components/button.css`、`components/calendar.css` |
| `calendar-next` | `components/button.css`、`components/calendar.css` |
| `toast-action` | `components/button.css`、`components/toast.css` |
| `toast-close` | `components/button.css`、`components/toast.css` |
| `pagination-previous` | `components/button.css`、`components/pagination.css` |
| `pagination-next` | `components/button.css`、`components/pagination.css` |
| `pagination-first` | `components/button.css`、`components/pagination.css` |
| `pagination-last` | `components/button.css`、`components/pagination.css` |
| `pagination-link` | `components/button.css`、`components/pagination.css` |
| `calendar-heading` | `components/calendar.css` |
| `calendar-month-select` | `components/calendar.css` |
| `calendar-year-select` | `components/calendar.css` |
| `calendar-grid` | `components/calendar.css` |
| `calendar-weekday` | `components/calendar.css` |
| `calendar-day` | `components/calendar.css` |
| `date-picker-preset` | `components/calendar.css` |
| `carousel` | `components/carousel.css` |
| `carousel-viewport` | `components/carousel.css` |
| `carousel-content` | `components/carousel.css` |
| `carousel-item` | `components/carousel.css` |
| `carousel-previous` | `components/carousel.css` |
| `carousel-next` | `components/carousel.css` |
| `carousel-indicator-group` | `components/carousel.css` |
| `carousel-indicator` | `components/carousel.css` |
| `carousel-play-toggle` | `components/carousel.css` |
| `switch` | `components/choices.css` |
| `switch-thumb` | `components/choices.css` |
| `color-picker` | `components/color-picker.css` |
| `color-picker-area` | `components/color-picker.css` |
| `color-picker-area-canvas` | `components/color-picker.css` |
| `color-picker-area-thumb` | `components/color-picker.css` |
| `color-picker-slider-thumb` | `components/color-picker.css` |
| `color-picker-slider` | `components/color-picker.css` |
| `color-picker-swatch` | `components/color-picker.css` |
| `color-picker-swatch-item` | `components/color-picker.css` |
| `color-picker-swatches` | `components/color-picker.css` |
| `color-picker-input` | `components/color-picker.css` |
| `color-picker-channel-input` | `components/color-picker.css` |
| `combobox-chip` | `components/combobox.css` |
| `command-list` | `components/command.css` |
| `command-shortcut` | `components/command.css` |
| `command-empty` | `components/command.css` |
| `dialog-backdrop` | `components/dialog.css` |
| `alert-dialog-backdrop` | `components/dialog.css` |
| `dialog-title` | `components/dialog.css` |
| `alert-dialog-title` | `components/dialog.css` |
| `dialog-description` | `components/dialog.css` |
| `alert-dialog-description` | `components/dialog.css` |
| `drawer-backdrop` | `components/drawer.css` |
| `drawer-title` | `components/drawer.css` |
| `drawer-description` | `components/drawer.css` |
| `drawer-handle` | `components/drawer.css` |
| `file-input` | `components/file-input.css` |
| `file-input-dropzone` | `components/file-input.css` |
| `file-input-trigger` | `components/file-input.css` |
| `file-input-list` | `components/file-input.css` |
| `file-input-item` | `components/file-input.css` |
| `file-input-item-remove` | `components/file-input.css` |
| `hover-card-trigger` | `components/hover-card.css` |
| `hover-card-arrow` | `components/hover-card.css` |
| `image-cropper` | `components/image-cropper.css` |
| `image-cropper-viewport` | `components/image-cropper.css` |
| `image-cropper-selection` | `components/image-cropper.css` |
| `image-cropper-grid` | `components/image-cropper.css` |
| `image-cropper-handle` | `components/image-cropper.css` |
| `image-cropper-zoom` | `components/image-cropper.css` |
| `listbox` | `components/listbox.css` |
| `menu-group` | `components/menu.css` |
| `menu-radio-group` | `components/menu.css` |
| `menu-shortcut` | `components/menu.css` |
| `meter` | `components/meter.css`、`components/progress.css` |
| `meter-value` | `components/meter.css`、`components/progress.css` |
| `meter-track` | `components/meter.css`、`components/progress.css` |
| `navigation-menu` | `components/navigation-menu.css` |
| `navigation-menu-list` | `components/navigation-menu.css` |
| `navigation-menu-item` | `components/navigation-menu.css` |
| `navigation-menu-indicator` | `components/navigation-menu.css` |
| `navigation-menu-link` | `components/navigation-menu.css` |
| `navigation-menu-link-icon` | `components/navigation-menu.css` |
| `hint` | `components/navigation-menu.css` |
| `number-input` | `components/number-input.css` |
| `number-input-control` | `components/number-input.css` |
| `number-input-scrub-area` | `components/number-input.css` |
| `number-input-scrub-area-cursor` | `components/number-input.css` |
| `otp-input` | `components/otp-input.css` |
| `otp-input-group` | `components/otp-input.css` |
| `otp-input-control` | `components/otp-input.css` |
| `otp-input-separator` | `components/otp-input.css` |
| `pagination` | `components/pagination.css` |
| `pagination-list` | `components/pagination.css` |
| `pagination-item` | `components/pagination.css` |
| `pagination-ellipsis` | `components/pagination.css` |
| `password-input-control` | `components/password-input.css` |
| `password-input-toggle` | `components/password-input.css` |
| `popover-title` | `components/popover.css` |
| `popover-description` | `components/popover.css` |
| `progress` | `components/progress.css` |
| `progress-label` | `components/progress.css` |
| `meter-label` | `components/progress.css` |
| `progress-value` | `components/progress.css` |
| `progress-track` | `components/progress.css` |
| `progress-indicator` | `components/progress.css` |
| `meter-indicator` | `components/progress.css` |
| `rating` | `components/rating.css` |
| `rating-item` | `components/rating.css` |
| `rating-radio` | `components/rating.css` |
| `resizable-handle` | `components/resizable.css` |
| `scroll-area` | `components/scroll-area.css` |
| `scroll-area-viewport` | `components/scroll-area.css` |
| `scroll-area-scrollbar` | `components/scroll-area.css` |
| `scroll-area-thumb` | `components/scroll-area.css` |
| `scroll-area-scroll-to-end` | `components/scroll-area.css` |
| `select-value` | `components/select.css` |
| `separator` | `components/separator.css` |
| `slider` | `components/slider.css` |
| `slider-control` | `components/slider.css` |
| `slider-track` | `components/slider.css` |
| `slider-indicator` | `components/slider.css` |
| `slider-thumb` | `components/slider.css` |
| `slider-value` | `components/slider.css` |
| `tabs-panel` | `components/tabs.css` |
| `timeline-item` | `components/timeline.css` |
| `timeline-marker` | `components/timeline.css` |
| `timeline-connector` | `components/timeline.css` |
| `timeline-time` | `components/timeline.css` |
| `timeline-title` | `components/timeline.css` |
| `timeline-description` | `components/timeline.css` |
| `toast-region` | `components/toast.css` |
| `toast-list` | `components/toast.css` |
| `toast-title` | `components/toast.css` |
| `toast-description` | `components/toast.css` |
| `toggle-group` | `components/toggle.css` |
| `toggle-icon` | `components/toggle.css` |
| `token-input` | `components/token-input.css` |
| `token-input-host` | `components/token-input.css` |
| `token-input-token` | `components/token-input.css` |
| `token-input-token-remove` | `components/token-input.css` |
| `trigger-menu-status` | `components/trigger-menu.css` |
| `trigger-menu-empty` | `components/trigger-menu.css` |
| `trigger-menu-hint` | `components/trigger-menu.css` |
| `waterfall` | `components/waterfall.css` |
| `waterfall-header-row` | `components/waterfall.css` |
| `waterfall-row` | `components/waterfall.css` |
| `waterfall-column-header` | `components/waterfall.css` |
| `waterfall-row-header` | `components/waterfall.css` |
| `waterfall-cell` | `components/waterfall.css` |
| `waterfall-tick` | `components/waterfall.css` |
| `waterfall-mark` | `components/waterfall.css` |
| `waterfall-bar` | `components/waterfall.css` |
| `waterfall-indicator` | `components/waterfall.css` |
| `waterfall-axis` | `components/waterfall.css` |
| `resizable-panel` | `compositions/resizable-sidebar.css` |
