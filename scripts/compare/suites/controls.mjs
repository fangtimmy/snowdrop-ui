/**
 * What the comparison renders, and what it measures.
 *
 * A suite pairs one HeroUI fixture with one Snowdrop fixture: same copy, fonts,
 * viewport and theme. The probes are the contract between the two documents —
 * they name a part by role and accessible name, or by a selector when the
 * reference has no role, so the same list measures both sides.
 *
 * A family with no suite is reported as missing, never as passing.
 */

const suite = {
  controls: {
    title: '基础控件',
    components: ['button', 'badge', 'avatar', 'choices', 'field', 'progress', 'tabs', 'accordion'],
    height: 830,
    fixtures: { hero: 'reference.jsx', ours: 'snowdrop.jsx' },
    ready: '#accordion button',
    probes: [
      { key: 'button/primary', within: '#actions', role: 'button', name: '保存更改' },
      { key: 'button/secondary', within: '#actions', role: 'button', name: '取消' },
      { key: 'button/ghost', within: '#actions', role: 'button', name: '更多' },
      { key: 'button/outline', within: '#actions', role: 'button', name: '导出' },
      { key: 'button/danger', within: '#actions', role: 'button', name: '删除' },
      { key: 'button/sm', within: '#sizes', role: 'button', name: '上传', index: 0 },
      { key: 'button/md', within: '#sizes', role: 'button', name: '上传', index: 1 },
      { key: 'button/lg', within: '#sizes', role: 'button', name: '上传', index: 2 },
      { key: 'chip/neutral', within: '#chips', selector: ':scope > *', index: 0 },
      { key: 'chip/success', within: '#chips', selector: ':scope > *', index: 2 },
      { key: 'avatar/md', within: '#avatars', selector: ':scope > *', index: 1 },
      // `color.border` is accepted: the reference draws its unchecked edge with a
      // shadow ring over a transparent border; ours is one explicit 1px border in
      // `--color-control-line` so there is never a ring and a border at once.
      { key: 'checkbox/off', within: '#choices', selector: { hero: '[data-slot=checkbox-control]', ours: '[data-slot=checkbox]' }, index: 0, accept: ['color.border'] },
      { key: 'checkbox/on', within: '#choices', selector: { hero: '[data-slot=checkbox-control]', ours: '[data-slot=checkbox]' }, index: 1, pseudo: { hero: '::before' } },
      { key: 'switch/off', within: '#choices', selector: { hero: '[data-slot=switch-control]', ours: '[data-slot=switch]' }, index: 0 },
      { key: 'switch/on', within: '#choices', selector: { hero: '[data-slot=switch-control]', ours: '[data-slot=switch]' }, index: 1 },
      // The field's inset is on the group on our side and on the input on HeroUI's.
       { key: 'field/input', within: '#field', selector: 'input', accept: ['borderWidth', 'padding'] },
      { key: 'progress/track', within: '#progress', selector: '[role=progressbar] > *' },
      { key: 'segmented/item', within: '#segmented', selector: '[role=radio], [role=tab]', index: 0 },
      { key: 'tabs/root', within: '#tabs', selector: '[role=tablist]' },
      { key: 'tabs/active', within: '#tabs', selector: '[role=tab][aria-selected=true], [role=tab][data-selected]' },
      // The track is painted on the list container on HeroUI's side and on the
      // tablist itself on ours; the surface is the same layer, one node apart.
      { key: 'tabs/pill', within: '#tabs-primary', selector: '[role=tablist]', accept: ['color.background', 'radius'] },
      { key: 'tabs/pill-active', within: '#tabs-primary', selector: '[role=tab][aria-selected=true]', accept: ['color.background', 'radius'] },
      { key: 'accordion/trigger', within: '#accordion', selector: 'button', index: 0 },
      // The inset lives on the panel for us and on the body inside it for the
      // reference; the copy starts at the same place, the padding is one node in.
      { key: 'accordion/panel', within: '#accordion', selector: '[role=region], [data-slot=accordion-panel]', accept: ['padding'] },
    ],
    change: [
      ['click', '#accordion button', 1],
      ['click', '#tabs [role=tab]', 1],
      ['click', '#segmented [role=radio], #segmented [role=tab]', 1],
      ['focus', '#field input'],
      ['hover', '#actions button', 0],
    ],
  }
};

export default suite;
