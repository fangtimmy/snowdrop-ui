import ReleasePanel from '../../../templates/blocks/release-panel';

export const meta = {
  order: 3,
  label: '读取中',
  note: '数据没回来时骨架不动：占位条按加载后的行高预留，灰度一栏说明还在读，三个动作全不可点。',
};

export default function ReleasePanelLoading() {
  return <ReleasePanel state="loading" />;
}
