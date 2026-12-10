import { onPageLoad } from '../utils/page-lifecycle';

onPageLoad(signal => {
  let active: HTMLElement | null = null;
  let pinned = false;
  const close = () => {
    if (!active) return;
    const trigger = active.querySelector<HTMLButtonElement>('[data-glossary-trigger]');
    const definition = active.querySelector<HTMLElement>('.glossary-definition');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
    if (definition) definition.hidden = true;
    active = null;
    pinned = false;
  };
  const open = (term: HTMLElement, pin = false) => {
    if (active !== term) close();
    active = term;
    pinned = pin || pinned;
    const trigger = term.querySelector<HTMLButtonElement>('[data-glossary-trigger]');
    const definition = term.querySelector<HTMLElement>('.glossary-definition');
    if (!trigger || !definition) return;
    definition.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    const rect = trigger.getBoundingClientRect();
    const box = definition.getBoundingClientRect();
    const left = Math.max(8, Math.min(rect.left, window.innerWidth - box.width - 8));
    const top = rect.bottom + box.height <= window.innerHeight ? rect.bottom : Math.max(8, rect.top - box.height);
    definition.style.left = `${left}px`;
    definition.style.top = `${top}px`;
  };
  document.addEventListener('pointerover', event => {
    if (event.pointerType !== 'mouse' || pinned || !(event.target instanceof Element)) return;
    const term = event.target.closest<HTMLElement>('[data-glossary-term]');
    if (term && term !== active) open(term);
  }, { signal });
  document.addEventListener('pointerout', event => {
    if (pinned || !active || event.pointerType !== 'mouse' || !(event.target instanceof Node) || !active.contains(event.target)) return;
    if (event.relatedTarget instanceof Node && active.contains(event.relatedTarget)) return;
    if (!active.contains(document.activeElement)) close();
  }, { signal });
  document.addEventListener('focusin', event => {
    if (!(event.target instanceof Element)) return;
    const term = event.target.closest<HTMLElement>('[data-glossary-term]');
    if (term) open(term);
    else close();
  }, { signal });
  document.addEventListener('focusout', event => {
    if (!active || pinned || !(event.target instanceof Node) || !active.contains(event.target)) return;
    if (!(event.relatedTarget instanceof Node) || !active.contains(event.relatedTarget)) close();
  }, { signal });
  document.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    const trigger = event.target.closest<HTMLButtonElement>('[data-glossary-trigger]');
    if (!trigger) { if (!active?.contains(event.target)) close(); return; }
    const term = trigger.closest<HTMLElement>('[data-glossary-term]');
    if (!term) return;
    if (active === term && pinned) close(); else open(term, true);
  }, { signal });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && active) { event.preventDefault(); event.stopImmediatePropagation(); close(); }
  }, { capture: true, signal });
  window.addEventListener('resize', close, { signal });
  document.addEventListener('scroll', close, { capture: true, signal });
  signal.addEventListener('abort', close, { once: true });
});
