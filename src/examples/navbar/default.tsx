import Navbar from '../../../templates/blocks/navbar';

export const meta = {
  order: 1,
  label: '顶栏',
  note: '品牌、上级页面、搜索和账户在同一行；放不下时搜索先收成图标，路径再省略。',
};

export default function NavbarDefault({
  search = true, bordered = true,
}: {
  search?: boolean;
  bordered?: boolean;
}) {
  return <Navbar search={search} bordered={bordered} />;
}
