import { createRoot } from 'react-dom/client';
import { InputOTP, Label, REGEXP_ONLY_DIGITS, REGEXP_ONLY_DIGITS_AND_CHARS } from '@heroui/react';

// Mirror of `otp.jsx`: same copy, same codes, same five states.
//
// HeroUI's OTP has no field wrapper of its own, so the caption and the hint are
// the reference's own `.label` / `.description` classes on the same words, laid
// out in the same 4px stack our `Field` composes.
const column = { display: 'grid', gap: '4px', width: '100%', maxWidth: '18rem' };
const stack = { display: 'grid', gap: '20px', maxWidth: '300px', margin: '0 auto' };
const six = [0, 1, 2, 3, 4, 5];

createRoot(document.querySelector('main')).render(<div style={stack}>
  <section id="code">
    <div style={column}>
      <Label>验证码</Label>
      <InputOTP maxLength={6} defaultValue="2481" pattern={REGEXP_ONLY_DIGITS} autoFocus>
        <InputOTP.Group>
          {six.map((index) => <InputOTP.Slot key={index} index={index} />)}
        </InputOTP.Group>
      </InputOTP>
      <span className="description" data-slot="description">已发送到 138 0000 0000，10 分钟内有效。</span>
    </div>
  </section>
  <section id="pickup">
    <div style={column}>
      <Label>取货码</Label>
      <InputOTP maxLength={4} defaultValue="3941" pattern={REGEXP_ONLY_DIGITS}>
        <InputOTP.Group>
          <InputOTP.Slot index={0} />
          <InputOTP.Slot index={1} />
        </InputOTP.Group>
        <InputOTP.Separator />
        <InputOTP.Group>
          <InputOTP.Slot index={2} />
          <InputOTP.Slot index={3} />
        </InputOTP.Group>
      </InputOTP>
      <span className="description" data-slot="description">取货时出示这四位。</span>
    </div>
  </section>
  <section id="empty">
    <div style={column}>
      <Label>邀请码</Label>
      <InputOTP maxLength={6} pattern={REGEXP_ONLY_DIGITS_AND_CHARS}>
        <InputOTP.Group>
          {six.map((index) => <InputOTP.Slot key={index} index={index} />)}
        </InputOTP.Group>
      </InputOTP>
      <span className="description" data-slot="description">6 位字母或数字。</span>
    </div>
  </section>
  <section id="invalid">
    <div style={column}>
      <Label>确认码</Label>
      <InputOTP maxLength={6} defaultValue="248" pattern={REGEXP_ONLY_DIGITS} isInvalid>
        <InputOTP.Group>
          {six.map((index) => <InputOTP.Slot key={index} index={index} />)}
        </InputOTP.Group>
      </InputOTP>
      <span className="field-error" data-visible data-slot="field-error">验证码不正确，请重新输入。</span>
    </div>
  </section>
  <section id="off">
    <div style={column}>
      <Label isDisabled>短信验证码</Label>
      <InputOTP maxLength={6} defaultValue="602918" pattern={REGEXP_ONLY_DIGITS} isDisabled>
        <InputOTP.Group>
          {six.map((index) => <InputOTP.Slot key={index} index={index} />)}
        </InputOTP.Group>
      </InputOTP>
      <span className="description" data-slot="description">已过期，请重新获取。</span>
    </div>
  </section>
</div>);
