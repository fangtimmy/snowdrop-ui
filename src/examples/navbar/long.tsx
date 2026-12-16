import Navbar from '../../../templates/blocks/navbar';

export const meta = {
  order: 3,
  label: '长页面名',
  note: '页面名再长也留在路径里省略，搜索框先收成图标，账户始终停在行尾。',
};

export default function NavbarLong() {
  return (
    <Navbar
      parent="计费后台"
      page="2026 年 11 月发票与订阅对账（含团队席位变更、年度预付续约、差额补收与退款冲销、第三版复核）"
      sticky
    />
  );
}
