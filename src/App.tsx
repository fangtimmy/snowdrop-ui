import { useState } from 'react';
import { Button } from '@ui-sdk/react/button';
import { Toast, ToastAction, ToastClose, ToastDescription, ToastRegion, ToastTitle } from '@ui-sdk/react/toast';
import { Check, Search, X } from 'lucide-react';
import { Section, toaster } from './sections/parts';
import { SECTIONS } from './sections';

// Start all imports together when the gallery route is requested.
const demos = await Promise.all(SECTIONS.map(async (section) => ({
  ...section, Demo: (await section.load()).default,
})));

/**
 * The gallery: every component on one page, in the order the registry declares.
 *
 * It exists because comparison is a real job — button against badge against
 * field is how you notice one of them is off. Each section is also a page of its
 * own (`/components/:id`); both render the same demo file, so a screenshot of
 * one cannot be right while the other is stale.
 */
export default function Gallery() {
  const [saved, setSaved] = useState(false);

  return (
    <>
      <main className="page">
        <header className="masthead">
          <p className="kicker">工作台界面</p>
          <h1>紧凑、安静、有回应。</h1>
          <p className="lede">
            为桌面工作台准备的一套 React 组件样式。交互与可访问行为来自 UI SDK，颜色、尺寸和手感由这里决定。
          </p>
          <div className="masthead-actions">
            <Button data-variant="primary" onClick={() => setSaved(true)}>
              {saved ? <Check size={15} aria-hidden="true" /> : <Search size={15} aria-hidden="true" />}
              {saved ? '已保存' : '试用主按钮'}
            </Button>
            <Button onClick={() => setSaved(false)}>重置示例</Button>
          </div>
        </header>

        {demos.map((section) => (
          <Section key={section.id} id={section.id} title={section.title} note={section.note}>
            <section.Demo />
          </Section>
        ))}
      </main>

      <ToastRegion toaster={toaster} side="bottom" align="end" aria-label="通知">
        {() => (
          <Toast>
            <div className="toast-copy">
              <ToastTitle />
              <ToastDescription />
            </div>
            <ToastAction data-variant="ghost" data-size="sm" />
            <ToastClose data-variant="ghost" data-size="icon-sm" aria-label="关闭通知">
              <X aria-hidden="true" />
            </ToastClose>
          </Toast>
        )}
      </ToastRegion>
    </>
  );
}
