import { useRef } from 'react';
import { useTableScroll } from '../docs/useTableScroll';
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

function Table({ name, props }: { name: string; props: Prop[] }) {
  return (
    <div className="props-frame">
      <table aria-label={name}>
        <colgroup><col /><col /><col /><col /></colgroup>
        <thead>
          <tr>
            <th scope="col">属性</th>
            <th scope="col">类型</th>
            <th scope="col">默认值</th>
            <th scope="col">说明</th>
          </tr>
        </thead>
        <tbody>
          {props.map((prop) => (
            <tr key={prop.name}>
              <td><code>{prop.name}</code>{!prop.optional && <span className="props-required">必填</span>}</td>
              <td><code className="props-type">{prop.type}</code></td>
              <td>{prop.default ? <code>{prop.default}</code> : <span className="props-none">—</span>}</td>
              <td>
                {prop.summary || '—'}
                {prop.stability === 'experimental' && <span className="props-tag">实验性</span>}
                {prop.stability === 'deprecated' && <span className="props-tag">已弃用</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PropsTables({ specs }: { specs: Spec | null }) {
  const host = useRef<HTMLElement>(null);
  useTableScroll(host, specs);
  if (!specs) return <p className="props-note" role="status">属性表加载失败，请刷新页面重试。</p>;
  const names = Object.keys(specs);
  if (!names.length) return null;

  return (
    <section ref={host} className="props" aria-labelledby="props-title">
      <h2 id="props-title">属性</h2>
      {names.map((name) => {
        const { native, props } = specs[name]!;
        const own = props.filter((prop) => !adapterProps.has(prop.name));
        const common = props.filter((prop) => adapterProps.has(prop.name));
        return (
          <div className="props-block" key={name} id={name}>
            <h3 className="props-name">
              <a href={`#${name}`}><code>{name}</code></a>
              {native && <span className="props-native">&lt;{native}&gt;</span>}
            </h3>
            {own.length > 0 && <Table name={name} props={own} />}
            {common.length > 0 && (
              <details className="props-common">
                <summary>通用属性</summary>
                <Table name={name + ' 通用属性'} props={common} />
              </details>
            )}
            {!props.length && <p className="props-note">无额外属性。</p>}
          </div>
        );
      })}
    </section>
  );
}
