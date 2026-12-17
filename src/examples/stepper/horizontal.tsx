import Stepper from '../../../templates/blocks/stepper';

export const meta = {
  order: 1,
  label: '横向',
  note: '横排说明流程顺序，当前步骤用中性底色并带一个动作；说明文字在窄屏收起。',
};

export default function StepperHorizontal({
  orientation = 'horizontal',
}: {
  orientation?: 'horizontal' | 'vertical';
}) {
  return <Stepper orientation={orientation} />;
}
