import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuIndicator,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from '@ui-sdk/react/navigation-menu';
import { ChevronDown } from 'kubai-icons-react/line';

export const meta = {
  order: 3,
  label: '宽面板 · 文档两栏',
  note: '悬停或点开「文档」：一个面板排两栏，入门在左、参考在右，两栏都是普通链接列表。',
};

const gettingStarted = [
  { href: '#install', title: '安装', description: '两个包，一条 import。' },
  { href: '#theme', title: '主题与皮肤', description: '只改变量，不动几何。' },
  { href: '#baseline', title: '浏览器下限', description: 'Chrome 123 起。' },
];

const reference = [
  { href: '#props', title: '属性表', description: '每个部件的公开属性。' },
  { href: '#changelog', title: '变更记录', description: '0.2.0 之后的所有条目。' },
  { href: '#migration', title: '从 0.1 迁移', description: '类名和 token 的替换表。' },
];

export default function NavigationMenuWide() {
  return (
    <NavigationMenu aria-label="文档导航">
      <NavigationMenuList>
        <NavigationMenuItem value="docs">
          <NavigationMenuTrigger>
            文档
            <ChevronDown trigger="auto" />
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid">
              <ul>
                {gettingStarted.map((link) => (
                  <li key={link.title}>
                    <NavigationMenuLink href={link.href}>
                      <span>{link.title}</span>
                      <span data-slot="hint">{link.description}</span>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
              <ul>
                {reference.map((link) => (
                  <li key={link.title}>
                    <NavigationMenuLink href={link.href}>
                      <span>{link.title}</span>
                      <span data-slot="hint">{link.description}</span>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="guides">
          <NavigationMenuTrigger>
            指南
            <ChevronDown trigger="auto" />
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul>
              <li>
                <NavigationMenuLink href="#templates">
                  <span>用模板起步</span>
                  <span data-slot="hint">周野的移动端工作台，从外壳开始搭。</span>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
      <NavigationMenuIndicator />
      <NavigationMenuViewport sideOffset={8} />
    </NavigationMenu>
  );
}
