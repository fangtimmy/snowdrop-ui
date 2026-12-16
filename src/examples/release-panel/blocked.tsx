import ReleasePanel, { blocked } from '../../../templates/blocks/release-panel';

export const meta = {
  order: 2,
  label: '被阻塞',
  note: '评审未通过时状态转红、灰度停在 25%、阻塞项带 issue 和负责人；吴桐已离职，通知按钮禁用。',
};

export default function ReleasePanelBlocked() {
  return <ReleasePanel release={blocked} />;
}
