import {
  Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger,
} from '@ui-sdk/react/accordion';
import { ChevronDown } from 'kubai-icons-react/line';

export const meta = {
  order: 1,
  label: '项目说明',
  note: '同组只展开一条，展开时箭头转 180°，标题与正文左对齐；再点一次收起。',
};

export default function AccordionBasics({
  multiple = false, collapsible = true, disabled = false,
}: {
  multiple?: boolean;
  collapsible?: boolean;
  disabled?: boolean;
}) {
  return (
    <Accordion defaultValue={['basics']} collapsible={collapsible} multiple={multiple} disabled={disabled}>
      <AccordionItem value="basics">
        <AccordionHeader>
          <AccordionTrigger>基础说明<ChevronDown trigger="auto" /></AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          <p>这套样式为桌面工作台准备：紧凑的控件、低对比边界和安静的中性灰。交互行为来自 UI SDK，视觉由这里的令牌决定。</p>
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="archive">
        <AccordionHeader>
          <AccordionTrigger>归档规则<ChevronDown trigger="auto" /></AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          <p>完成 30 天后自动归档；归档项目仍可搜索，但默认不出现在项目列表里。</p>
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="access">
        <AccordionHeader>
          <AccordionTrigger>成员权限<ChevronDown trigger="auto" /></AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          <p>维护者可以修改设置和成员；成员可以编辑内容；访客只能查看和评论。</p>
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}
