import '../styles/index.css';
import { mountTabs } from 'design-system/tabs';
import './patterns.css';
import './handbook.css';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';

function byId<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error('Missing handbook element: ' + id);
  return element as T;
}

// Only the handbook owns preferences; the library reads HTML attributes.
const root = document.documentElement;
function setPreference(key: string, value: string) {
  root.dataset[key] = value;
  try { localStorage.setItem('design-system:' + key, value); } catch { /* Storage is optional. */ }
}
const themeChoices = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-theme-choice]'));
function selectTheme(theme: string) {
  for (const button of themeChoices) button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme));
}
selectTheme(root.dataset.theme === 'light' || root.dataset.theme === 'dark' ? root.dataset.theme : 'system');
for (const button of themeChoices) button.addEventListener('click', () => {
  const value = button.dataset.themeChoice ?? 'system';
  setPreference('theme', value);
  selectTheme(value);
});
for (const [key, id] of [['density', 'density'], ['sidebar', 'sidebar-density'], ['contrast', 'contrast']] as const) {
  const select = byId<HTMLSelectElement>(id);
  const value = root.dataset[key];
  if (value && Array.from(select.options).some((option) => option.value === value)) select.value = value;
  select.addEventListener('change', () => setPreference(key, select.value));
}

const mobileButton = document.querySelector<HTMLButtonElement>('.mobile-nav-button')!;
const sidebar = byId('handbook-sidebar');
const scrim = document.querySelector<HTMLButtonElement>('.sidebar-scrim')!;
const topbar = document.querySelector<HTMLElement>('.topbar')!;
const main = byId('main');
const indexLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.index-link'));
function updateIndex() {
  const current = location.hash || '#overview';
  for (const link of indexLinks) {
    if (link.hash === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('hashchange', updateIndex);
updateIndex();
function openMobileNav(open: boolean, restoreFocus = false) {
  root.toggleAttribute('data-mobile-nav', open);
  mobileButton.setAttribute('aria-expanded', String(open));
  scrim.hidden = !open;
  topbar.inert = main.inert = open;
  if (open) sidebar.querySelector<HTMLElement>('.brand')?.focus();
  if (!open && restoreFocus) mobileButton.focus();
}
mobileButton.addEventListener('click', () => openMobileNav(true));
scrim.addEventListener('click', () => openMobileNav(false, true));
window.matchMedia('(max-width: 900px)').addEventListener('change', (event) => {
  if (!event.matches && root.hasAttribute('data-mobile-nav')) openMobileNav(false);
});
const collapse = document.querySelector<HTMLButtonElement>('.collapse-sidebar')!;
collapse.addEventListener('click', () => {
  const collapsed = root.toggleAttribute('data-collapsed');
  collapse.setAttribute('aria-expanded', String(!collapsed));
  collapse.setAttribute('aria-label', collapsed ? '展开侧栏' : '折叠侧栏');
});
for (const link of sidebar.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) link.addEventListener('click', () => {
  if (!root.hasAttribute('data-mobile-nav')) return;
  openMobileNav(false);
  const target = document.getElementById(link.hash.slice(1));
  if (target) { target.tabIndex = -1; target.focus({ preventScroll: true }); }
});

const searchDialog = byId<HTMLDialogElement>('search-dialog');
const search = byId<HTMLInputElement>('section-search');
const results = byId('search-results');
const searchEmpty = byId('search-empty');
let searchOrigin: HTMLElement | null = null;
let followingSearchLink = false;
const pages = indexLinks.map((link) => ({ href: link.hash, label: link.textContent?.trim() ?? '' }));
function filterSections() {
  const query = search.value.trim().toLowerCase();
  const matches = pages.filter(({ href, label }) => (label + ' ' + href).toLowerCase().includes(query));
  const links = matches.map(({ href, label }) => {
    const link = document.createElement('a');
    link.className = 'navigation-item';
    link.href = href;
    link.textContent = label;
    link.addEventListener('click', () => {
      followingSearchLink = true;
      searchDialog.close();
      const target = document.getElementById(href.slice(1));
      if (target) { target.tabIndex = -1; target.focus({ preventScroll: true }); }
    });
    return link;
  });
  results.replaceChildren(...links);
  searchEmpty.hidden = matches.length > 0;
}
function openSearch() {
  if (document.querySelector('dialog[open]')) return;
  searchOrigin = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  if (root.hasAttribute('data-mobile-nav')) {
    openMobileNav(false);
    searchOrigin = mobileButton;
  }
  followingSearchLink = false;
  search.value = '';
  filterSections();
  searchDialog.showModal();
}
search.addEventListener('input', filterSections);
for (const button of document.querySelectorAll<HTMLButtonElement>('[data-search-open]')) button.addEventListener('click', openSearch);
searchDialog.addEventListener('close', () => {
  if (!followingSearchLink && searchOrigin?.isConnected) searchOrigin.focus();
});
searchDialog.addEventListener('keydown', (event) => {
  const links = Array.from(results.querySelectorAll<HTMLAnchorElement>('a'));
  if (!links.length) return;
  const index = links.findIndex((link) => link === document.activeElement);
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    const next = index < 0 && event.key === 'ArrowUp' ? links.length - 1 : index + (event.key === 'ArrowDown' ? 1 : -1);
    (links[next] ?? search).focus();
  } else if (event.key === 'Enter' && document.activeElement === search) {
    event.preventDefault();
    links[0]?.click();
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && root.hasAttribute('data-mobile-nav')) openMobileNav(false, true);
  const editing = event.target instanceof HTMLElement && !!event.target.closest('input, textarea, select, [contenteditable]');
  if ((event.key.toLowerCase() === 'k' && (event.ctrlKey || event.metaKey)) || (event.key === '/' && !editing && !event.altKey && !event.ctrlKey && !event.metaKey)) {
    if (document.querySelector('dialog[open]')) return;
    event.preventDefault();
    openSearch();
  }
});

for (const tablist of document.querySelectorAll<HTMLElement>('[role="tablist"]')) mountTabs(tablist);

const libraryTable = byId<HTMLTableElement>('library-table');
const libraryOptions = byId('library-options');
const librarySearch = byId<HTMLInputElement>('library-search');
const libraryRows = [...libraryTable.tBodies[0]!.rows];
const libraryPrevious = byId<HTMLButtonElement>('library-previous');
const libraryNext = byId<HTMLButtonElement>('library-next');
let libraryPage = 1;
function renderLibrary() {
  const query = librarySearch.value.trim().toLocaleLowerCase();
  const matches = libraryRows.filter((row) => (row.textContent ?? '').toLocaleLowerCase().includes(query));
  const pages = Math.max(1, Math.ceil(matches.length / 2));
  libraryPage = Math.min(pages, libraryPage);
  const visible = matches.slice((libraryPage - 1) * 2, libraryPage * 2);
  for (const row of libraryRows) row.hidden = !visible.includes(row);
  byId('library-table-wrap').hidden = byId('library-pages').hidden = !matches.length;
  byId('library-empty').hidden = !!matches.length;
  byId('library-results').textContent = matches.length ? '找到 ' + matches.length + ' 条资料' : '没有找到资料';
  byId('library-page-status').textContent = '第 ' + libraryPage + ' / ' + pages + ' 页';
  libraryPrevious.disabled = libraryPage === 1;
  libraryNext.disabled = libraryPage === pages;
}
librarySearch.addEventListener('input', () => { libraryPage = 1; renderLibrary(); });
libraryPrevious.addEventListener('click', () => { libraryPage--; renderLibrary(); if (libraryPrevious.disabled) libraryNext.focus(); });
libraryNext.addEventListener('click', () => { libraryPage++; renderLibrary(); if (libraryNext.disabled) libraryPrevious.focus(); });
byId('library-clear').addEventListener('click', () => { librarySearch.value = ''; libraryPage = 1; renderLibrary(); librarySearch.focus(); });
for (const button of libraryOptions.querySelectorAll<HTMLButtonElement>('[data-table-variant]')) button.addEventListener('click', () => {
  libraryTable.dataset.variant = button.dataset.tableVariant;
  libraryOptions.hidePopover();
});
renderLibrary();

const toast = byId('feedback-toast');
const toastButton = byId<HTMLButtonElement>('toast-button');
toastButton.addEventListener('click', () => { toast.hidden = false; });
toast.querySelector('button')?.addEventListener('click', () => { toast.hidden = true; toastButton.focus(); });

const buttonStatus = byId('button-status');
for (const button of document.querySelectorAll<HTMLButtonElement>('[data-button-message]')) {
  button.addEventListener('click', () => { buttonStatus.textContent = button.dataset.buttonMessage ?? ''; });
}
const busyButton = byId<HTMLButtonElement>('busy-button');
busyButton.addEventListener('click', () => {
  if (busyButton.getAttribute('aria-disabled') === 'true') return;
  busyButton.setAttribute('aria-busy', 'true');
  busyButton.setAttribute('aria-disabled', 'true');
  buttonStatus.textContent = '模拟保存中…';
  window.setTimeout(() => {
    busyButton.removeAttribute('aria-busy');
    busyButton.removeAttribute('aria-disabled');
    buttonStatus.textContent = '模拟保存完成。';
  }, 900);
});

const slug = byId<HTMLInputElement>('sample-slug');
const slugError = byId('slug-error');
slug.addEventListener('input', () => {
  const valid = /^[a-z0-9-]+$/.test(slug.value);
  slugError.hidden = valid;
  if (valid) {
    slug.removeAttribute('aria-invalid');
    slug.removeAttribute('aria-describedby');
  } else {
    slug.setAttribute('aria-invalid', 'true');
    slug.setAttribute('aria-describedby', slugError.id);
  }
});

const dialog = byId<HTMLDialogElement>('delete-dialog');
const dialogStatus = byId('dialog-status');
let dialogTrigger: HTMLButtonElement | null = null;
for (const trigger of document.querySelectorAll<HTMLButtonElement>('[data-dialog-open]')) {
  trigger.addEventListener('click', () => {
    dialogTrigger = trigger;
    dialogStatus.textContent = '';
    dialog.returnValue = '';
    dialog.showModal();
  });
}
dialog.addEventListener('close', () => {
  const feedback = dialog.returnValue === 'confirm' ? '已确认：没有实际删除数据。' : '已取消。';
  (dialogTrigger?.closest('#buttons') ? buttonStatus : dialogStatus).textContent = feedback;
  if (dialogTrigger?.isConnected && document.activeElement !== dialogTrigger) dialogTrigger.focus();
});

const previewLinks = document.querySelectorAll<HTMLAnchorElement>('[data-preview-nav]');
for (const link of previewLinks) {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    for (const other of previewLinks) other.removeAttribute('aria-current');
    link.setAttribute('aria-current', 'page');
    byId('nav-status').textContent = '当前页面：' + link.textContent?.trim();
  });
}

const settings = byId<HTMLFormElement>('settings-form');
const workspaceName = byId<HTMLInputElement>('workspace-name');
const workspaceError = byId('workspace-error');
const settingsStatus = byId('settings-status');
function updateWorkspaceError(show: boolean) {
  workspaceError.hidden = !show;
  if (show) workspaceName.setAttribute('aria-invalid', 'true');
  else workspaceName.removeAttribute('aria-invalid');
  workspaceName.setAttribute('aria-describedby', show ? 'workspace-help workspace-error' : 'workspace-help');
}
settings.addEventListener('input', () => {
  settingsStatus.textContent = '';
  if (workspaceName.value.trim()) updateWorkspaceError(false);
});
settings.addEventListener('submit', (event) => {
  event.preventDefault();
  const invalid = !workspaceName.value.trim();
  updateWorkspaceError(invalid);
  if (invalid) { workspaceName.focus(); return; }
  settingsStatus.textContent = '已模拟保存设置。';
});

const composer = byId<HTMLFormElement>('composer-form');
const textarea = byId<HTMLTextAreaElement>('composer-text');
const feedback = byId('composer-feedback');
const noticeTitle = byId('composer-notice-title');
const noticeText = byId('composer-notice-text');
const attachment = byId('attachment');
const send = byId<HTMLButtonElement>('send-button');
const scenarios = document.querySelectorAll<HTMLInputElement>('input[name="scenario"]');
const composerStatus = byId('composer-status');
function showScenario(scenario: string) {
  const blocked = scenario === 'blocked';
  const pending = scenario === 'pending';
  attachment.hidden = scenario !== 'attachment';
  feedback.hidden = !blocked && !pending;
  feedback.dataset.tone = blocked ? 'danger' : 'warning';
  noticeTitle.textContent = blocked ? '目标不可用' : pending ? '结果待确认' : '';
  noticeText.textContent = blocked ? '当前目标没有写入权限。草稿会保留，请切换到可写的目标。' : pending ? '请求已发出。先检查会话中的结果，再决定是否重试。' : '';
  send.disabled = blocked || pending;
  if (send.disabled) textarea.setAttribute('aria-describedby', 'composer-feedback');
  else textarea.removeAttribute('aria-describedby');
}
for (const scenario of scenarios) {
  scenario.addEventListener('change', () => {
    showScenario(scenario.value);
    composerStatus.textContent = scenario.closest('label')?.textContent?.trim() ?? '';
  });
}
const selectedScenario = document.querySelector<HTMLInputElement>('input[name="scenario"]:checked');
showScenario(selectedScenario?.value ?? 'draft');
byId('remove-attachment').addEventListener('click', () => {
  byId<HTMLInputElement>('scenario-draft').checked = true;
  showScenario('draft');
  textarea.focus();
  composerStatus.textContent = '已移除演示附件。';
});
textarea.addEventListener('input', () => { if (!send.disabled) composerStatus.textContent = ''; });
composer.addEventListener('submit', (event) => {
  event.preventDefault();
  if (send.disabled) return;
  if (!textarea.value.trim()) {
    composerStatus.textContent = '请输入消息内容。';
    textarea.focus();
    return;
  }
  composerStatus.textContent = '已模拟发送，本例不会上传任何内容。';
});
