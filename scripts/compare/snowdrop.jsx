import { createRoot } from 'react-dom/client';
import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger } from '@ui-sdk/react/accordion';
import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar';
import { Button } from '@ui-sdk/react/button';
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox';
import { Input } from '@ui-sdk/react/input';
import { Progress, ProgressIndicator, ProgressTrack } from '@ui-sdk/react/progress';
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control';
import { Switch, SwitchThumb } from '@ui-sdk/react/switch';
import { Tabs, TabsIndicator, TabsList, TabsTab } from '@ui-sdk/react/tabs';
import { ChevronDown } from 'lucide-react';

const titles = ['基础说明', '归档规则', '成员权限'];
const labels = ['概览', '成员', '活动'];

createRoot(document.querySelector('main')).render(<>
  <section id="actions">
    <Button data-variant="primary">保存更改</Button><Button>取消</Button>
    <Button data-variant="ghost">更多</Button><Button data-variant="outline">导出</Button><Button data-variant="primary" data-tone="danger">删除</Button>
  </section>
  <section id="sizes">
    <Button data-size="sm" data-variant="primary">上传</Button><Button data-variant="primary">上传</Button>
    <Button data-size="lg" data-variant="primary">上传</Button><Button data-variant="primary" disabled>上传</Button>
  </section>
  <section id="chips">
    <span className="badge">草稿</span><span className="badge" data-tone="accent">进行中</span>
    <span className="badge" data-tone="success">已完成</span><span className="badge" data-tone="warning">风险</span>
    <span className="badge" data-tone="danger">失败</span>
  </section>
  <section id="avatars">
    <Avatar data-size="sm"><AvatarFallback>林</AvatarFallback></Avatar>
    <Avatar><AvatarFallback>陈</AvatarFallback></Avatar>
    <Avatar data-size="lg"><AvatarFallback>周</AvatarFallback></Avatar>
  </section>
  <section id="choices">
    {[false, true].map(on => <Checkbox key={String(on)} defaultChecked={on} aria-label="日程"><CheckboxIndicator /></Checkbox>)}
    {[false, true].map(on => <Switch key={String(on)} defaultChecked={on} aria-label="通知"><SwitchThumb /></Switch>)}
  </section>
  <section id="field"><Input aria-label="项目" defaultValue="设计系统" /></section>
  <section id="progress">
    <Progress aria-label="发布" value={64}><ProgressTrack><ProgressIndicator /></ProgressTrack></Progress>
  </section>
  <section id="segmented">
    <SegmentedControl aria-label="项目信息" defaultValue={labels[0]}>
      <SegmentedControlIndicator />
      {labels.map(label => <SegmentedControlItem value={label} key={label}>{label}</SegmentedControlItem>)}
    </SegmentedControl>
  </section>
  <section id="tabs">
    <Tabs defaultValue={labels[0]}><TabsList aria-label="项目信息">
      <TabsIndicator />
      {labels.map(label => <TabsTab key={label} value={label}>{label}</TabsTab>)}
    </TabsList></Tabs>
  </section>
  <section id="tabs-primary"><Tabs data-variant="primary" defaultValue={labels[0]}><TabsList aria-label="分组"><TabsIndicator />{labels.slice(0, 2).map(label => <TabsTab key={label} value={label}>{label}</TabsTab>)}</TabsList></Tabs></section>
  <section id="accordion">
    <Accordion defaultValue={[titles[0]]} collapsible>
      {titles.map(title => <AccordionItem key={title} value={title}>
        <AccordionHeader><AccordionTrigger>{title}<ChevronDown aria-hidden="true" /></AccordionTrigger></AccordionHeader>
        <AccordionPanel>设计系统为内部工具提供统一的组件。</AccordionPanel>
      </AccordionItem>)}
    </Accordion>
  </section>
</>);
