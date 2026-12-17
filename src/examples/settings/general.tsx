import SettingsBlock from '../../../templates/blocks/settings';

export const meta = {
  order: 1,
  label: '常规',
  note: '左栏分节、右栏一列表单行；默认视图改过之后，底部才出现保存条。',
};

export default function SettingsGeneral({
  variant = 'page', readOnly = false,
}: {
  variant?: 'page' | 'panel';
  readOnly?: boolean;
}) {
  return <SettingsBlock variant={variant} readOnly={readOnly} unsaved={{ view: '列表' }} />;
}
