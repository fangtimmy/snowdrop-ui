import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger } from '@ui-sdk/react/accordion';
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible';
import { ChevronDown } from 'lucide-react';
import { Demo, Snippet } from './parts';

/** The `accordion` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'accordion',
  group: '结构',
  order: 17,
  title: '折叠',
  note: 'Accordion 管理一组折叠项；Collapsible 用于单独展开一段内容。两者共用箭头和高度动效。',
};

export default function Demo_accordion() {
  return (
    <>
          <Demo label="项目说明">
            <Accordion defaultValue={['basics']} collapsible>
              <AccordionItem value="basics">
                <AccordionHeader>
                  <AccordionTrigger>基础说明<ChevronDown aria-hidden="true" /></AccordionTrigger>
                </AccordionHeader>
                <AccordionPanel>
                  <p>这套样式为桌面工作台准备：32px 控件、低对比边界和安静的中性灰。交互行为来自 UI SDK，视觉由这里的令牌决定。</p>
                </AccordionPanel>
              </AccordionItem>
              <AccordionItem value="archive">
                <AccordionHeader>
                  <AccordionTrigger>归档规则<ChevronDown aria-hidden="true" /></AccordionTrigger>
                </AccordionHeader>
                <AccordionPanel>
                  <p>完成 30 天后自动归档；归档项目仍可搜索，但默认不出现在项目列表里。</p>
                </AccordionPanel>
              </AccordionItem>
              <AccordionItem value="access">
                <AccordionHeader>
                  <AccordionTrigger>成员权限<ChevronDown aria-hidden="true" /></AccordionTrigger>
                </AccordionHeader>
                <AccordionPanel>
                  <p>维护者可以修改设置和成员；成员可以编辑内容；访客只能查看和评论。</p>
                </AccordionPanel>
              </AccordionItem>
            </Accordion>
          </Demo>
          <Demo label="独立折叠">
            <Collapsible>
              <CollapsibleTrigger>显示高级选项<ChevronDown data-disclosure-icon="side" aria-hidden="true" /></CollapsibleTrigger>
              <CollapsiblePanel><p className="field-hint">归档后仍可在搜索结果中查看。</p></CollapsiblePanel>
            </Collapsible>
          </Demo>
          <Snippet code={`import {
  Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger,
} from "@ui-sdk/react/accordion";

export const ProjectInfo = () => (
  <Accordion defaultValue={["archive"]} collapsible>
    <AccordionItem value="archive">
      <AccordionHeader>
        <AccordionTrigger>归档规则</AccordionTrigger>
      </AccordionHeader>
      <AccordionPanel><p>项目完成 30 天后自动归档。</p></AccordionPanel>
    </AccordionItem>
  </Accordion>
);`} />
        
    </>
  );
}
