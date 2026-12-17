# 参与开发

面向要改样式、加皮肤或发版的贡献者。组件用法见 [docs/components.md](docs/components.md)，生成的 token 与公开接口见 [docs/reference.md](docs/reference.md)。

## 本地命令

```sh
bun install
bun run typecheck          # tsc --noEmit
bun run lint               # oxlint --deny-warnings
bun run tokens             # 每个 var() 都有声明，颜色只在色板层
bun run docs               # 从 styles/ 重新生成 docs/reference.md
bun run build              # vite 构建手册，输出到 dist/
bun run props              # 从 SDK 声明生成 src/generated/props/
bun run test               # 构建后检查交互、皮肤、文档和独立示例
```

## 测试

日常开发不要求本地跑全套测试，按改动范围选择检查。细则和浏览器下限见 [docs/browser-baseline.md](docs/browser-baseline.md)。

| 层 | 文件 | 断言什么 | 跑在哪 |
| --- | --- | --- | --- |
| 契约 | `tests/docs.ts`、`scripts/tokens.ts` | 文档与样式一致、`var()` 都能解析、颜色只在 `styles/tokens.css` 和 `styles/skins/`、尺寸读 token | 不需要浏览器 |
| 状态 | `tests/browser.ts` | 属性、焦点、取值、可见性、键盘、axe | 默认 Chromium，其他引擎按需 |

浏览器测试用 Playwright 自带的 Chromium，第一次运行前需要 `bunx playwright install chromium`。要换引擎用 `BROWSER`（`chromium` | `firefox` | `webkit`），给出可执行文件路径用 `CHROMIUM_PATH`：

```sh
BROWSER=webkit bun run test:built
CHROMIUM_PATH=/opt/google/chrome/chrome bun run test
```

写测试只有四条规矩：

1. **不写 `waitForTimeout`。** 等状态，等不到就失败。用时间当条件，等于把测试绑在这台机器的速度上。
2. **断言终态，不断言中途。** 过渡、折叠、指示条移动的中间帧不测。
3. **数字要么和 token 比，要么 `toBeCloseTo`。** 写死 `toBe(32)` 在下次调阶梯时就成了改数字的活。
4. **改组件必须截图目检。** `bun run look slider variants` 构建最新手册并只截取指定示例，`bun run look slider` 截取该组件的全部示例。打开输出的临时图片，检查改动涉及的状态。交互测试可按用例名筛选，如 `bun test --timeout 60000 -t 'slider variants' ./tests/browser.ts`。

`tests/browser.ts` 中用 `pageTest(name, async (page) => …)` 获取独立页面，每条用例自行导航到起始页。需要自定义上下文时用 `heavy(...)` 并自行关闭。Chromium 有限并发，Firefox 和 WebKit 依次执行。

推送到 `main` 或提交 PR 时，CI 跑常规检查和 Chromium。需要 Firefox、WebKit 时，在 Actions → CI 里选择 Run workflow。

`tests/docs.ts` 不需要浏览器，负责拦住文档与样式、包导出、SDK 版本之间的漂移；改了样式或皮肤后跑 `bun run docs`，并让 `docs/reference.md` 的 diff 只包含预期变化。

## 样式分层与文件约定

`styles/index.css` 声明六层，顺序固定：

```css
@layer ui-sdk, tokens, base, primitives, components, compositions;
```

| 层 | 文件 | 内容 |
| --- | --- | --- |
| `ui-sdk` | `styles/base.css` | 兼容 SDK 原始层级的兜底规则 |
| `tokens` | `styles/tokens.css` | 颜色、字号、间距、圆角、控件高度、动效、阴影、层级 |
| `base` | `styles/base.css` | `[data-ui]` 根范围、基础重置、隐藏规则 |
| `primitives` | `styles/primitives/*.css` | 表面、列表与行、字段、选择标记、选择条、菜单栏、树行与竖轨 |
| `components` | `styles/components/*.css` | 每个 SDK 部件一份样式 |
| `compositions` | `styles/compositions/*.css` | toolbar、panel、notice、empty-state、segmented 等固定结构 |

- 只匹配 SDK 公开的 `data-slot`、状态属性和 CSS 变量，不写 SDK 内部类名，不复制 SDK 的 DOM 结构。
- 不导入 `@ui-sdk/core/web.css`；组件文件都在 `@scope ([data-ui])` 内，任何新规则也要放进这个范围。
- 组件内部的 `--_*` 变量是私有实现，不要提升为公开 token；公开变量只加在 `tokens.css`。
- 不画焦点环：不新增 `box-shadow` 光晕或外扩 `outline`，焦点可见性由 SDK 和浏览器负责；需要描边时沿用已有的 1px 内描边。
- 颜色只通过 token 表达，不在组件里写十六进制或 `oklch()` 字面值；`prefers-reduced-motion`、`hover: hover`、`forced-colors` 的处理与同级文件保持一致。
- 触屏沿用 `base.css` 的基线：透明系统点击高亮、可点元素 `touch-action: manipulation`、`:hover` 只在支持 hover 的指针下生效；浮层和 Toast 让开 `env(safe-area-inset-*)`。
- 粗指针下不放大控件或输入字号：尺寸由档位决定，触摸目标大小由应用负责。
- 同一决定出现两次以上再升 token，只出现一次的尺寸直接写在组件里。

## 加一个皮肤

1. 在 `styles/skins/` 新建一个文件，例如 `contrast.css`。
2. 只写 `:root { --变量: 值; }`，不改几何、层级、状态或任何组件选择器，也不写媒体查询。
3. 确认 `snowdrop-ui/skins/*` 的通配导出覆盖新文件；不需要改 `package.json`。
4. 在 `src/main.tsx` 里按名称加载皮肤样式，才能用 `?skin=名字` 预览；浅色、深色和 axe 检查由 CI 运行。

皮肤和默认外观的变量清单由 `bun run docs` 写进 `docs/reference.md`。

## 加一个部件样式

1. 先读 SDK 的 `.d.ts` 和文档，确认它公开的 `data-slot`、状态属性与变量。
2. 判断形状：control、overlay 还是 row。已有形状复用 `components/overlay.css` 或按钮皮肤，不复制表面规则。
3. 在 `styles/components/` 新建同名文件，并在 `styles/index.css` 的 `components` 层里按合适顺序导入。
4. 只样式化 SDK 真实状态；不自己维护打开、选中或错误状态。
5. 在 `docs/components.md` 加示例，在 `tests/browser.ts` 加至少一条真实交互测试；浮层和对话框要加入 axe 打开态检查。
6. 检查浅色、深色、窄屏、减少动效和 `forced-colors`，跑 `bun run docs`。

## 什么算破坏性变更

以下改动会改变调用方代码，需要按破坏性变更处理，写进 CHANGELOG 并提升 minor 或 major：

- 删除或重命名公开变量、公开类名、`data-*` 取值或皮肤文件。
- 删除或改变 `snowdrop-ui/*` 的导出路径，或改变 `styles/index.css` 的层名与层顺序。
- 提高 peer 依赖下限，或停止支持 README 写明的浏览器下限。
- 改变组件的公开尺寸档位、圆角档位或默认状态语义，导致现有页面布局或视觉层级移位。
- 移除或收窄已有的 `@scope` 范围，使原先生效的样式不再生效。

只新增变量、皮肤、可选 `data-size` 档位或修复外观不一致，按补丁或次版本处理。

## 目录

```text
styles/
  index.css            层顺序与全部样式
  tokens.css           默认扁平外观的 token
  base.css             根范围、隐藏规则、基础重置
  flat.css             兼容别名；不声明规则
  skins/               只含变量覆盖的可选外观
  primitives/          多个部件共用的视觉规则
  components/          每个 SDK 部件一份样式
  compositions/        toolbar、panel、notice、empty-state、segmented 等结构
motion/
  resizable-sidebar    可选的分栏裁切动效
scripts/
  docs.ts              从样式生成 docs/reference.md
  tokens.ts            检查 var() 声明与颜色字面量
src/                   手册（不随包发布）
templates/             可复制的页面骨架（不随包发布）
tests/                 browser.ts 状态与交互，docs.ts 文档契约
docs/
  components.md        组件用法
  browser-baseline.md  浏览器下限与测试契约
  reference.md         生成的样式参考
  design-rules.md      设计规则
  history/             重建计划与工作日志
CONTRIBUTING.md        本文件
LICENSE                MIT
```

## 发版流程

发布是打 tag，不是推分支：

```sh
# 1. 改 package.json 的 version 和 CHANGELOG.md，提交并推送
# 2. 打同名 tag
git tag vX.Y.Z && git push github vX.Y.Z
```

`.github/workflows/release.yml` 会跑发布检查和 Chromium 测试，并校验 tag 与 `package.json` 的版本一致，然后 `npm publish --provenance --access public`。tag 写错会直接失败，而不是发出去一个版本号对不上的包；tag 一旦用在错误的提交上就不能复用。

认证走 GitHub OIDC 的可信发布，仓库里不放 npm token；npm 页面会显示这个版本由哪个 commit、哪个工作流运行构建。它需要在包设置里配置一次：publisher 选 GitHub Actions，org `fangtimmy`，repository `snowdrop-ui`，workflow `release.yml`。

两个会让发布看起来失败、实际不是的地方：

- **`404 Not Found - PUT`**：可信发布的 token 交换要 npm 11.5.1 起，Node 22 自带的 npm 10 只会给 tarball 签 provenance，然后匿名上传，registry 对无凭证的写返回 404 而不是 401。workflow 里已经把 npm 升到 11.5.1+，别删那一步。
- **发完立刻 404 的 tarball**：日志里的 `Your package is being processed` 是正常的，metadata 先出现，tarball 可能晚几分钟才可取。先等，别急着重发或者 `unpublish`。

## 文档站

每个组件一个 `src/sections/<id>.tsx`，里面**只有** `export const meta = { id, group, order, title, note }`：这一页叫什么、属于哪一组、排第几。示例不写在这里。

顶栏和侧栏图标用 `kubai-icons-react/duotone`。正文、示例工具栏、示例内容和模板里的图标都用 `kubai-icons-react/line`。给图标加 `trigger="auto"`，让交互由所在的按钮或链接触发，避免 SVG 单独占用键盘焦点。

示例是文件：`src/examples/<id>/<slug>.tsx`，一个示例一个文件，导出 `meta = { order, label, note }` 和默认组件。文件自包含（只 import `react`、`@ui-sdk/react/*`、`kubai-icons-react/line`），页面渲染它，并在「代码」里显示**同一个文件**（去掉 `meta` 后），所以预览和代码不可能对不上。`order: 1` 用来拍摄组件总览的缩略图。「用法」默认使用第一个示例，需要单独演示一个控件时可加 `order: 0` 的用法文件。

需要实时调节时，在默认导出的函数参数里解构可选属性，给出字面量默认值和内联类型，例如 `function Toolbar({ compact = false }: { compact?: boolean })`。支持布尔值、字符串或数字字面量的联合类型。构建时从源码提取选项，读者调节后，页面把选择写回可复制代码里的默认值。

Vite 插件（`scripts/section-metadata.ts`）从这些对象字面量和示例里的 SDK 导入中提取导航、卡片和属性表信息。侧栏、搜索、总览和单页共用这一份记录。写新示例前先读 `AGENTS.md` 的示例规则。

普通页面在 `src/docs/nav.ts` 的 `PAGES` 中配置路径、分组和标题，在 `src/main.tsx` 的 `views` 中按 ID 注册页面组件。手册正文用 `.md?prose` 导入，`source` 填原 Markdown 文件名，站内链接可直接写成 `reference.md#token`。

用 `PAGES_BASE=/snowdrop-ui/ bun run build:pages` 复现部署构建。每个已知路径都有自己的 `index.html` 和页面标题，直接访问和刷新都能返回 HTTP 200。静态入口、侧栏和搜索共用页面与示例清单。

首个示例或卡片外观改变后，使用刚构建的手册执行 `bun run shots slider`（可传多个组件名），查看并提交更新的缩略图。省略组件名会重新生成全站图片。Chromium 在 `/shot/<id>` 取景，按 720×480 的画幅以 2× 像素分别拍摄浅色和深色 JPEG。浅色图在 `public/shots/`，深色图在 `public/shots/dark/`。总览按当前配色加载对应的一张。

## 属性表是生成的

`bun run props` 用 TypeScript 编译器读 `node_modules/@ui-sdk/**/*.d.ts`，把每个组件的属性写成
`src/generated/props/<module>.json`：名字、类型、可选性、`@defaultValue` 和说明都来自声明本身。

- 只收录"有说明的"属性。组件同时接受原生元素的属性，那些在 `d.ts` 里没有注释——一张 `div` 的
  属性表会有 280 行，所以它们在页面上是一句话，不是一张表。
- 组件页显示哪些部件的表，由那个组件的**示例导入了什么**决定，不是手写的清单：示例用上新部件，
  表就跟着出现。
- 生成结果要提交。CI 会 `bun run props` 再 `git diff --exit-code`，所以改 SDK 版本后记得重新生成。

`bun run docs` 生成 `docs/reference.md`，同一个道理：读 `styles/`，不手抄。
