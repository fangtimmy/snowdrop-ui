// Each entry points at a real, in-flow example. Opening a second anchored
// popup on the same page would interfere with the first one's focus.
export const comparisons = [
  { id: 'actions', label: '动作与选择', examples: ['buttons/variants', 'toggle/favourite', 'segmented/views', 'tabs/toolbar', 'choices/sdk-controls', 'toolbar/workbench'] },
  { id: 'inputs', label: '表单输入', examples: ['field/described', 'number-input/quantity', 'password-input/empty', 'select/searchable', 'combobox/multiple', 'otp-input/filled', 'fields/segments', 'token-input/comment'] },
  { id: 'lists', label: '菜单与列表', examples: ['menu/submenu', 'listbox/single', 'command/project', 'tree/files'] },
  { id: 'feedback', label: '反馈与数据', examples: ['badges/semantics', 'notices/tones', 'slider/canary', 'progress/uploading', 'meter/storage', 'rating/score', 'table/projects'] },
  { id: 'layers', label: '浮层与面板', examples: ['overlays/tooltips', 'dialog/confirm', 'drawer/members', 'hover-card/keyboard', 'panels/surfaces'] },
  { id: 'pages', label: '业务页面', examples: ['settings/general', 'list-view/members', 'agenda/week', 'app-shell/inset', 'release-panel/ready'] },
];

export function comparisonFor(id: string) {
  const group = comparisons.find(({ examples }) => examples.some((key) => key.startsWith(id + '/')));
  return {
    label: group ? '同类对照' : '试用皮肤',
    search(search: string) {
      const params = new URLSearchParams(search);
      params.set('compare', group?.id ?? id);
      return params.toString();
    },
  };
}
