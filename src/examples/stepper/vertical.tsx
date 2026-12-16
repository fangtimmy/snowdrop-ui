import Stepper, { migration } from '../../../templates/blocks/stepper';

export const meta = {
  order: 2,
  label: '纵向',
  note: '纵排能放下每一步的说明和操作；出错的一步用危险色，说明写清怎么修。',
};

export default function StepperVertical() {
  return <Stepper steps={migration} orientation="vertical" label="计费后台迁移" />;
}
