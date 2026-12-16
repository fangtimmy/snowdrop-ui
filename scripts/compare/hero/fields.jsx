import { createRoot } from 'react-dom/client';
import {
  Description,
  ErrorMessage,
  Fieldset,
  Input,
  InputGroup,
  Label,
  SearchField,
  TextArea,
  TextField,
} from '@heroui/react';

// Mirror of `fields.jsx`: same copy, same values, same four states. Every field
// wears the `secondary` variant, because that is HeroUI's filled field — the
// surface Snowdrop's field family already is by default. The path picks the
// view, so one file renders four pages.
const view = location.pathname.slice(1);

const stack = { display: 'grid', gap: '20px' };
const columns = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' };

function Text() {
  return (
    <div style={stack}>
      <section id="normal">
        <TextField defaultValue="设计系统" variant="secondary" fullWidth>
          <Label>项目名称</Label>
          <Input />
          <Description>显示在侧栏和页面标题上。</Description>
        </TextField>
      </section>
      <section id="invalid">
        <TextField defaultValue="林知" variant="secondary" fullWidth isInvalid>
          <Label>通知邮箱</Label>
          <Input />
          <ErrorMessage>请输入有效的团队邮箱。</ErrorMessage>
        </TextField>
      </section>
      <section id="disabled">
        <TextField defaultValue="sne-design" variant="secondary" fullWidth isDisabled>
          <Label>工作区标识</Label>
          <Input />
        </TextField>
      </section>
      <section id="readonly">
        <TextField defaultValue="林知" variant="secondary" fullWidth isReadOnly>
          <Label>创建者</Label>
          <Input />
          <Description>由创建者确定，不能修改。</Description>
        </TextField>
      </section>
    </div>
  );
}

function Area() {
  return (
    <div style={stack}>
      <section id="note">
        <TextField variant="secondary" fullWidth>
          <Label>备注</Label>
          <TextArea rows={3} defaultValue="发布前后各跑一次手册构建，确认每个示例都能渲染。" />
          <Description>只有成员能看到这段说明。</Description>
        </TextField>
      </section>
      <section id="grow">
        {/* HeroUI has no growing textarea, so the box it would occupy is written
            as `rows={2}`: same two lines, same font, same insets. */}
        <TextField variant="secondary" fullWidth>
          <Label>变更摘要</Label>
          <TextArea
            rows={2}
            defaultValue={'把字段的说明和错误文案分开排版。\n错误出现时说明让位。'}
          />
        </TextField>
      </section>
      <section id="long">
        <TextField variant="secondary" fullWidth>
          <Label>归档说明</Label>
          <TextArea
            rows={3}
            defaultValue={'归档后只保留最近三十天的发布记录，其余记录按季度汇总。历史版本仍然可以在版本页里翻到，但不再出现在项目活动里。需要恢复某一次发布时，请先联系设计系统维护者。'}
          />
        </TextField>
      </section>
    </div>
  );
}

function Group() {
  return (
    <div style={stack}>
      <section id="search">
        <SearchField defaultValue="设计系统" variant="secondary" fullWidth>
          <Label>查找项目</Label>
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input />
            <SearchField.ClearButton />
          </SearchField.Group>
          <Description>输入后可直接清除。</Description>
        </SearchField>
      </section>
      <section id="unit">
        <TextField defaultValue="48,000" variant="secondary" fullWidth>
          <Label>合同金额</Label>
          <InputGroup>
            <InputGroup.Input />
            <InputGroup.Suffix>元</InputGroup.Suffix>
          </InputGroup>
        </TextField>
      </section>
    </div>
  );
}

function Set() {
  return (
    <div style={stack}>
      <section id="billing">
        <Fieldset>
          <Fieldset.Legend>计费信息</Fieldset.Legend>
          <div style={columns}>
            <TextField defaultValue="雪滴科技" variant="secondary" fullWidth>
              <Label>公司名称</Label>
              <Input />
            </TextField>
            <TextField defaultValue="9131 0000" variant="secondary" fullWidth>
              <Label>税号</Label>
              <Input />
            </TextField>
          </div>
        </Fieldset>
      </section>
      <section id="manage">
        <Fieldset>
          <Fieldset.Legend>通知设置</Fieldset.Legend>
          <Fieldset.Group>
            <TextField defaultValue="hello@snowdrop.dev" variant="secondary" fullWidth>
              <Label>通知邮箱</Label>
              <Input />
            </TextField>
            <TextField defaultValue="陈默" variant="secondary" fullWidth>
              <Label>负责人</Label>
              <Input />
            </TextField>
          </Fieldset.Group>
        </Fieldset>
      </section>
    </div>
  );
}

const views = { text: Text, area: Area, group: Group, set: Set };
const Chosen = views[view] ?? Text;

createRoot(document.querySelector('main')).render(<Chosen />);
