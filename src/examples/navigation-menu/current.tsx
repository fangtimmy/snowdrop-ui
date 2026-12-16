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
import { ChevronDown } from 'lucide-react';

export const meta = {
  order: 2,
  label: '当前页 · 一个入口停用',
  note: '定价用 current 标出你所在的页面；企业版入口停用，只是变暗，点不开也进不了 Tab。',
};

const resources = [
  { href: '#docs', title: '文档', description: '安装、主题与浏览器下限。' },
  { href: '#templates', title: '模板', description: '从应用外壳开始，整页复制。' },
  { href: '#changelog', title: '更新日志', description: '每个版本的破坏性变更。' },
  { href: '#examples', title: '示例仓库', description: '陈默整理的 40 个可运行示例。' },
];

export default function NavigationMenuCurrent() {
  return (
    <NavigationMenu aria-label="主导航（定价页）">
      <NavigationMenuList>
        <NavigationMenuItem value="products">
          <NavigationMenuTrigger>
            产品
            <ChevronDown aria-hidden="true" />
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul>
              <li>
                <NavigationMenuLink href="#projects">
                  <span>项目工作台</span>
                  <span data-slot="hint">看板、今天的截止项和最近一次发布。</span>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#tokens">
                  <span>设计系统</span>
                  <span data-slot="hint">组件版本与 token 变更，按季度归档。</span>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="resources">
          <NavigationMenuTrigger>
            资源
            <ChevronDown aria-hidden="true" />
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul>
              {resources.map((link) => (
                <li key={link.title}>
                  <NavigationMenuLink href={link.href}>
                    <span>{link.title}</span>
                    <span data-slot="hint">{link.description}</span>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#pricing" current>定价</NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem value="enterprise">
          <NavigationMenuTrigger disabled>
            企业版
            <ChevronDown aria-hidden="true" />
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul>
              <li>
                <NavigationMenuLink href="#sso">
                  <span>单点登录</span>
                  <span data-slot="hint">内测中，需要林知开通。</span>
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
