# 可访问性

UI SDK 负责键盘交互、焦点和组件状态。Snowdrop UI 提供对应的样式。接入时还需要为控件命名、关联错误信息，并检查操作顺序。

## 名称和错误提示

给每个输入框关联可见标签。错误出现时，用 `aria-invalid` 标记字段，并用 `aria-describedby` 关联能指导用户修正输入的文字。`useId` 让同一页的多个实例各自关联自己的提示。

```tsx
import { useId } from 'react';

export function EmailField({ error }: { error?: string }) {
  const id = useId();
  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>邮箱</label>
      <input
        className="input" id={id} type="email" autoComplete="email"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? id + '-error' : undefined}
      />
      {error && <span className="field-error" id={id + '-error'}>{error}</span>}
    </div>
  );
}
```

仅显示图标的按钮要有明确的 `aria-label`，例如“清空搜索”。装饰图标用 `aria-hidden="true"`。不可操作的按钮使用 `disabled`。

## 只用键盘检查

- 按 Tab 和 Shift+Tab，确认焦点可见、顺序合理，能进入并离开可滚动区域。
- 打开[对话框](https://fangtimmy.github.io/snowdrop-ui/components/dialog)，检查焦点进入弹窗。按 Esc 关闭后，焦点应回到打开它的按钮。
- 在[标签页](https://fangtimmy.github.io/snowdrop-ui/components/tabs)中用方向键移动。确认文字、选中项和面板内容一致。

## 配色与动效

覆盖变量后分别检查浅色和深色。普通文字对比度至少为 4.5∶1，大字号文字和辨认控件所需的图形至少为 3∶1。错误和选中状态应有文字或图形提示。

启用系统的减少动态效果选项后，确认[侧栏](https://fangtimmy.github.io/snowdrop-ui/components/resizable)仍能收起和展开。用系统高对比度模式检查勾选、选中和键盘焦点。

自动化测试覆盖部分 WCAG A/AA 规则和键盘路径。屏幕阅读器与真机触屏尚未经过系统审计。
