# <img src="./public/favicon.svg" alt="" width="32" height="32" align="absmiddle"> Snowdrop UI

React 19 的 [UI SDK](https://ui-sdk.dev) 主题层。SDK 负责交互、状态和浮层定位。Snowdrop UI 提供组件样式，默认扁平，可换皮肤。

[![npm version](https://img.shields.io/npm/v/snowdrop-ui.svg)](https://www.npmjs.com/package/snowdrop-ui)
[![license](https://img.shields.io/npm/l/snowdrop-ui.svg)](https://github.com/fangtimmy/snowdrop-ui/blob/main/LICENSE)

## 安装

```sh
bun add snowdrop-ui @ui-sdk/react@0.1.0-beta.26 @ui-sdk/core@0.1.0-beta.26
```

## 使用

在全局 CSS 中导入主题。不要同时加载 `@ui-sdk/core/web.css`。

```css
@import 'snowdrop-ui/styles.css';
```

给 `<html>` 加上 `data-ui`。

```html
<html data-ui lang="zh-CN">
```

从 SDK 导入按钮。

```tsx
import { Button } from '@ui-sdk/react/button';

export default function App() {
  return <Button data-variant="primary">保存</Button>;
}
```

## 文档

- [快速开始](https://fangtimmy.github.io/snowdrop-ui/) · [组件总览](https://fangtimmy.github.io/snowdrop-ui/components) · [模板总览](https://fangtimmy.github.io/snowdrop-ui/templates) · [可访问性](https://fangtimmy.github.io/snowdrop-ui/accessibility)
- [主题与皮肤](https://fangtimmy.github.io/snowdrop-ui/theming) · [皮肤工坊](https://fangtimmy.github.io/snowdrop-ui/skins) · [样式参考](https://fangtimmy.github.io/snowdrop-ui/reference)
- [docs/components.md](https://github.com/fangtimmy/snowdrop-ui/blob/main/docs/components.md)：组件标记写法、公开类名和 `data-*` 取值
- [docs/design-rules.md](https://github.com/fangtimmy/snowdrop-ui/blob/main/docs/design-rules.md)：尺寸、圆角、字号和状态规则
- [CHANGELOG.md](https://github.com/fangtimmy/snowdrop-ui/blob/main/CHANGELOG.md)：每个版本的变更

## 要求

React 19 和 React DOM 19。`@ui-sdk/react`、`@ui-sdk/core` 的验证版本均为 `0.1.0-beta.26`。浏览器最低版本为 Chrome 123、Safari 17.5、Firefox 146。

## 许可证

[MIT](https://github.com/fangtimmy/snowdrop-ui/blob/main/LICENSE)，版权归 Timmy Fang。
