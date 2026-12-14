# 可访问性

主题层只给状态上外观。焦点管理、键盘操作、浮层定位、ARIA 和状态属性（`data-pending`、`aria-busy`、`aria-invalid`、`data-highlighted` 等）都由 UI SDK 负责，这一层不新增也不拦截交互。

## 你需要做的

- 根元素写 `data-ui`。
- 用真实语义：`label` 关联控件、表格写 `caption`、图标按钮写 `aria-label`。
- 错误和禁用用真实属性：`aria-invalid`、`aria-describedby`、`disabled`，不要用类名假装状态。
- 覆盖颜色变量后自己复核对比度：正文 4.5:1，大字号和图形 3:1。

## 已知限制

屏幕阅读器和真机触屏还没有做过系统审计。自动化检查覆盖的是浅深两套主题下的 WCAG A/AA 规则，包括页面初始状态和各类浮层打开后的状态。
