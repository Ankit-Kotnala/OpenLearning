import { onPageLoad } from '../utils/page-lifecycle';

onPageLoad(signal => {
  const shell = document.querySelector<HTMLElement>('.lesson-shell');
  const toggle = shell?.querySelector<HTMLButtonElement>('[data-lesson-nav-toggle]');
  if (!shell || !toggle) return;

  const preference = 'openlearning:lesson-navigation-collapsed';
  const setCollapsed = (collapsed: boolean) => {
    shell.classList.toggle('is-navigation-collapsed', collapsed);
    toggle.setAttribute('aria-expanded', String(!collapsed));
    const area = toggle.hasAttribute('data-topic-navigation') ? 'topic' : 'course';
    const label = collapsed ? `Expand ${area} navigation` : `Collapse ${area} navigation`;
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
  };

  let collapsed = false;
  try { collapsed = localStorage.getItem(preference) === 'true'; } catch { /* Storage is optional. */ }
  setCollapsed(collapsed);
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    collapsed = !collapsed;
    setCollapsed(collapsed);
    try { localStorage.setItem(preference, String(collapsed)); } catch { /* Storage is optional. */ }
  }, { signal });
});
