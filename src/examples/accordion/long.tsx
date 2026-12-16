import {
  Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger,
} from '@ui-sdk/react/accordion';
import { ChevronDown } from 'lucide-react';

export const meta = {
  order: 3,
  label: '长标题',
  note: '窄屏下长标题换行、箭头不被挤扁；还没写内容的段落给一句说明，禁用项留在原位。',
};

export default function AccordionLong() {
  return (
    <Accordion defaultValue={['roadmap', 'milestone']} multiple collapsible>
      <AccordionItem value="roadmap">
        <AccordionHeader>
          <AccordionTrigger>
            第三季度路标：11-12 的灰度范围与回滚步骤
            <ChevronDown aria-hidden="true" />
          </AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          <div className="stack">
            <p>灰度先给设计系统和计费后台的维护者：48,000 名用户里的 5%，观察 30 分钟后再放开。</p>
            <p>出错就回滚到上一版：先关掉发布面板入口，再撤掉新增的分区切换。</p>
          </div>
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="milestone">
        <AccordionHeader>
          <AccordionTrigger>
            里程碑：冻结发布面板
            <ChevronDown aria-hidden="true" />
          </AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          <p className="field-hint">这一节还没有内容，11-12 当天由林知写进里程碑记录。</p>
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="risk" disabled>
        <AccordionHeader>
          <AccordionTrigger>
            风险：回滚脚本只剩一个维护者（11-12 下线）
            <ChevronDown aria-hidden="true" />
          </AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          <p className="field-hint">周野是唯一熟悉旧版脚本的人，脚本下线后风险随新流程转移。</p>
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}
