import { useMemo, useState } from 'react';
import { Button } from '@ui-sdk/react/button';
import { Input } from '@ui-sdk/react/input';
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox';
import { Switch, SwitchThumb } from '@ui-sdk/react/switch';
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from '@ui-sdk/react/segmented-control';
import { Code } from '../docs/Code';
import './skins.css';

/**
 * The builder only writes variables the package already exposes: one accent pair,
 * the radius scale, and the two "is this skin outlined or shadowed" switches that
 * separate the flat default from `skins/soft.css`. Nothing here reaches into a
 * component, so whatever comes out of the box is a skin by the same rules as the
 * ones in `styles/skins/`.
 */

const ACCENTS: Array<{ label: string; hue: number; chroma: number }> = [
  { label: '雪蓝', hue: 262, chroma: 0.185 },
  { label: '苔绿', hue: 152, chroma: 0.13 },
  { label: '青瓷', hue: 195, chroma: 0.12 },
  { label: '丁香', hue: 300, chroma: 0.15 },
  { label: '赭石', hue: 45, chroma: 0.14 },
  { label: '砖红', hue: 25, chroma: 0.16 },
];

const RADII: Array<{ label: string; scale: number }> = [
  { label: '方正', scale: 0.4 },
  { label: '标准', scale: 1 },
  { label: '圆润', scale: 1.6 },
];

const DENSITIES: Array<{ label: string; delta: number }> = [
  { label: '紧凑', delta: -2 },
  { label: '标准', delta: 0 },
];

type Skin = {
  hue: number;
  chroma: number;
  radius: number;
  density: number;
  framed: boolean;
  shadowed: boolean;
};

const DEFAULT: Skin = { hue: 262, chroma: 0.185, radius: 1, density: 0, framed: false, shadowed: false };

/** The accent pair the light and dark themes need, written the way tokens.css does. */
function accent(skin: Skin) {
  return `light-dark(oklch(0.55 ${skin.chroma} ${skin.hue}), oklch(0.74 ${(skin.chroma * 0.76).toFixed(3)} ${skin.hue}))`;
}

/** One `--token: value;` line per override, in the order the stylesheet declares them. */
function declarations(skin: Skin): Array<[string, string]> {
  const control = Math.round(6 * skin.radius);
  const panel = Math.round(8 * skin.radius);
  const lines: Array<[string, string]> = [
    ['--color-accent', accent(skin)],
    ['--radius-control', `${control}px`],
    ['--radius-panel', `${panel}px`],
    ['--radius-overlay', `${Math.round(12 * skin.radius)}px`],
    ['--radius-dialog', `${Math.round(14 * skin.radius)}px`],
  ];
  if (skin.density !== 0) {
    for (const [token, base] of [
      ['--control-xs', 24],
      ['--control-sm', 28],
      ['--control-md', 32],
      ['--control-lg', 36],
    ] as const) {
      lines.push([token, `${base + skin.density}px`]);
    }
  }
  // Frame and overlay line are what "outlined" means; in the flat default both are
  // transparent and the hierarchy is fill alone.
  lines.push(['--color-frame', skin.framed ? 'var(--color-line)' : 'transparent']);
  lines.push(['--color-overlay-line', skin.framed ? 'var(--color-line)' : 'transparent']);
  lines.push(['--shadow-small', skin.shadowed ? '0 1px 2px light-dark(oklch(0.18 0.01 265 / 0.05), rgb(0 0 0 / 0.3))' : 'none']);
  return lines;
}

function css(skin: Skin) {
  return [
    ':root {',
    ...declarations(skin).map(([token, value]) => `  ${token}: ${value};`),
    '}',
  ].join('\n');
}

/** The preview scope: the variables land on this element, nothing else on the page. */
function scope(skin: Skin): React.CSSProperties {
  const style: Record<string, string> = {};
  for (const [token, value] of declarations(skin)) style[token] = value;
  return style as React.CSSProperties;
}

function Row({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="skin-row">
      <div className="skin-row-label">
        <span>{label}</span>
        {hint && <span className="skin-hint">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

export default function SkinsPage() {
  const [skin, setSkin] = useState<Skin>(DEFAULT);
  const generated = useMemo(() => css(skin), [skin]);

  return (
    <div className="skins">
      <header className="skins-head">
        <h1>皮肤工坊</h1>
        <p>
          调一组变量，看它落在真实部件上的样子。左边只是把 <code>:root</code> 里的值改掉，
          所以出来的东西和 <code>styles/skins/</code> 里的皮肤是同一种文件，复制就能用。
        </p>
      </header>

      <div className="skins-grid">
        <div className="skins-panel">
          <div className="skins-panel-head">强调色</div>
          <Row label="色相">
            <input
              className="skin-range"
              type="range"
              min={0}
              max={360}
              value={skin.hue}
              onChange={(event) => setSkin({ ...skin, hue: Number(event.currentTarget.value) })}
              aria-label="强调色色相"
            />
            <div className="skin-swatches">
              {ACCENTS.map((accent) => (
                <button
                  key={accent.label}
                  type="button"
                  className="skin-swatch"
                  aria-label={accent.label}
                  title={accent.label}
                  aria-pressed={skin.hue === accent.hue && skin.chroma === accent.chroma}
                  style={{ background: `oklch(0.6 ${accent.chroma} ${accent.hue})` }}
                  onClick={() => setSkin({ ...skin, hue: accent.hue, chroma: accent.chroma })}
                />
              ))}
            </div>
          </Row>
          <Row label="饱和度">
            <input
              className="skin-range"
              type="range"
              min={4}
              max={26}
              value={Math.round(skin.chroma * 100)}
              onChange={(event) => setSkin({ ...skin, chroma: Number(event.currentTarget.value) / 100 })}
              aria-label="强调色饱和度"
            />
          </Row>

          <div className="skins-panel-head">形状</div>
          <Row label="圆角">
            <SegmentedControl
              data-block
              value={String(skin.radius)}
              onValueChange={(next) => next && setSkin({ ...skin, radius: Number(next) })}
              aria-label="圆角"
            >
              <SegmentedControlIndicator />
              {RADII.map((item) => (
                <SegmentedControlItem key={item.scale} value={String(item.scale)}>
                  {item.label}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
          </Row>
          <Row label="密度">
            <SegmentedControl
              data-block
              value={String(skin.density)}
              onValueChange={(next) => next && setSkin({ ...skin, density: Number(next) })}
              aria-label="密度"
            >
              <SegmentedControlIndicator />
              {DENSITIES.map((item) => (
                <SegmentedControlItem key={item.delta} value={String(item.delta)}>
                  {item.label}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
          </Row>

          <div className="skins-panel-head">层次</div>
          <label className="skin-check">
            <Checkbox
              checked={skin.framed}
              onCheckedChange={(checked) => setSkin({ ...skin, framed: checked === true })}
            >
              <CheckboxIndicator />
            </Checkbox>
            <span>给面板和浮层描边</span>
          </label>
          <label className="skin-check">
            <Checkbox
              checked={skin.shadowed}
              onCheckedChange={(checked) => setSkin({ ...skin, shadowed: checked === true })}
            >
              <CheckboxIndicator />
            </Checkbox>
            <span>保留日常浅阴影</span>
          </label>

          <div className="skins-actions">
            <Button data-size="sm" onClick={() => setSkin(DEFAULT)}>
              恢复默认
            </Button>
          </div>
        </div>

        <div className="skins-preview" style={scope(skin)} data-skin-preview>
          <div className="skins-preview-head">
            <span>预览</span>
            <span className="skin-hint">只作用于这个框</span>
          </div>

          <div className="skin-card">
            <div className="skin-card-head">
              <strong>新建项目</strong>
              <span className="badge" data-tone="success">草稿</span>
            </div>
            <div className="skin-card-body">
              <label className="field">
                <span className="field-label">项目名称</span>
                <Input defaultValue="雪滴计划" />
                <span className="field-hint">显示在侧栏和页面标题上。</span>
              </label>
              <div className="skin-inline">
                <Button data-variant="primary" data-size="sm">保存</Button>
                <Button data-size="sm">取消</Button>
                <Button data-variant="ghost" data-size="sm">稍后</Button>
              </div>
              <div className="skin-inline">
                <span className="badge">默认</span>
                <span className="badge" data-tone="info">信息</span>
                <span className="badge" data-tone="warning">风险</span>
                <span className="badge" data-tone="danger">失败</span>
              </div>
              <label className="settings-row">
                <span className="settings-copy">
                  <span className="field-label">桌面通知</span>
                  <span className="field-hint">只在被提及时提醒。</span>
                </span>
                <Switch defaultChecked aria-label="桌面通知"><SwitchThumb /></Switch>
              </label>
              <SegmentedControl defaultValue="week" aria-label="视图">
                <SegmentedControlIndicator />
                <SegmentedControlItem value="day">日</SegmentedControlItem>
                <SegmentedControlItem value="week">周</SegmentedControlItem>
                <SegmentedControlItem value="month">月</SegmentedControlItem>
              </SegmentedControl>
            </div>
          </div>

          <div className="skin-panel">
            <div className="skin-panel-head">成员</div>
            <div className="skin-panel-row">
              <span>林知</span>
              <span className="field-hint">今天 10:24</span>
            </div>
            <div className="skin-panel-row">
              <span>陈默</span>
              <span className="field-hint">昨天 16:02</span>
            </div>
          </div>
        </div>
      </div>

      <section className="skins-output" aria-label="生成的样式">
        <h2>复制到你的样式表</h2>
        <p className="skins-output-note">
          放在 <code>snowdrop-ui/styles.css</code> 之后。深色主题用的是同一对值，<code>light-dark()</code>{' '}
          会按 <code>data-theme</code> 或系统配色选一个。
        </p>
        <Code lang="css" code={generated} />
      </section>
    </div>
  );
}
