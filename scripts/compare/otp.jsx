import { createRoot } from 'react-dom/client';
import { Field, FieldDescription, FieldError, FieldLabel } from '@ui-sdk/react/field';
import { OTPInput, OTPInputGroup, OTPInputSeparator, OTPInputSlot } from '@ui-sdk/react/otp-input';

// Mirror of `hero/otp.jsx`: same copy, same codes, same five states — a code
// half typed with the caret on the next digit, a four-digit pickup code split
// in two, an empty code, a rejected one, and a disabled one.
//
// `autoFocus` is on the first code only: one active slot per page, because the
// slot that the next digit fills is the state this component is about.
const six = [0, 1, 2, 3, 4, 5];
const stack = { display: 'grid', gap: '20px', maxInlineSize: '18rem', margin: '0 auto' };

createRoot(document.querySelector('main')).render(<div style={stack}>
  <section id="code">
    <Field name="code">
      <FieldLabel>验证码</FieldLabel>
      <OTPInput maxLength={6} defaultValue="2481" pattern="digits" autoFocus>
        <OTPInputGroup>
          {six.map((index) => <OTPInputSlot key={index} index={index} />)}
        </OTPInputGroup>
      </OTPInput>
      <FieldDescription>已发送到 138 0000 0000，10 分钟内有效。</FieldDescription>
    </Field>
  </section>
  <section id="pickup">
    <Field name="pickupCode">
      <FieldLabel>取货码</FieldLabel>
      <OTPInput maxLength={4} defaultValue="3941" pattern="digits">
        <OTPInputGroup>
          <OTPInputSlot index={0} />
          <OTPInputSlot index={1} />
        </OTPInputGroup>
        <OTPInputSeparator />
        <OTPInputGroup>
          <OTPInputSlot index={2} />
          <OTPInputSlot index={3} />
        </OTPInputGroup>
      </OTPInput>
      <FieldDescription>取货时出示这四位。</FieldDescription>
    </Field>
  </section>
  <section id="empty">
    <Field name="inviteCode">
      <FieldLabel>邀请码</FieldLabel>
      <OTPInput maxLength={6} pattern="alphanumeric">
        <OTPInputGroup>
          {six.map((index) => <OTPInputSlot key={index} index={index} />)}
        </OTPInputGroup>
      </OTPInput>
      <FieldDescription>6 位字母或数字。</FieldDescription>
    </Field>
  </section>
  <section id="invalid">
    <Field name="confirmedCode" invalid>
      <FieldLabel>确认码</FieldLabel>
      <OTPInput maxLength={6} defaultValue="248" pattern="digits">
        <OTPInputGroup>
          {six.map((index) => <OTPInputSlot key={index} index={index} />)}
        </OTPInputGroup>
      </OTPInput>
      <FieldError match>验证码不正确，请重新输入。</FieldError>
    </Field>
  </section>
  <section id="off">
    <Field name="smsCode" disabled>
      <FieldLabel>短信验证码</FieldLabel>
      <OTPInput maxLength={6} defaultValue="602918" pattern="digits" disabled>
        <OTPInputGroup>
          {six.map((index) => <OTPInputSlot key={index} index={index} />)}
        </OTPInputGroup>
      </OTPInput>
      <FieldDescription>已过期，请重新获取。</FieldDescription>
    </Field>
  </section>
</div>);
