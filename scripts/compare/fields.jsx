import { createRoot } from 'react-dom/client';
import { Search, X } from 'lucide-react';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@ui-sdk/react/field';
import { Input, InputClear, InputGroup } from '@ui-sdk/react/input';
import { Textarea } from '@ui-sdk/react/textarea';

// Mirror of `hero/fields.jsx`: same copy, same values, same four states. The
// path picks the view, so one file renders four pages: a single-line field's
// four states, three textareas, the two input groups, and two field sets.
const view = location.pathname.slice(1);

const stack = { display: 'grid', gap: '20px' };
const columns = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' };

function Text() {
  return (
    <div style={stack}>
      <section id="normal">
        <Field name="project">
          <FieldLabel>项目名称</FieldLabel>
          <Input defaultValue="设计系统" />
          <FieldDescription>显示在侧栏和页面标题上。</FieldDescription>
        </Field>
      </section>
      <section id="invalid">
        <Field name="email" invalid>
          <FieldLabel>通知邮箱</FieldLabel>
          <Input defaultValue="林知" />
          <FieldError>请输入有效的团队邮箱。</FieldError>
        </Field>
      </section>
      <section id="disabled">
        <Field name="slug" disabled>
          <FieldLabel>工作区标识</FieldLabel>
          <Input defaultValue="sne-design" />
        </Field>
      </section>
      <section id="readonly">
        <Field name="owner">
          <FieldLabel>创建者</FieldLabel>
          <Input defaultValue="林知" readOnly />
          <FieldDescription>由创建者确定，不能修改。</FieldDescription>
        </Field>
      </section>
    </div>
  );
}

function Area() {
  return (
    <div style={stack}>
      <section id="note">
        <Field name="note">
          <FieldLabel>备注</FieldLabel>
          <Textarea rows={3} defaultValue="发布前后各跑一次手册构建，确认每个示例都能渲染。" />
          <FieldDescription>只有成员能看到这段说明。</FieldDescription>
        </Field>
      </section>
      <section id="grow">
        <Field name="summary">
          <FieldLabel>变更摘要</FieldLabel>
          <Textarea autoResize defaultValue={'把字段的说明和错误文案分开排版。\n错误出现时说明让位。'} />
        </Field>
      </section>
      <section id="long">
        <Field name="archive">
          <FieldLabel>归档说明</FieldLabel>
          <Textarea
            rows={3}
            defaultValue={'归档后只保留最近三十天的发布记录，其余记录按季度汇总。历史版本仍然可以在版本页里翻到，但不再出现在项目活动里。需要恢复某一次发布时，请先联系设计系统维护者。'}
          />
        </Field>
      </section>
    </div>
  );
}

function Group() {
  return (
    <div style={stack}>
      <section id="search">
        <Field name="query">
          <FieldLabel>查找项目</FieldLabel>
          <InputGroup>
            <Search aria-hidden="true" />
            <Input defaultValue="设计系统" aria-label="查找项目" />
            <InputClear aria-label="清除"><X aria-hidden="true" /></InputClear>
          </InputGroup>
          <FieldDescription>输入后可直接清除。</FieldDescription>
        </Field>
      </section>
      <section id="unit">
        <Field name="budget">
          <FieldLabel>合同金额</FieldLabel>
          <InputGroup>
            <Input defaultValue="48,000" aria-label="合同金额" />
            <span className="input-addon">元</span>
          </InputGroup>
        </Field>
      </section>
    </div>
  );
}

function Set() {
  return (
    <div style={stack}>
      <section id="billing">
        <FieldSet>
          <FieldLegend>计费信息</FieldLegend>
          <div style={columns}>
            <Field name="company">
              <FieldLabel>公司名称</FieldLabel>
              <Input defaultValue="雪滴科技" />
            </Field>
            <Field name="tax">
              <FieldLabel>税号</FieldLabel>
              <Input defaultValue="9131 0000" />
            </Field>
          </div>
          {/* The set's own error line. HeroUI's Fieldset has no group error slot,
              so this line is ours alone; the reference column has no counterpart. */}
          <p className="field-error" role="alert">税号需要 18 位数字。</p>
        </FieldSet>
      </section>
      <section id="manage">
        <FieldSet>
          <FieldLegend>通知设置</FieldLegend>
          <FieldGroup>
            <Field name="mail">
              <FieldLabel>通知邮箱</FieldLabel>
              <Input defaultValue="hello@snowdrop.dev" />
            </Field>
            <Field name="holder">
              <FieldLabel>负责人</FieldLabel>
              <Input defaultValue="陈默" />
            </Field>
          </FieldGroup>
        </FieldSet>
      </section>
    </div>
  );
}

const views = { text: Text, area: Area, group: Group, set: Set };
const Chosen = views[view] ?? Text;

createRoot(document.querySelector('main')).render(<Chosen />);
