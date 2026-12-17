import { ChevronLeft, ChevronRight } from 'kubai-icons-react/line';
import { Link } from 'react-router-dom';
import { usePreviewSearch } from './theme';

type Destination = { path: string; label: string };

export function PageFoot({ previous, next, component = false }: {
  previous?: Destination;
  next?: Destination;
  component?: boolean;
}) {
  const search = usePreviewSearch();
  if (!previous && !next) return null;
  return (
    <nav className="docs-foot" aria-label={component ? '相邻组件' : '上一页和下一页'}>
      {previous && (
        <Link className="docs-foot-link" to={{ pathname: previous.path, search }} rel="prev">
          <ChevronLeft trigger="auto" />
          <span className="docs-foot-label">{component ? '上一个' : '上一页'}</span>
          <span className="docs-foot-title">{previous.label}</span>
        </Link>
      )}
      {next && (
        <Link className="docs-foot-link" to={{ pathname: next.path, search }} rel="next">
          <ChevronRight trigger="auto" />
          <span className="docs-foot-label">{component ? '下一个' : '下一页'}</span>
          <span className="docs-foot-title">{next.label}</span>
        </Link>
      )}
    </nav>
  );
}
