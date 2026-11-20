import 'design-system/styles.css';
import { mountTabs } from 'design-system/tabs';
import './page.css';

// Replace this array and the query function with your data source.
const documents = [
  { id: '01', title: '品牌插图使用指南', category: 'guide', date: '2026-11-20', summary: '插图的选用范围、尺寸和交付约定。', body: '优先选择与内容主题对应的插图。将源文件和导出资源放在同一个目录，方便维护。' },
  { id: '02', title: '十一月阅读报告', category: 'report', date: '2026-11-19', summary: '汇总本月资料阅读与下载数据。', body: '新成员最常查看入门说明和写作指南。下一步为这些页面增加直接入口。' },
  { id: '03', title: '发布前检查清单', category: 'guide', date: '2026-11-17', summary: '在文档对外发布前完成的检查。', body: '检查标题、链接、截图与替代文本。确认公开范围正确，再通知相关同事。' },
  { id: '04', title: '内容整理访谈纪要', category: 'report', date: '2026-11-15', summary: '整理编辑与审阅者在目前流程中遇到的问题。', body: '访谈结果表明，明确资料的审阅人和下一步动作比新增分类更有帮助。' },
  { id: '05', title: '新成员入门指南', category: 'guide', date: '2026-11-13', summary: '第一次使用资料库的步骤。', body: '从全部资料开始浏览，也可以按类型筛选。打开任意条目即可查看详细信息。' },
  { id: '06', title: '站内检索回访', category: 'report', date: '2026-11-10', summary: '检索体验的定性反馈。', body: '先检查搜索结果标题是否能回答用户的问题，再检查排序与搜索范围。' },
  { id: '07', title: '旧版资料命名规范', category: 'archive', date: '2026-10-21', summary: '已归档，仅供历史参考。', body: '当前项目应使用新命名规范；此文档用于理解旧资料名称。' },
  { id: '08', title: '十月阅读报告', category: 'report', date: '2026-10-20', summary: '十月资料库的阅读趋势。', body: '使用数据之前，请确认统计区间与资料范围。' },
] as const;
const categories = { all: '全部资料', guide: '指南', report: '报告', archive: '已归档' };
const pageSize = 5;
type Item = typeof documents[number];
type Category = keyof typeof categories;
let category: Category = 'all';
let order: 'title' | 'recent' = 'recent';
let page = 1;
let pages = 1;
let selected: Item | undefined;
let loading = false;

const get = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const query = get<HTMLInputElement>('query');
const nav = get('library-nav');
const navDrawer = get<HTMLDialogElement>('navigation-drawer');
const detailDrawer = get<HTMLDialogElement>('detail-drawer');
const detail = get('document-detail');
const rows = get('document-rows');
const previous = get<HTMLButtonElement>('previous-page');
const next = get<HTMLButtonElement>('next-page');
const options = get('view-options');
const narrowNav = window.matchMedia('(width <= 680px)');
const narrowDetail = window.matchMedia('(width <= 1000px)');

function move(node: HTMLElement, drawer: HTMLDialogElement, mobileSlot: string, desktopSlot: string, narrow: boolean) {
  if (drawer.open && !narrow) drawer.close();
  get(narrow ? mobileSlot : desktopSlot).append(node);
}
function placeNav() { move(nav, navDrawer, 'navigation-mobile-slot', 'navigation-slot', narrowNav.matches); }
function placeDetail() { move(detail, detailDrawer, 'detail-mobile-slot', 'detail-slot', narrowDetail.matches); }
narrowNav.addEventListener('change', placeNav);
narrowDetail.addEventListener('change', placeDetail);
placeNav();
placeDetail();
mountTabs(detail.querySelector<HTMLElement>('[role="tablist"]')!);

function showDetails(item: Item, openDrawer: boolean) {
  selected = item;
  for (const [id, value] of Object.entries({ 'document-title': item.title, 'document-summary': item.summary, 'document-body': item.body, 'document-category': categories[item.category], 'document-date': item.date })) get(id).textContent = value;
  get('detail-content').hidden = false;
  get('detail-empty').hidden = true;
  for (const row of rows.querySelectorAll('tr')) {
    const current = row.dataset.id === item.id;
    row.toggleAttribute('data-selected', current);
    const title = row.querySelector('button');
    if (current) title?.setAttribute('aria-current', 'true');
    else title?.removeAttribute('aria-current');
  }
  if (openDrawer && narrowDetail.matches && !detailDrawer.open) detailDrawer.showModal();
}
function clearDetails() {
  selected = undefined;
  get('detail-content').hidden = true;
  get('detail-empty').hidden = false;
}
function createRow(item: Item) {
  const row = document.createElement('tr');
  row.dataset.id = item.id;
  const title = document.createElement('button');
  title.type = 'button';
  title.className = 'button';
  title.dataset.variant = 'ghost';
  title.textContent = item.title;
  if (selected?.id === item.id) title.setAttribute('aria-current', 'true');
  title.addEventListener('click', () => showDetails(item, true));
  row.insertCell().append(title);
  const badge = document.createElement('span');
  badge.className = 'badge';
  if (item.category !== 'archive') badge.dataset.tone = item.category === 'guide' ? 'info' : 'success';
  badge.textContent = categories[item.category];
  row.insertCell().append(badge);
  const time = document.createElement('time');
  time.dateTime = time.textContent = item.date;
  const updated = row.insertCell();
  updated.dataset.align = 'end';
  updated.append(time);
  row.toggleAttribute('data-selected', selected?.id === item.id);
  return row;
}
function render() {
  const text = query.value.trim().toLocaleLowerCase();
  const matches = documents.filter((item) => (category === 'all' || item.category === category) && (item.title + item.summary).toLocaleLowerCase().includes(text));
  matches.sort((a, b) => order === 'title' ? a.title.localeCompare(b.title, 'zh-CN') : b.date.localeCompare(a.date));
  pages = Math.max(1, Math.ceil(matches.length / pageSize));
  page = Math.min(page, pages);
  const visible = matches.slice((page - 1) * pageSize, page * pageSize);
  if (selected && !visible.some((item) => item.id === selected?.id)) clearDetails();
  rows.replaceChildren(...visible.map(createRow));
  get('results-title').textContent = categories[category];
  get('result-status').textContent = loading ? '正在加载资料…' : '共 ' + matches.length + ' 条资料' + (pages > 1 ? '，第 ' + page + ' 页' : '');
  get('list-region').setAttribute('aria-busy', String(loading));
  get('list-loading').hidden = !loading;
  get('table-wrap').hidden = loading || !matches.length;
  get('list-empty').hidden = loading || !!matches.length;
  get('pagination').hidden = loading || !matches.length;
  get('page-number').textContent = '第 ' + page + ' / ' + pages + ' 页';
  previous.disabled = page === 1;
  next.disabled = page === pages;
  for (const button of nav.querySelectorAll<HTMLButtonElement>('[data-category]')) {
    if (button.dataset.category === category) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  }
}
function refresh(resetPage = true) { if (resetPage) page = 1; render(); }
query.addEventListener('input', () => refresh());
for (const button of nav.querySelectorAll<HTMLButtonElement>('[data-category]')) button.addEventListener('click', () => {
  category = button.dataset.category as Category;
  if (navDrawer.open) { navDrawer.close(); query.focus(); }
  refresh();
});
for (const button of options.querySelectorAll<HTMLButtonElement>('[data-sort]')) button.addEventListener('click', () => {
  order = button.dataset.sort === 'title' ? 'title' : 'recent';
  options.querySelectorAll<HTMLButtonElement>('[data-sort]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
  options.hidePopover();
  refresh();
});
get('reload-list').addEventListener('click', () => {
  if (loading) return;
  options.hidePopover();
  loading = true;
  render();
  window.setTimeout(() => { loading = false; render(); }, 650);
});
get('clear-filters').addEventListener('click', () => { category = 'all'; query.value = ''; refresh(); query.focus(); });
previous.addEventListener('click', () => { if (page > 1) page--; refresh(false); if (previous.disabled) next.focus(); });
next.addEventListener('click', () => { if (page < pages) page++; refresh(false); if (next.disabled) previous.focus(); });
if (!narrowDetail.matches) selected = documents[0];
render();
if (selected) showDetails(selected, false);
