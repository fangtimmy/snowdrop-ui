import { createRoot } from 'react-dom/client';
import {
  Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger,
} from '@ui-sdk/react/accordion';
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible';
import { ChevronDown } from 'lucide-react';

// Mirror of `hero/accordion.jsx`: same copy, same expanded items, same sizes.
// See `suites/accordion.mjs`.
const view = location.pathname.slice(1);

const paragraph = { margin: 0 };
const lineTitle = { fontSize: 14, fontWeight: 500 };
const lineNote = { fontSize: 13, fontWeight: 400, lineHeight: '18px', color: 'var(--color-muted)' };

// 设计系统团队的项目管理工具：路标、里程碑、风险。
const plan = [
  ['roadmap', '第三季度路标',
    '灰度先给设计系统和计费后台的维护者：48,000 名用户里的 5%，观察 30 分钟后再放开。'],
  ['milestone', '里程碑：11-12 冻结发布面板',
    '冻结后只修阻塞缺陷；回滚记录当天写进这一节，发布面板入口由林知负责。'],
  ['risk', '风险：回滚脚本只剩一个维护者',
    '周野是唯一熟悉旧版脚本的人。11-12 之后脚本下线，风险随新流程转移。'],
];

function PlanItem({ id, title, body, disabled }) {
  return (
    <AccordionItem value={id} disabled={disabled}>
      <AccordionHeader>
        <AccordionTrigger>{title}<ChevronDown aria-hidden="true" /></AccordionTrigger>
      </AccordionHeader>
      <AccordionPanel><p style={paragraph}>{body}</p></AccordionPanel>
    </AccordionItem>
  );
}

function Plan({ defaultValue, multiple }) {
  return (
    <Accordion defaultValue={defaultValue} multiple={multiple} collapsible>
      {plan.map(([id, title, body]) => <PlanItem key={id} id={id} title={title} body={body} />)}
    </Accordion>
  );
}

const described = [
  ['icons', '轮廓图标', '14 个文件，正在校对描边'],
  ['tokens', '色板导出', '设计令牌 2.0，待评审'],
  ['docs', '文档站', '陈默维护，本周三更新'],
];

const disabled = [
  ['releases', '发布记录'],
  ['legacy', '旧版回滚脚本（2026-11-12 下线）'],
  ['audit', '审计日志保留'],
];

const compact = ['路标', '里程碑', '风险', '发布记录'];

function Fixture() {
  if (view === 'disclosure') {
    return (
      <Collapsible defaultOpen>
        <CollapsibleTrigger>显示高级选项<ChevronDown aria-hidden="true" /></CollapsibleTrigger>
        <CollapsiblePanel><p style={paragraph}>归档后仍可在搜索结果中查看。</p></CollapsiblePanel>
      </Collapsible>
    );
  }

  return (
    <div style={{ display: 'grid', gap: 24 }}>
      <section id="single"><Plan defaultValue={['roadmap']} /></section>

      <section id="multiple"><Plan defaultValue={['roadmap', 'milestone']} multiple /></section>

      <section id="described">
        <Accordion>
          {described.map(([id, title, note]) => (
            <AccordionItem key={id} value={id}>
              <AccordionHeader>
                <AccordionTrigger>
                  <span style={{ display: 'grid', gap: 2 }}>
                    <span style={lineTitle}>{title}</span>
                    <span style={lineNote}>{note}</span>
                  </span>
                  <ChevronDown aria-hidden="true" />
                </AccordionTrigger>
              </AccordionHeader>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section id="disabled">
        <Accordion>
          {disabled.map(([id, title]) => (
            <AccordionItem key={id} value={id} disabled={id === 'legacy'}>
              <AccordionHeader>
                <AccordionTrigger>{title}<ChevronDown aria-hidden="true" /></AccordionTrigger>
              </AccordionHeader>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section id="compact">
        <Accordion>
          {compact.map((title) => (
            <AccordionItem key={title} value={title}>
              <AccordionHeader>
                <AccordionTrigger>{title}<ChevronDown aria-hidden="true" /></AccordionTrigger>
              </AccordionHeader>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}

createRoot(document.querySelector('main')).render(<Fixture />);
