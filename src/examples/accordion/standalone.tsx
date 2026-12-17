import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible';
import { ChevronDown } from 'kubai-icons-react/line';

export const meta = {
  order: 2,
  label: '独立折叠',
  note: '单独一段内容用 Collapsible：不参与同组互斥，也不加外框。',
};

export default function AccordionStandalone() {
  return (
    <Collapsible>
      <CollapsibleTrigger>显示高级选项<ChevronDown data-disclosure-icon="side" trigger="auto" /></CollapsibleTrigger>
      <CollapsiblePanel><p className="field-hint">归档后仍可在搜索结果中查看。</p></CollapsiblePanel>
    </Collapsible>
  );
}
