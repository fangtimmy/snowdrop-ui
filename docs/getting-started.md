# 开始

一个 React 19 应用接上 Snowdrop UI 需要做三件事：装包、导入一张样式表、给根元素加 `data-ui`。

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
