import SettingsBlock from '../../../templates/blocks/settings';

export const meta = {
  order: 4,
  label: '单栏',
  note: '没有分节导航时同一组行照样成立，可以放进抽屉或对话框。',
};

export default function SettingsPanel() {
  return <SettingsBlock section="billing" variant="panel" />;
}
