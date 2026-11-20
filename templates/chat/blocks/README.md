# 可复制的对话 Blocks

这组片段使用公共样式包，但不随样式包发布。模板与手册从同一份 HTML/CSS 取样。复制到业务项目后，这些类名和标记归你维护，可以任意修改。

- **消息气泡**：复制 [`message-bubble.html`](message-bubble.html) 和 [`message-bubble.css`](message-bubble.css)。把 `<li>` 放在消息列表里，作者与时间用文字呈现。`data-author` 决定这个示例的排布，不代替作者名称。有引用、富文本或消息操作时改自己的副本。
- **会话输入区**：复制 [`composer.html`](composer.html) 和 [`composer.css`](composer.css)。同一页有多个实例时，为各个文本框和标签提供唯一 ID。标记本身不接管附件或发送；请接入自己的表单提交、文件选择和反馈逻辑。

先引入库的全量样式，在有 `data-ui` 的容器使用片段，再引入对应 Block 的 CSS。会话模板的 [`main.ts`](../main.ts) 演示如何接线：附件只记录文件名，提交失败时保留草稿，不需要 SDK 或后端。
