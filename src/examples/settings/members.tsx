import SettingsBlock from '../../../templates/blocks/settings';

export const meta = {
  order: 2,
  label: '禁用行',
  note: '到上限的那一行淡出并按禁用显示，说明写清原因和下一步。',
};

export default function SettingsMembers() {
  return <SettingsBlock section="members" />;
}
