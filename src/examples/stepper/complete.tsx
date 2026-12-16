import Stepper from '../../../templates/blocks/stepper';

/** 走完一遍：每个圆里是勾，连线整段是强调色，没有当前步骤也没有待办动作。 */
const finished = [
  { id: 'f1', title: '需求确认', note: '11月10日 林知确认范围', status: 'done' as const },
  { id: 'f2', title: '设计评审', note: '11月12日 两条无障碍意见已改完', status: 'done' as const },
  { id: 'f3', title: '灰度发布', note: '11月20日 已放到 50%', status: 'done' as const },
];

export const meta = {
  order: 3,
  label: '全部完成',
  note: '走完后不再有当前步骤：勾代替数字，连线整段变强调色，操作全部收起。',
};

export default function StepperComplete() {
  return <Stepper steps={finished} />;
}
