import { Link } from 'react-router-dom';
import { Snowflake } from 'kubai-icons-react/duotone';
import { usePreviewSearch } from './theme';
import './brand.css';

/**
 * The manual and the skin workshop are two frames around the same product.
 * Their brand lockup therefore comes from one component, not two copies that
 * drift by an icon size or a font step.
 */
export function Brand({ className, linked = false, label = '返回 Snowdrop UI 手册' }: {
  className?: string;
  linked?: boolean;
  label?: string;
}) {
  const search = usePreviewSearch();
  const content = (
    <>
      <Snowflake className="snowdrop-brand-mark" size={20} trigger="auto" />
      <span className="snowdrop-brand-name">Snowdrop UI</span>
    </>
  );

  return linked ? (
    <Link
      className={['snowdrop-brand', className].filter(Boolean).join(' ')}
      to={{ pathname: '/', search }}
      aria-label={label}
      title="返回手册"
      data-kubai-trigger
    >
      {content}
    </Link>
  ) : (
    <span className={['snowdrop-brand', className].filter(Boolean).join(' ')}>
      {content}
    </span>
  );
}
