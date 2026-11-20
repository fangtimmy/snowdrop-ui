import 'design-system/styles.css';
import './page.css';

// Replace local storage with your project's read, save and reset functions.
const storageKey = 'design-system:template-settings';
const defaults = { displayName: '林清', language: 'zh-CN', theme: 'system', digest: true };
const get = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const form = get<HTMLFormElement>('settings-form');
const name = get<HTMLInputElement>('display-name');
const language = get<HTMLSelectElement>('language');
const theme = get<HTMLSelectElement>('theme');
const digest = get<HTMLInputElement>('digest');
const dialog = get<HTMLDialogElement>('reset-dialog');
const feedback = get('settings-feedback');

function apply(values: typeof defaults) {
  name.value = typeof values.displayName === 'string' ? values.displayName : defaults.displayName;
  language.value = values.language === 'en' ? 'en' : defaults.language;
  theme.value = values.theme === 'light' || values.theme === 'dark' ? values.theme : 'system';
  digest.checked = typeof values.digest === 'boolean' ? values.digest : defaults.digest;
  document.documentElement.dataset.theme = theme.value;
}
try { apply({ ...defaults, ...JSON.parse(localStorage.getItem(storageKey) ?? '{}') }); }
catch { apply(defaults); }

function showFeedback(message: string, tone: 'success' | 'warning') {
  const notice = document.createElement('div');
  notice.className = 'notice';
  notice.dataset.tone = tone;
  notice.textContent = message;
  feedback.replaceChildren(notice);
}
function markName(invalid: boolean) {
  get('name-error').hidden = !invalid;
  if (invalid) name.setAttribute('aria-invalid', 'true');
  else name.removeAttribute('aria-invalid');
  name.setAttribute('aria-describedby', invalid ? 'name-help name-error' : 'name-help');
}
form.noValidate = true;
form.addEventListener('input', () => { feedback.replaceChildren(); if (name.value.trim()) markName(false); });
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const displayName = name.value.trim();
  markName(!displayName);
  if (!displayName) { name.focus(); return; }
  const values = { displayName, language: language.value, theme: theme.value, digest: digest.checked };
  try {
    localStorage.setItem(storageKey, JSON.stringify(values));
    apply(values);
    showFeedback('设置已保存到此浏览器。', 'success');
  } catch { showFeedback('浏览器没有保存设置，请检查存储权限。', 'warning'); }
});
dialog.addEventListener('close', () => {
  const shouldReset = dialog.returnValue === 'reset';
  dialog.returnValue = '';
  if (!shouldReset) return;
  try {
    localStorage.removeItem(storageKey);
    apply(defaults);
    markName(false);
    showFeedback('已恢复默认设置。', 'success');
  } catch { showFeedback('无法清除本机设置，请检查存储权限。', 'warning'); }
});
const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.settings-index a'));
function updateIndex() {
  for (const link of links) {
    if (link.hash === (location.hash || '#profile')) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('hashchange', updateIndex);
updateIndex();
