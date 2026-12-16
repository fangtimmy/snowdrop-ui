import SettingsBlock from '../../../templates/blocks/settings';

export const meta = {
  order: 3,
  label: '空态',
  note: '没有连接任何集成时，用系统的空状态给出原因和一个出口。',
};

export default function SettingsIntegrations() {
  return <SettingsBlock section="integrations" />;
}
