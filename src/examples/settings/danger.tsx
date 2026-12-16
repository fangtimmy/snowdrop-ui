import SettingsBlock from '../../../templates/blocks/settings';

export const meta = {
  order: 4,
  label: '危险区',
  note: '归档要在对话框里再点一次才生效；删除因为还有一次未完成的发布被挡住，行里写着原因。',
};

export default function SettingsDanger() {
  return <SettingsBlock section="danger" />;
}
