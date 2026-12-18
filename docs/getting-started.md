# 快速开始

以下以 Vite 的 React 19 + TypeScript 项目为例。

## 安装

```sh
bun add snowdrop-ui @ui-sdk/react@0.1.0-beta.26 @ui-sdk/core@0.1.0-beta.26
```

`react`、`react-dom` 和两个 SDK 包都是 peer 依赖。两个 SDK 包的验证版本均为 `0.1.0-beta.26`。

## 导入样式

用下面这行替换 `src/index.css` 的示例样式。确认 `src/main.tsx` 中有 `import './index.css'`。

```css
@import 'snowdrop-ui/styles.css';
```

`styles.css` 已声明层顺序 `ui-sdk, tokens, base, primitives, components, compositions`。未分层的普通样式优先于层内的普通样式。不要同时加载 SDK 默认主题 `@ui-sdk/core/web.css`。

在 `index.html` 中给 `<html>` 加上 `data-ui`，让浮层也能用到组件样式。即使没有 `data-ui`，主题也会重置 `html` 和 `body` 的外边距与高度。

```html
<html data-ui lang="zh-CN">
```

## 第一个按钮

用下面的代码替换 `src/App.tsx`。按钮默认高 36px，点击后显示“已保存”。

```tsx
import { useState } from 'react';
import { Button } from '@ui-sdk/react/button';

export default function App() {
  const [saved, setSaved] = useState(false);
  return (
    <Button data-variant="primary" onClick={() => setSaved(true)}>
      {saved ? '已保存' : '保存'}
    </Button>
  );
}
```

[按钮尺寸与状态](https://fangtimmy.github.io/snowdrop-ui/components/buttons) · [Button 属性](https://fangtimmy.github.io/snowdrop-ui/components/buttons#Button) · [主题与皮肤](theming.md)

需要[侧栏折叠动效](https://github.com/fangtimmy/snowdrop-ui/blob/main/docs/components.md#布局与分栏)时，从 `snowdrop-ui/resizable-sidebar` 导入 `createResizableSidebarMotion`。

## 安全区

全屏布局可在已有的 viewport 标签中加上 `viewport-fit=cover`。部分浮层和 Toast 会用 `env(safe-area-inset-*)` 调整尺寸或边距。

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
```

## 浏览器下限

样式需要 `@scope`、`light-dark()` 和 `:has()`。

| 浏览器 | 最低版本 |
| --- | --- |
| Chrome | 123 |
| Safari | 17.5 |
| Firefox | 146 |
