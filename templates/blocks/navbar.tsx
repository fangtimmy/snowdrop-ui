import type { ReactNode } from 'react';
import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar';
import { Button } from '@ui-sdk/react/button';
import { Input } from '@ui-sdk/react/input';
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu';
import { ChevronRight, Layers, Plus, Search } from 'lucide-react';

/**
 * The bar above the content: brand, page path, a search field and the account.
 *
 * `parent` / `page` / `search` describe the default content of the two middle
 * slots; pass `start`, `center` or `end` to replace a slot outright. The bar is
 * one control row and keeps that height when the window narrows — the path shortens
 * first, then the search field leaves, so the account never moves.
 *
 * Copy this file with `styles/compositions/navbar.css`; `data-sticky` and
 * `data-bordered` are the two switches the file reads.
 */
export default function Navbar({
  parent = '设计系统',
  parentHref,
  page = '发布面板',
  search = true,
  sticky = false,
  bordered = true,
  brand,
  start,
  center,
  end,
}: {
  /** The level above `page`; an empty string drops the crumb. */
  parent?: string;
  /** Omit when the parent is just a workspace label, not a destination. */
  parentHref?: string;
  page?: string;
  /** The default search field; `false` leaves the field out. */
  search?: boolean;
  sticky?: boolean;
  bordered?: boolean;
  brand?: ReactNode;
  start?: ReactNode;
  center?: ReactNode;
  end?: ReactNode;
}) {
  const searchEntry = center ?? (search ? (
    <div className="navbar-search input-group">
      <Search aria-hidden="true" />
      <Input aria-label="搜索项目" placeholder="搜索项目、成员或日期" />
    </div>
  ) : null);

  return (
    <header className="navbar" data-sticky={sticky || undefined} data-bordered={bordered || undefined}>
      <div className="navbar-brand">
        {brand ?? (
          <>
            <span className="navbar-brand-mark"><Layers aria-hidden="true" /></span>
            Atlas
          </>
        )}
      </div>

      <div className="navbar-start">
        {start ?? (
          <nav className="breadcrumbs" aria-label="当前位置">
            {parent && (
              <>
                {parentHref
                  ? <a className="navbar-path-parent" href={parentHref}>{parent}</a>
                  : <span className="navbar-path-parent">{parent}</span>}
                <ChevronRight aria-hidden="true" />
              </>
            )}
            <span className="navbar-page" aria-current="page">{page}</span>
          </nav>
        )}
      </div>

      {searchEntry && <div className="navbar-center">{searchEntry}</div>}

      <div className="navbar-end">
        {end ?? (
          <>
            {/* The label folds into the icon when the bar narrows; the name
                stays on the button so the icon-only state is still announced. */}
            <Button data-size="sm" data-variant="primary" aria-label="新建项目">
              <Plus aria-hidden="true" />
              <span className="navbar-action-label">新建项目</span>
            </Button>
            <Menu>
              <MenuTrigger data-size="icon" data-variant="ghost" aria-label="林知的账户">
                <Avatar data-size="xs"><AvatarFallback>林</AvatarFallback></Avatar>
              </MenuTrigger>
              <MenuContent align="end">
                <MenuItem value="profile">个人资料</MenuItem>
                <MenuItem value="workspace">工作区设置</MenuItem>
                <MenuItem value="shortcuts">快捷键</MenuItem>
                <MenuSeparator />
                <MenuItem value="signout">退出登录</MenuItem>
              </MenuContent>
            </Menu>
          </>
        )}
      </div>
    </header>
  );
}
