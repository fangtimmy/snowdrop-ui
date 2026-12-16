import SettingsBlock from '../../../templates/blocks/settings';

export const meta = {
  order: 2,
  label: '成员',
  note: '默认角色和审批在上，待处理的邀请列出邮箱与发出人；到上限的席位行按禁用显示并写明原因。',
};

export default function SettingsMembers() {
  return <SettingsBlock section="members" />;
}
