import SettingsBlock from '../../../templates/blocks/settings';

export const meta = {
  order: 1,
  label: '通知',
  note: '每行一个设置，控件在右；拨动开关后底部才出现保存条。',
};

export default function SettingsNotifications() {
  return <SettingsBlock />;
}
