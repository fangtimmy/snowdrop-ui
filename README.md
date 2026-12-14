# Snowdrop UI

React 19 的 [UI SDK](https://ui-sdk.dev) 主题层：交互、状态和浮层定位来自 SDK，颜色、密度、描边、动效和视觉变体由这套样式决定；默认扁平外观，可按文件替换皮肤。

[![npm version](https://img.shields.io/npm/v/snowdrop-ui.svg)](https://www.npmjs.com/package/snowdrop-ui)
[![license](https://img.shields.io/npm/l/snowdrop-ui.svg)](https://github.com/fangtimmy/snowdrop-ui/blob/main/LICENSE)

## 安装

```sh
bun add snowdrop-ui @ui-sdk/react @ui-sdk/core
```

## 使用

```css
@import 'snowdrop-ui/styles.css';
```

```tsx
<html data-ui lang="zh-CN">
```

控件直接来自 SDK，不需要额外的类名或包装：

```tsx
import { Button } from '@ui-sdk/react/button';

<Button data-variant="primary">保存</Button>
```

换外观是再导入一张样式表，变量覆盖写在它之后：

```css
@import 'snowdrop-ui/styles.css';
@import 'snowdrop-ui/skins/soft.css';
```

## 文档

- [文档站](https://fangtimmy.github.io/snowdrop-ui/)：开始、主题与皮肤、皮肤工坊、组件、Token 参考
- [docs/components.md](https://github.com/fangtimmy/snowdrop-ui/blob/main/docs/components.md)：组件标记写法、公开类名和 `data-*` 取值
- [docs/design-rules.md](https://github.com/fangtimmy/snowdrop-ui/blob/main/docs/design-rules.md)：尺寸、圆角、字号和状态规则
- [CHANGELOG.md](https://github.com/fangtimmy/snowdrop-ui/blob/main/CHANGELOG.md)：每个版本的变更

## 要求

React 19、`@ui-sdk/react` `0.1.0-beta.25`（验证版本）、Chrome 123 / Safari 17.5 / Firefox 146 起。

## 许可证

[MIT](https://github.com/fangtimmy/snowdrop-ui/blob/main/LICENSE)，版权归 Timmy Fang。
