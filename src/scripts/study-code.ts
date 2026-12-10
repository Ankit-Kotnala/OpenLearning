import { onPageLoad } from '../utils/page-lifecycle';
onPageLoad(signal => {
  document.querySelectorAll<HTMLButtonElement>('[data-study-copy]').forEach(button => {
    button.addEventListener('click', async () => {
      const root = button.closest<HTMLElement>('[data-study-code]');
      const source = root?.querySelector<HTMLElement>('[data-study-source]');
      const status = root?.querySelector<HTMLElement>('[data-study-copy-status]');
      if (!source || !status) return;
      try {
        await navigator.clipboard.writeText(source.textContent ?? '');
        status.textContent = 'Code copied.';
        button.textContent = 'Copied';
      } catch {
        status.textContent = 'Could not copy. Select the code and copy it manually.';
        button.textContent = 'Select code to copy';
      }
    }, { signal });
  });
});
