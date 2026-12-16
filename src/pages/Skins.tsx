import { useState } from 'react';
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

const softSkin = document.documentElement.dataset.skin === 'soft';

const ACCENTS: Array<{ label: string; hue: number; chroma: number }> = [
  { label: '雪蓝', hue: 262, chroma: 0.185 },
  { label: '苔绿', hue: 152, chroma: 0.13 },
  { label: '青瓷', hue: 195, chroma: 0.12 },
  { label: '丁香', hue: 300, chroma: 0.15 },
  { label: '赭石', hue: 45, chroma: 0.14 },
  { label: '砖红', hue: 25, chroma: 0.16 },
];

const GEOMETRY = [
  { key: 'scale', label: '整体缩放', min: 0.85, max: 1.25 },
  { key: 'density', label: '间距密度', min: 0.65, max: 1.4 },
  { key: 'radius', label: '通用圆角', min: 0, max: 1.8 },
  { key: 'checkbox', label: '复选框圆角', min: 0, max: 5 },
] as const;

const OPTIONS = [
  { key: 'pill', label: '按钮', values: ['跟随圆角', '胶囊'] },
  { key: 'nav', label: '当前导航', values: ['中性', '主题色'] },
  { key: 'selection', label: '选中行', values: ['中性', '主题色'] },
] as const;

type Skin = {
  hue: number;
  chroma: number;
  radius: number;
  density: number;
  scale: number;
  checkbox: number;
  pill: boolean;
  nav: boolean;
  selection: boolean;
  framed: boolean;
  shadowed: boolean;
};

const DEFAULT: Skin = {
  hue: 262, chroma: 0.185, radius: 1, density: 1, scale: 1, checkbox: 4,
  pill: true, nav: false, selection: true, framed: false, shadowed: false,
};

function accent({ hue, chroma }: Pick<Skin, 'hue' | 'chroma'>) {
  // Bright cyans lose contrast against white when mapped to sRGB. Taper the
  // lightness there, keeping the default blue at the tokens.css value.
  const cyan = Math.max(0, 1 - Math.abs(hue - 185) / 77);
  const blue = Math.max(0, 1 - Math.abs(hue - 262) / 30);
  const lightness = Math.min(0.55, 0.53 + chroma * (0.11 * blue - 0.35 * cyan));
  const light = `oklch(${Number(lightness.toFixed(3))} ${chroma} ${hue})`;
  const dark = `oklch(0.74 ${Number((chroma * 0.14 / 0.185).toFixed(3))} ${hue})`;
  return `light-dark(${light}, ${dark})`;
}

function declarations(skin: Skin) {
  const frame = skin.framed ? 'var(--color-line)' : 'transparent';
  return {
    '--color-accent': accent(skin),
    '--ui-scale': skin.scale,
    '--ui-density': skin.density,
    '--ui-roundness': skin.radius,
    '--radius-checkbox': `calc(${skin.checkbox} * var(--ui-unit))`,
    '--radius-button': skin.pill ? 'var(--radius-pill)' : 'var(--radius-control)',
    ...(skin.nav && { '--color-current': 'var(--color-accent-soft)' }),
    ...(!skin.selection && { '--color-selection': 'var(--color-current-neutral)' }),
    '--color-frame': frame,
    '--color-overlay-line': frame,
    '--shadow-small': skin.shadowed ? '0 1px 2px light-dark(oklch(0.18 0.01 265 / 0.05), rgb(0 0 0 / 0.3))' : 'none',
  };
}

function Row({ label, hint, children }: { label: string; hint: string; children: React.ReactNode }) {
  return (
    <div className="skin-row">
      <div className="skin-row-label">
        <span>{label}</span>
        <span className="skin-hint">{hint}</span>
      </div>
      {children}
    </div>
  );
}

export default function SkinsPage() {
  const [skin, setSkin] = useState<Skin>(DEFAULT);
  const tokens = declarations(skin);
  const generated = [
    ':root {',
    ...Object.entries(tokens).map(([name, value]) => `  ${name}: ${value};`),
    '}',
  ].join('\n');

  return (
    <div className="skins">
      <header className="skins-head">
        <h1>皮肤工坊</h1>
        <p>调整强调色、形状和层次，切换顶部配色查看效果。下方的 CSS 可直接复制。</p>
      </header>

      <div className="skins-grid">
        <div className="skins-panel">
          <div className="skins-panel-head">强调色</div>
          <Row label="色相" hint={`${skin.hue}°`}>
            <input
              className="skin-range"
              type="range"
              min={0}
              max={360}
              value={skin.hue}
              aria-valuetext={`${skin.hue}°`}
              style={{ color: tokens['--color-accent'] }}
              onChange={(event) => setSkin({ ...skin, hue: event.currentTarget.valueAsNumber })}
              aria-label="强调色色相"
            />
            <div className="skin-swatches">
              {ACCENTS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  className="skin-swatch"
                  aria-label={preset.label}
                  title={preset.label}
                  aria-pressed={skin.hue === preset.hue && skin.chroma === preset.chroma}
                  style={{ background: accent(preset) }}
                  onClick={() => setSkin({ ...skin, hue: preset.hue, chroma: preset.chroma })}
                />
              ))}
            </div>
          </Row>
          <Row label="色度" hint={skin.chroma.toFixed(3)}>
            <input
              className="skin-range"
              type="range"
              min={0.04}
              max={0.26}
              step={0.005}
              value={skin.chroma}
              style={{ color: tokens['--color-accent'] }}
              onChange={(event) => setSkin({ ...skin, chroma: event.currentTarget.valueAsNumber })}
              aria-label="强调色色度"
            />
          </Row>

          <div className="skins-panel-head">形状</div>
          {GEOMETRY.map(({ key, label, min, max }) => (
            <Row key={key} label={label} hint={key === 'checkbox' ? `${skin[key]} / 16` : `${Math.round(skin[key] * 100)}%`}>
              <input
                className="skin-range" type="range" aria-label={label}
                min={min} max={max} step={key === 'checkbox' ? 0.5 : 0.01} value={skin[key]}
                onChange={(event) => setSkin({ ...skin, [key]: event.currentTarget.valueAsNumber })}
              />
            </Row>
          ))}
          {OPTIONS.map(({ key, label, values }) => (
            <Row key={key} label={label} hint={values[Number(skin[key])]!}>
              <SegmentedControl
                data-block aria-label={label} value={String(skin[key])}
                onValueChange={(next) => next && setSkin({ ...skin, [key]: next === 'true' })}
              >
                <SegmentedControlIndicator />
                {values.map((value, i) => (
                  <SegmentedControlItem key={value} value={String(Boolean(i))}>{value}</SegmentedControlItem>
                ))}
              </SegmentedControl>
            </Row>
          ))}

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

        <div className="skins-preview" style={tokens as React.CSSProperties} data-skin-preview data-ui-theme="">
          <div className="skins-preview-head">
            <span>预览</span>
            <span className="skin-hint">{softSkin ? '基于柔和皮肤' : '基于默认皮肤'}</span>
          </div>

          <div className="panel skin-card">
            <div className="panel-head">
              <strong className="panel-title">新建项目</strong>
              <span className="badge" data-tone="success">草稿</span>
            </div>
            <div className="panel-body">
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

          <div className="skin-current" aria-current="page">发布面板</div>
          <div className="table-frame">
            <table className="table" aria-label="项目选择">
              <tbody>
                {['设计系统', '手册改版'].map((name, i) => (
                  <tr key={name}>
                    <td className="table-check">
                      <Checkbox aria-label={`选择${name}`} defaultChecked={i === 0}><CheckboxIndicator /></Checkbox>
                    </td>
                    <td>{name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="panel skin-panel">
            <div className="panel-head"><strong className="panel-title">成员</strong></div>
            <div className="settings-row">
              <span>林知</span>
              <span className="field-hint">今天 10:24</span>
            </div>
            <div className="settings-row">
              <span>陈默</span>
              <span className="field-hint">昨天 16:02</span>
            </div>
          </div>
        </div>
      </div>

      <section className="skins-output" aria-label="生成的样式">
        <h2>复制到你的样式表</h2>
        <p className="skins-output-note">
          先导入 <code>snowdrop-ui/styles.css</code>
          {softSkin && <>，再导入 <code>snowdrop-ui/skins/soft.css</code></>}，最后粘贴以下 CSS。
          <code>light-dark()</code> 会随配色切换。
        </p>
        <Code lang="css" code={generated} />
      </section>
    </div>
  );
}
