import SettingsBlock from '../../../templates/blocks/settings';

export const meta = {
  order: 5,
  label: '空集成',
  note: '一个集成都没接时，整节换成系统的空状态：说清接上会同步什么，给一个出口。',
};

export default function SettingsIntegrations() {
  return <SettingsBlock section="integrations" />;
}
