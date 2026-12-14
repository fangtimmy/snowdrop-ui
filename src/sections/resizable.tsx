import { Demo, ResizableExample } from './parts';

/** The `resizable` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'resizable',
  group: '结构',
  order: 18,
  title: '可拖拽分栏',
  note: '拖分隔线调整导航宽度，拖过阈值收起。聚焦分隔线后可用方向键调整，Enter 收起或恢复，拖动时 Escape 取消。',
};

export default function Demo_resizable() {
  return (
    <>
          <Demo label="可折叠侧栏"><ResizableExample /></Demo>
        
    </>
  );
}
