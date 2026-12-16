import AppShell from '../../../templates/blocks/app-shell';

export const meta = {
  order: 2,
  label: '浮起侧栏',
  note: '侧栏缩进成一圈浮起的卡片，右侧多一条动态栏；宽度不够时动态先收起。',
};

export default function AppShellFloating() {
  return (
    <AppShell
      sidebarVariant="floating"
      aside={
        <section className="panel">
          <header className="panel-head">
            <h3 className="panel-title">动态</h3>
          </header>
          <div className="panel-body">
            <p className="panel-description">陈默 把「发布面板」移入评审</p>
            <p className="panel-description">吴桐 邀请了 2 位成员加入计费后台</p>
            <p className="panel-description">周野 提交了 2026-11-12 的发票</p>
          </div>
        </section>
      }
    />
  );
}
