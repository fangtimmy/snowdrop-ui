import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTitle } from '@ui-sdk/react/dialog';
import { useState, type ReactNode } from 'react';
import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar';
import { Button } from '@ui-sdk/react/button';
import { Input } from '@ui-sdk/react/input';
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu';
import { ChevronRight, Layers, Plus, Search } from 'kubai-icons-react/line';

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
  const [modal, show] = useState('');
  const [title, select] = useState(page);
  const [projects, update] = useState([page, '设计系统', '计费后台', '移动端工作台']);
  const [query, searchFor] = useState('');
  const matches = [...new Set(projects)].filter(name => name.includes(query.trim()));
  function create(name: string) { update([...projects, name]); select(name); searchFor(''); }
  const searchEntry = center ?? (search ? (
    <form className="navbar-search input-group" onSubmit={event => {
      event.preventDefault();
      if (matches[0]) { select(matches[0]); searchFor(''); }
    }}>
      <Search trigger="auto" />
      <Input aria-label="搜索项目" placeholder="搜索项目，回车切换" value={query} onValueChange={searchFor} />
    </form>
  ) : null);

  return (
    <header className="navbar" data-sticky={sticky || undefined} data-bordered={bordered || undefined}>
      <div className="navbar-brand">
        {brand ?? (
          <>
            <span className="navbar-brand-mark"><Layers trigger="auto" /></span>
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
                <ChevronRight trigger="auto" />
              </>
            )}
            <span className="navbar-page" aria-current="page" aria-live="polite">{query ? matches[0] || '未找到项目' : title}</span>
          </nav>
        )}
      </div>

      {searchEntry && <div className="navbar-center">{searchEntry}</div>}

      <div className="navbar-end">
        {end ?? (
          <>
            {/* The label folds into the icon when the bar narrows; the name
                stays on the button so the icon-only state is still announced. */}
            <Button data-size="sm" data-variant="primary" aria-label="新建项目" onClick={() => show('新建项目')}>
              <Plus trigger="auto" />
              <span className="navbar-action-label">新建项目</span>
            </Button>
            <Menu>
              <MenuTrigger data-size="icon" data-variant="ghost" aria-label="林知的账户">
                <Avatar data-size="xs"><AvatarFallback>林</AvatarFallback></Avatar>
              </MenuTrigger>
              <MenuContent align="end">
                <MenuItem value="profile" onSelect={() => show('个人资料')}>个人资料</MenuItem>
                <MenuItem value="workspace" onSelect={() => show('工作区设置')}>工作区设置</MenuItem>
                <MenuItem value="shortcuts" onSelect={() => show('快捷键')}>快捷键</MenuItem>
                <MenuSeparator />
                <MenuItem value="signout" onSelect={() => show('退出登录')}>退出登录</MenuItem>
              </MenuContent>
            </Menu>
          </>
        )}
      </div>
      {modal && <Dialog open onOpenChange={open => { if (!open) show(''); }}>
        <DialogBackdrop />
        <DialogContent>
          <DialogTitle>{modal}</DialogTitle>
          <div className="dialog-body stack">
            {modal === '新建项目' ? <form className="stack" onSubmit={event => {
              event.preventDefault();
              const name = String(new FormData(event.currentTarget).get('project')).trim();
              if (!name) return;
              create(name); show('');
            }}>
              <label className="field">项目名称<input className="input" required name="project" /></label>
              <Button type="submit" data-variant="primary">创建</Button>
            </form> : <p>{modal === '个人资料' ? '林知 · 管理员' : modal === '工作区设置' ? '设计系统 · 团队空间 · 25 席' : modal === '快捷键' ? '在搜索框输入关键词，按回车查看匹配的项目。' : '当前为本地预览，没有已登录的账号。'}</p>}
            <DialogClose>关闭</DialogClose>
          </div>
        </DialogContent>
      </Dialog>}
    </header>
  );
}
