import { Navigate, useParams } from 'react-router-dom';
import Atlas from '../../templates/apps';
import { catalog } from '../../templates/apps/catalog';

export default function Application() {
  const { id } = useParams();
  const app = catalog.find(item => item.id === id);
  if (!app) return <Navigate to="/templates" replace />;
  return <><title>{app.title + ' · Atlas'}</title><Atlas key={app.id} id={app.id} /></>;
}
