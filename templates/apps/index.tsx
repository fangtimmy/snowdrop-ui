import type { AppId } from './catalog';
import { Console, Records } from './business';
import Messages from './messages';
import Documents from './documents';
import Projects from './projects';

export default function Atlas({ id }: { id: AppId }) {
  switch (id) {
    case 'inbox': case 'chat': return <Messages ai={id === 'chat'} />;
    case 'files': case 'knowledge': return <Documents wiki={id === 'knowledge'} />;
    case 'crm': case 'finance': return <Records finance={id === 'finance'} />;
    case 'console': return <Console />;
    default: return <Projects start={id === 'projects' ? '看板' : id === 'settings' ? '常规设置' : '概览'} />;
  }
}
