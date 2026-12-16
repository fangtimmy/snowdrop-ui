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
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Demo, Snippet } from './parts';

/** The `navigation-menu` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'navigation-menu',
  group: '结构',
  order: 33,
  title: '导航菜单',
  note: '顶栏的一排入口，点开是一整版链接；它换的是站点分区，所以既不是菜单行，也不是标签页。',
};

const resources = [
  { href: '#docs', title: '文档', description: '安装、主题与浏览器下限。' },
  { href: '#templates', title: '模板', description: '从应用外壳开始，整页复制。' },
  { href: '#changelog', title: '更新日志', description: '每个版本的破坏性变更。' },
  { href: '#examples', title: '示例仓库', description: '陈默整理的 40 个可运行示例。' },
];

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

export default function Demo_navigation_menu() {
  return (
    <>
          <Demo label="当前页 · 一个入口停用">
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
          </Demo>
          <Demo label="宽面板 · 文档两栏（悬停展开）">
            <NavigationMenu aria-label="文档导航">
              <NavigationMenuList>
                <NavigationMenuItem value="docs">
                  <NavigationMenuTrigger>
                    文档
                    <ChevronDown aria-hidden="true" />
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                        gap: 'var(--space-4)',
                      }}
                    >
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
                    <ChevronDown aria-hidden="true" />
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
          </Demo>
          <Demo label="产品入口 · 产品面板展开">
            <NavigationMenu aria-label="产品导航" defaultValue="products">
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
                      <li>
                        <NavigationMenuLink href="#roadmap">
                          <span>路线图</span>
                          <span data-slot="hint">林知维护的功能计划，排到 2026 年底。</span>
                        </NavigationMenuLink>
                      </li>
                      <li>
                        <NavigationMenuLink href="#components">
                          <NavigationMenuLinkIcon mirror>
                            <ArrowRight aria-hidden="true" />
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
                  <NavigationMenuLink href="#pricing">定价</NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
              <NavigationMenuIndicator />
              <NavigationMenuViewport sideOffset={8} />
            </NavigationMenu>
          </Demo>
          <Snippet code={`import {
  NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuIndicator,
  NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, NavigationMenuViewport,
} from "@ui-sdk/react/navigation-menu";

export const MainNav = () => (
  <NavigationMenu aria-label="主导航" defaultValue="products">
    <NavigationMenuList>
      <NavigationMenuItem value="products">
        <NavigationMenuTrigger>产品</NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul>
            <li>
              <NavigationMenuLink href="#projects">
                <span>项目工作台</span>
                <span data-slot="hint">看板、今天的截止项和最近一次发布。</span>
              </NavigationMenuLink>
            </li>
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink href="#pricing" current>定价</NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenuList>
    <NavigationMenuIndicator />
    <NavigationMenuViewport sideOffset={8} />
  </NavigationMenu>
);`} />
        
    </>
  );
}
