import Navbar from '../../../templates/blocks/navbar';

export const meta = {
  order: 2,
  label: '根页面',
  note: '最外层页面没有上级，也没有全局搜索：只留品牌、页面名和账户。',
};

export default function NavbarRoot() {
  return <Navbar parent="" page="首页" search={false} bordered={false} />;
}
