import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuIndicator,
  NavigationMenuLink,
  NavigationMenuLinkIcon,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from '@ui-sdk/react/navigation-menu';
import { ChevronRight, ChevronDown } from 'kubai-icons-react/line';

export const meta = {
  order: 1,
  label: '产品入口 · 产品面板展开',
  note: '默认展开的是产品面板：三个页面入口，最后一个用箭头说「这里还有别的」。',
};

const resources = [
  { href: '#docs', title: '文档', description: '安装、主题与浏览器下限。' },
  { href: '#templates', title: '模板', description: '从应用外壳开始，整页复制。' },
  { href: '#changelog', title: '更新日志', description: '每个版本的破坏性变更。' },
  { href: '#examples', title: '示例仓库', description: '陈默整理的 40 个可运行示例。' },
];

export default function NavigationMenuProducts({
  delay = 50, sideOffset = 8, closeOnSelect = true,
}: {
  delay?: 50 | 150 | 300;
  sideOffset?: 8 | 4 | 12;
  closeOnSelect?: boolean;
}) {
  return (
    <div className="stack" style={{ alignSelf: 'start' }}>
      <NavigationMenu delay={delay} closeOnSelect={closeOnSelect} aria-label="产品导航" defaultValue="products">
        <NavigationMenuList>
          <NavigationMenuItem value="products">
            <NavigationMenuTrigger>
              产品
              <ChevronDown trigger="auto" />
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
                <li>
                  <NavigationMenuLink href="#roadmap">
                    <span>路线图</span>
                    <span data-slot="hint">林知维护的功能计划，排到 2026 年底。</span>
                  </NavigationMenuLink>
                </li>
                <li>
                  <NavigationMenuLink href="#components">
                    <NavigationMenuLinkIcon mirror>
                      <ChevronRight trigger="auto" />
                    </NavigationMenuLinkIcon>
                    <span>全部 24 个组件</span>
                  </NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem value="resources">
            <NavigationMenuTrigger>
              资源
              <ChevronDown trigger="auto" />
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
            <NavigationMenuLink href="#pricing">定价</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
        <NavigationMenuIndicator />
        <NavigationMenuViewport sideOffset={sideOffset} />
      </NavigationMenu>
    </div>
  );
}
