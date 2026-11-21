# 在 React / Vue 中使用

组件库的复用入口是 CSS，不需要 React/Vue 版组件包。从宿主项目导入 `design-system/styles.css`，在 `<html>` 或局部容器设置 `data-ui`。Vue 沿用 HTML 的 `class`，React JSX 用 `className`。模板或第三方组件如果把浮层 Portal/Teleport 到作用域外，样式就不会生效；把目标放在当前作用域内，或把作用域设在 `<html>` 上。原生 Dialog 和 Popover 不需要 Portal/Teleport；浏览器把它们放进顶层，但不移动 DOM。Popover 的按钮与浮层仍应留在同一个 `.popover-anchor` 内。

## 何时加载行为模块

| 组件 | 接入方式 |
| --- | --- |
| Button、表单控件、Tooltip、Popover | CSS 和原生 HTML，不需要挂载模块。React JSX 中用 `popoverTarget` / `popoverTargetAction`。 |
| Tabs | 静态结构交给 `mountTabs`，或由框架维护 `aria-selected`、`tabIndex`、面板 `hidden` 和切换行为。不要同时用两套。 |
| Segmented Control | 原生 radio 或框架的表单绑定负责值。可选 `mountSegmented` 只画移动底板；外部程序改了选中项，等 DOM 更新后调用 `refresh()`。 |
| Calendar | 普通日期输入可继续用默认模式。在受控表单中，把 `onSelect` 接到框架状态；模块不写入输入框，也不派发模拟 `change`。框架更新 DOM 后调用 `refresh()`。 |

这些 ESM 模块可以在服务端导入，但只能在客户端拿到真实元素后调用 `mount*`。React 在 `useEffect` 中绑定，并在清理函数里卸载；Vue 用 `onMounted` / `onBeforeUnmount`。日历的日期格和分段控件的底板由行为生成，宿主框架不应更新这些节点。要动态替换标签页列表或分段选项结构，可以先卸载，再对新结构挂载。

## 受控日期：React

下面的 `calendarRef` 绑定到手册「日历」章节的容器，`inputRef` 绑定到真实输入框。初始日历容器保留 `hidden`，不在框架里渲染日期格。

```jsx
const [date, setDate] = useState('');
const calendarRef = useRef(null);
const inputRef = useRef(null);
const behavior = useRef(null);

useEffect(() => {
  const handle = mountCalendar(calendarRef.current, inputRef.current, { onSelect: setDate });
  behavior.current = handle;
  return () => {
    handle.destroy();
    behavior.current = null;
  };
}, []);
useEffect(() => { behavior.current?.refresh(); }, [date]);

// 表单中：
// <input ref={inputRef} className="input" type="date" name="date"
//   value={date} onChange={(event) => setDate(event.currentTarget.value)} />
```

## 受控日期：Vue

```js
const date = ref('');
const calendarRef = ref(null);
const inputRef = ref(null);
let behavior;

onMounted(() => {
  behavior = mountCalendar(calendarRef.value, inputRef.value, {
    onSelect: (value) => { date.value = value; },
  });
});
watch(date, () => behavior?.refresh(), { flush: 'post' });
onBeforeUnmount(() => behavior?.destroy());
```

用 `ref="calendarRef"` 关联日历容器，用 `<input ref="inputRef" v-model="date" class="input" type="date" name="date">` 关联原生输入。本节的 `mountCalendar` 均来自 `design-system/calendar`。如果 `min`、`max` 或 `step` 随状态变动，同样在框架提交 DOM 后调用 `refresh()`。
