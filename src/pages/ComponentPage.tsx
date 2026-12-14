import { Link, useParams } from 'react-router-dom';
import { Toast, ToastAction, ToastClose, ToastDescription, ToastRegion, ToastTitle } from '@ui-sdk/react/toast';
import { X } from 'lucide-react';
import { Section, toaster } from '../sections/parts';
import { sectionById, sectionSiblings } from '../sections';
import { PropsTables } from './PropsTables';
import './component-page.css';

/**
 * One component: its demo, on its own address.
 *
 * The demo is the same module the gallery renders — there is no second copy to
 * drift — and the frame around it adds only what a single page needs: the group
 * it belongs to, and where to go next.
 */
export default function ComponentPage() {
  const { id = '' } = useParams();
  const section = sectionById(id);

  if (!section) {
    return (
      <main className="page">
        <p className="component-missing">
          没有这个组件。<Link to="/components">回到组件列表</Link>
        </p>
      </main>
    );
  }

  const { previous, next } = sectionSiblings(section.id);

  return (
    <>
      <main className="page component-page">
        <p className="component-group">{section.group}</p>
        <Section id={section.id} title={section.title} note={section.note}>
          <section.Demo />
        </Section>

        <PropsTables sdk={section.sdk} />

        <p className="component-source">
          <a href={`https://github.com/fangtimmy/snowdrop-ui/blob/main/${section.file}`}>
            这一页的示例来自 <code>{section.file}</code>
          </a>
        </p>

        <nav className="component-siblings" aria-label="同一组的组件">
          {previous ? (
            <Link className="docs-foot-link" to={`/components/${previous.id}`}>
              <span className="docs-foot-label">上一个</span>
              <span className="docs-foot-title">{previous.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link className="docs-foot-link" data-dir="next" to={`/components/${next.id}`}>
              <span className="docs-foot-label">下一个</span>
              <span className="docs-foot-title">{next.title}</span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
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
