import { Toggle, ToggleGroup, ToggleIcon } from '@ui-sdk/react/toggle';
import { AlignCenter, AlignLeft, AlignRight, Bell, Bold, Italic, Star, Underline } from 'lucide-react';
import { Demo, Snippet } from './parts';

/** The `toggle` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'toggle',
  group: '动作',
  order: 7,
  title: '开关按钮',
  note: '按下后留在那儿的按钮；一组里能同时开好几个，互斥切换用分段控制。',
};

export default function Demo_toggle() {
  return (
    <>
          <Demo label="收藏">
            <div className="row">
              <Toggle defaultPressed>
                <ToggleIcon><Star /></ToggleIcon>
                收藏
              </Toggle>
              <Toggle>
                <ToggleIcon><Bell /></ToggleIcon>
                有更新时提醒
              </Toggle>
              <span className="hint">收藏的项目排在侧栏最前。</span>
            </div>
          </Demo>
          <Demo label="文字格式">
            <div className="row">
              <ToggleGroup multiple defaultValue={['bold', 'italic']} aria-label="文字格式">
                <Toggle value="bold" aria-label="加粗">
                  <ToggleIcon><Bold /></ToggleIcon>
                </Toggle>
                <Toggle value="italic" aria-label="斜体">
                  <ToggleIcon><Italic /></ToggleIcon>
                </Toggle>
                <Toggle value="underline" aria-label="下划线">
                  <ToggleIcon><Underline /></ToggleIcon>
                </Toggle>
              </ToggleGroup>
              <span className="hint">加粗和斜体同时开着，下划线还没按下。</span>
            </div>
          </Demo>
          <Demo label="对齐方式">
            <div className="row">
              <ToggleGroup defaultValue={['center']} deselectable={false} aria-label="对齐方式">
                <Toggle value="start" aria-label="左对齐">
                  <ToggleIcon mirror><AlignLeft /></ToggleIcon>
                </Toggle>
                <Toggle value="center" aria-label="居中">
                  <ToggleIcon><AlignCenter /></ToggleIcon>
                </Toggle>
                <Toggle value="end" aria-label="右对齐">
                  <ToggleIcon mirror><AlignRight /></ToggleIcon>
                </Toggle>
              </ToggleGroup>
              <span className="hint">总有一个对齐方式开着。</span>
            </div>
          </Demo>
          <Demo label="禁用">
            <div className="row">
              <ToggleGroup defaultValue={['star']} disabled aria-label="置顶方式">
                <Toggle value="star" aria-label="星标置顶">
                  <ToggleIcon><Star /></ToggleIcon>
                </Toggle>
                <Toggle value="bell" aria-label="提醒置顶">
                  <ToggleIcon><Bell /></ToggleIcon>
                </Toggle>
              </ToggleGroup>
              <span className="hint">整组禁用后不再响应按下，按下的那个还留着底色。</span>
            </div>
          </Demo>
          <Snippet code={`import { Toggle, ToggleGroup } from "@ui-sdk/react/toggle";

export const TextFormat = () => (
  <ToggleGroup multiple defaultValue={["bold"]} aria-label="文字格式">
    <Toggle value="bold">加粗</Toggle>
    <Toggle value="italic">斜体</Toggle>
    <Toggle value="underline">下划线</Toggle>
  </ToggleGroup>
);`} />
        
    </>
  );
}
