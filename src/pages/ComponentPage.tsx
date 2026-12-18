import { useMemo } from 'react';
import { PageFoot } from '../docs/PageFoot';
import { usePageHeadings, type Heading } from '../docs/PageContents';
import { Link } from 'react-router-dom';
import { pageNeighbors, type SectionEntry } from '../sections';
import Examples, { examplesOf } from '../docs/examples';
import { usePreviewSearch } from '../docs/theme';
import { useSkin } from '../docs/skin';
import { Button } from '@ui-sdk/react/button';
import { specimenManifest } from '../specimens/manifest';
import { comparisonFor } from '../docs/comparisons';
import { PropsTables, type Spec } from './PropsTables';
import Specimen from './Specimen';
import './component-page.css';

/**
 * One component: its examples, on its own address.
 *
 * The figures come from the same example files the long gallery renders, so
 * there is no second copy to drift, and each one can show the file that made it.
 * The frame adds only what a single page needs: the family it belongs to, the
 * prop tables of the parts it uses, and where to go next.
 */
export default function ComponentPage({ section, specs }: {
  section: SectionEntry;
  specs: Spec | null;
}) {
  const search = usePreviewSearch();
  const { preview, resetSkin } = useSkin();
  const comparison = comparisonFor(section.id);
  const examples = examplesOf(section.id);
  const manifest = specimenManifest(section.id);
  const headings = useMemo(() => {
    const list: Heading[] = examples.map(({ slug, meta }, index) => ({
      id: 'example-' + section.id + '-' + slug,
      text: index === 0 ? '用法' : meta.label,
    }));
    if (manifest) list.push({ id: 'variants-title', text: '全部变体与尺寸' });
    const names = Object.keys(specs ?? {});
    if (names.length) {
      list.push({ id: 'props-title', text: '属性' });
      for (const name of names) list.push({ id: name, text: name, nested: true });
    }
    return list;
  }, [examples, section.id, manifest, specs]);
  usePageHeadings(headings);
  const group = section.block ? '预制块' : section.group;
  const directory = section.block ? 'templates/blocks/' + section.block + '.tsx' : section.dir;

  return (
    <main className="page component-page">
      <section className="section" id={section.id} aria-labelledby={section.id + '-title'}>
        <header className="component-head">
          <div className="spread">
            <Link className="component-group" to={{ pathname: section.block ? '/templates' : '/components', search, hash: group }}>{group}</Link>
            <div className="row">
              {preview && <Button data-size="sm" data-variant="ghost" onClick={resetSkin}>恢复默认皮肤</Button>}
              <Link className="compare-link" to={{ pathname: '/skins', search: comparison.search(search) }}>
                {preview ? '编辑工坊皮肤' : comparison.label}
              </Link>
            </div>
          </div>
          <h1 id={section.id + '-title'}>{section.title}</h1>
          <p>{section.note}</p>
        </header>
        <Examples id={section.id} block={section.block} />
        {manifest && (
          <details className="specimen-drawer">
            <summary id="variants-title">全部变体与尺寸</summary>
            <Specimen id={section.id} />
          </details>
        )}
      </section>

      <PropsTables specs={specs} />

      <p className="component-source">
        <a href={`https://github.com/fangtimmy/snowdrop-ui/${section.block ? 'blob' : 'tree'}/main/${directory}`}>
          {section.block ? '预制块源码' : '示例源码'} <code>{directory}</code>
        </a>
      </p>

      <PageFoot component={!section.block} {...pageNeighbors(section)} />
    </main>
  );
}
