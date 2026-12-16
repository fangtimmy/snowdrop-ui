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
    <Accordion defaultValue={['scope', 'changelog']} multiple collapsible>
      <AccordionItem value="scope">
        <AccordionHeader>
          <AccordionTrigger>
            发布面板在 2026-11-12 的灰度范围与回滚步骤
            <ChevronDown aria-hidden="true" />
          </AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          <div className="stack">
            <p>灰度先给设计系统和计费后台的维护者，48,000 名用户里的 5%，观察 30 分钟。</p>
            <p>出错就回滚到上一版：先关掉发布面板入口，再撤掉新增的分区切换。</p>
          </div>
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="changelog">
        <AccordionHeader>
          <AccordionTrigger>
            回滚记录
            <ChevronDown aria-hidden="true" />
          </AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          <p className="field-hint">这一节还没有内容，回滚记录会在灰度当天写进来。</p>
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="legacy" disabled>
        <AccordionHeader>
          <AccordionTrigger>
            旧版回滚脚本（2026-11-12 下线）
            <ChevronDown aria-hidden="true" />
          </AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          <p className="field-hint">脚本已从发布面板移除，只读留档。</p>
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}
