# 快速开始

在 React 19 中导入样式，给根元素加 `data-ui`，即可使用 UI SDK 组件。

## 安装

```sh
bun add snowdrop-ui @ui-sdk/react @ui-sdk/core
```

UI SDK 和 React 19 是 peer 依赖，版本由你的应用锁定。当前验证的 SDK 版本是 `0.1.0-beta.25`。

## 导入

```css
@import 'snowdrop-ui/styles.css';
```

不要同时导入 SDK 的默认主题 `@ui-sdk/core/web.css`——两套主题会为同一个选择器写值，先导入的那份被后导入的覆盖，结果取决于打包顺序。

`styles.css` 自己声明了层顺序；如果你逐文件导入，就在样式表最前面写同一套层：

```css
@layer ui-sdk, tokens, base, components, compositions;
```

## 根元素

样式只在 `data-ui` 范围内生效：

```tsx
<html data-ui lang="zh-CN">
```

## 第一个按钮

在已加载样式的 React 19 应用中，新建 `SaveButton.tsx`。点击按钮后，文字会从“保存”变成“已保存”。

```tsx
import { useState } from 'react';
import { Button } from '@ui-sdk/react/button';

export default function SaveButton() {
  const [saved, setSaved] = useState(false);
  return (
    <Button data-variant="primary" onClick={() => setSaved(true)}>
      {saved ? '已保存' : '保存'}
    </Button>
  );
}
```

[查看按钮的尺寸、状态和属性](https://fangtimmy.github.io/snowdrop-ui/components/buttons)

## 配色

默认跟随系统。在根元素写 `data-theme` 可以固定：

```tsx
<html data-ui data-theme="dark">
```

覆盖变量和换皮肤都在 `snowdrop-ui/styles.css` 之后加载，不需要 React 包装，也不需要 Provider。

## 安全区

浮层和 Toast 会让开 `env(safe-area-inset-*)`。这要求 viewport meta 写 `viewport-fit=cover`，否则这些值恒为 `0`：

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
```

## 浏览器下限

样式需要 `@scope`、`light-dark()` 和 `:has()`：

| 浏览器 | 最低版本 |
| --- | --- |
| Chrome | 123 |
| Safari | 17.5 |
| Firefox | 146 |
