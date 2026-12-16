import { createRoot } from 'react-dom/client';
import { Accordion, Avatar, Button, Checkbox, Chip, Input, ProgressBar, Switch, Tabs } from '@heroui/react';

const titles = ['基础说明', '归档规则', '成员权限'];
const labels = ['概览', '成员', '活动'];

createRoot(document.querySelector('main')).render(<>
  <section id="actions">
    <Button>保存更改</Button><Button variant="tertiary">取消</Button>
    <Button variant="ghost">更多</Button><Button variant="outline">导出</Button><Button variant="danger">删除</Button>
  </section>
  <section id="sizes">
    <Button size="sm">上传</Button><Button>上传</Button><Button size="lg">上传</Button>
    <Button isDisabled>上传</Button>
  </section>
  <section id="chips">
    <Chip>草稿</Chip><Chip color="accent">进行中</Chip><Chip color="success">已完成</Chip>
    <Chip color="warning">风险</Chip><Chip color="danger">失败</Chip>
  </section>
  <section id="avatars">
    <Avatar size="sm"><Avatar.Fallback>林</Avatar.Fallback></Avatar>
    <Avatar><Avatar.Fallback>陈</Avatar.Fallback></Avatar>
    <Avatar size="lg"><Avatar.Fallback>周</Avatar.Fallback></Avatar>
  </section>
  <section id="choices">
    {[false, true].map(on => <Checkbox key={String(on)} defaultSelected={on} aria-label="日程">
      <Checkbox.Control><Checkbox.Indicator /></Checkbox.Control>
    </Checkbox>)}
    {[false, true].map(on => <Switch key={String(on)} defaultSelected={on} aria-label="通知">
      <Switch.Control><Switch.Thumb /></Switch.Control>
    </Switch>)}
  </section>
  <section id="field"><Input aria-label="项目" defaultValue="设计系统" fullWidth variant="secondary" /></section>
  <section id="progress">
    <ProgressBar aria-label="发布" value={64}><ProgressBar.Track><ProgressBar.Fill /></ProgressBar.Track></ProgressBar>
  </section>
  {['primary', 'secondary'].map((variant, i) => <section key={variant} id={i ? 'tabs' : 'segmented'}>
    <Tabs variant={variant}>
      <Tabs.ListContainer><Tabs.List aria-label="项目信息">
        {labels.map(label => <Tabs.Tab key={label} id={label}>{label}<Tabs.Indicator /></Tabs.Tab>)}
      </Tabs.List></Tabs.ListContainer>
    </Tabs>
  </section>)}
  <section id="tabs-primary"><Tabs variant="primary"><Tabs.ListContainer><Tabs.List aria-label="分组"><Tabs.Tab id="概览">概览<Tabs.Indicator /></Tabs.Tab><Tabs.Tab id="成员">成员<Tabs.Indicator /></Tabs.Tab></Tabs.List></Tabs.ListContainer></Tabs></section>
  <section id="accordion">
    <Accordion defaultExpandedKeys={[titles[0]]}>
      {titles.map(title => <Accordion.Item key={title} id={title}>
        <Accordion.Heading><Accordion.Trigger>{title}<Accordion.Indicator /></Accordion.Trigger></Accordion.Heading>
        <Accordion.Panel><Accordion.Body>设计系统为内部工具提供统一的组件。</Accordion.Body></Accordion.Panel>
      </Accordion.Item>)}
    </Accordion>
  </section>
</>);
