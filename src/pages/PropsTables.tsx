import { ChevronDown } from 'kubai-icons-react/line';
import './props-table.css';

type Prop = {
  name: string;
  type: string;
  optional: boolean;
  summary: string;
  default?: string;
  stability?: string;
};

export type Spec = Record<string, { native?: string; props: Prop[] }>;

const adapterProps = new Set(['className', 'style', 'render', 'children']);

// SDK descriptions use Markdown code spans. Keep the rest as plain text.
function description(text: string) {
  return text.split(/(`[^`]+`)/g).map((part, index) =>
    index % 2 ? <code key={index}>{part.slice(1, -1)}</code> : part,
  );
}

function PropList({ name, props }: { name: string; props: Prop[] }) {
  return (
    <dl className="props-frame" aria-label={name}>
      {props.map((prop) => (
        <div key={prop.name} className="props-row">
          <dt>
            <code>{prop.name}</code>
            {!prop.optional && <span className="props-required">必填</span>}
            {prop.stability === 'experimental' && <span>实验性</span>}
            {prop.stability === 'deprecated' && <span>已弃用</span>}
          </dt>
          <dd className="props-type"><code>{prop.type}</code></dd>
          {prop.default !== undefined && (
            <dd className="props-default">默认值 <code>{prop.default}</code></dd>
          )}
          {prop.summary && <dd className="props-summary" lang="en">{description(prop.summary)}</dd>}
        </div>
      ))}
    </dl>
  );
}

export function PropsTables({ specs }: { specs: Spec | null }) {
  if (!specs) return <p className="props-note" role="status">属性表加载失败，请刷新页面重试。</p>;
  const names = Object.keys(specs);
  if (!names.length) return null;

  return (
    <section className="props" aria-labelledby="props-title">
      <h2 id="props-title">属性</h2>
      {names.map((name) => {
        const { native, props } = specs[name]!;
        const own = props.filter((prop) => !adapterProps.has(prop.name));
        const common = props.filter((prop) => adapterProps.has(prop.name));
        const heading = (
          <h3 className="props-name">
            {own.length || !common.length ? <a href={'#' + name}><code>{name}</code></a> : <code>{name}</code>}
            {native && <code className="props-native">&lt;{native}&gt;</code>}
          </h3>
        );
        return (
          <div className="props-block" key={name} id={name}>
            {(own.length > 0 || !common.length) && heading}
            {own.length > 0 && <PropList name={name} props={own} />}
            {common.length > 0 && (
              <details className="props-common">
                <summary>
                  {!own.length && heading}
                  <span>通用属性<ChevronDown trigger="auto" /></span>
                </summary>
                <PropList name={name + ' 通用属性'} props={common} />
              </details>
            )}
            {!props.length && <p className="props-note">无额外属性。</p>}
          </div>
        );
      })}
    </section>
  );
}
