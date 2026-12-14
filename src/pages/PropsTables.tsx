import { useEffect, useRef, useState } from 'react';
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

type Spec = Record<string, { native?: string; props: Prop[]; unresolved: string[] }>;

/**
 * The props, read out of the SDK's declarations by `scripts/props.ts`.
 *
 * One JSON file per SDK module, loaded when a page shows it: a component page
 * needs the tables of the parts it demonstrates, not of the whole library.
 */
const loaders = import.meta.glob<Spec>('../generated/props/*.json', { import: 'default', eager: false });

function loaderFor(module: string) {
  return loaders[`../generated/props/${module}.json`];
}

/** The adapter's four props come last: they are the same on every component, and a
 *  reader looking up `disabled` should not scroll past them to find it. */
const ADAPTER = new Set(['className', 'style', 'render', 'children']);

function ordered(props: Prop[]) {
  return [...props].sort((a, b) => Number(ADAPTER.has(a.name)) - Number(ADAPTER.has(b.name)));
}

export function PropsTables({ sdk }: { sdk: Array<{ module: string; names: string[] }> }) {
  const [specs, setSpecs] = useState<Record<string, Spec>>({});
  const host = useRef<HTMLElement>(null);
  useTableScroll(host, specs);

  useEffect(() => {
    let live = true;
    for (const { module } of sdk) {
      const load = loaderFor(module);
      if (!load) continue;
      load().then((spec) => {
        if (live) setSpecs((current) => ({ ...current, [module]: spec }));
      });
    }
    return () => {
      live = false;
    };
  }, [sdk]);

  const tables = sdk.flatMap(({ module, names }) => {
    const spec = specs[module];
    if (!spec) return [];
    return names
      .map((name) => ({ name, component: spec[name] }))
      .filter((entry): entry is { name: string; component: NonNullable<typeof entry.component> } => !!entry.component);
  });

  if (tables.length === 0) return null;

  return (
    <section ref={host} className="props" aria-labelledby="props-title">
      <h2 id="props-title">属性</h2>
      <p className="props-lede">
        从 SDK 的类型声明里读出来的：名字、类型、默认值取自声明本身，说明是声明里的原文。
      </p>
      {tables.map(({ name, component }) => (
        <div className="props-block" key={name}>
          <h3 className="props-name">
            <code>{name}</code>
            {component.native && <span className="props-native">渲染 &lt;{component.native}&gt;</span>}
          </h3>
          {component.props.length > 0 ? (
            <div className="props-frame">
              <table>
                <colgroup>
                  <col />
                  <col />
                  <col />
                  <col />
                </colgroup>
                <thead>
                  <tr>
                    <th scope="col">属性</th>
                    <th scope="col">类型</th>
                    <th scope="col">默认值</th>
                    <th scope="col">说明</th>
                  </tr>
                </thead>
                <tbody>
                  {ordered(component.props).map((prop) => (
                    <tr key={prop.name}>
                      <td>
                        <code>
                          {prop.name}
                          {!prop.optional && <span className="props-required">必填</span>}
                        </code>
                      </td>
                      <td>
                        <code className="props-type">{prop.type}</code>
                      </td>
                      <td>{prop.default ? <code>{prop.default}</code> : <span className="props-none">—</span>}</td>
                      <td>
                        {prop.summary}
                        {prop.stability === 'experimental' && <span className="props-tag">实验性</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="props-empty">这个部件没有自己的属性，原生 {component.native ? `<${component.native}>` : '元素'}的属性和样式类照常传下去。</p>
          )}
          {/* Only when it explains a gap. A table that lists the props does not
              need to name the generic types it passed over. */}
          {component.props.length === 0 && component.unresolved.length > 0 && (
            <p className="props-note">
              属性由类型参数决定（<code>{component.unresolved.slice(0, 2).join('、')}</code>），见 SDK 声明。
            </p>
          )}
        </div>
      ))}
    </section>
  );
}
