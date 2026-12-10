import { onPageLoad } from "../utils/page-lifecycle";

onPageLoad((signal) => {
  const menus = [...document.querySelectorAll<HTMLElement>("[data-nav-menu]")];
  if (!menus.length) return;

  const setOpen = (menu: HTMLElement, open: boolean) => {
    const trigger = menu.querySelector<HTMLButtonElement>("[data-nav-trigger]");
    const panel = menu.querySelector<HTMLElement>("[data-nav-panel]");
    if (!trigger || !panel) return;
    menu.classList.toggle("is-open", open);
    trigger.setAttribute("aria-expanded", String(open));
    panel.setAttribute("aria-hidden", String(!open));
  };

  const closeAll = () => menus.forEach((menu) => setOpen(menu, false));

  menus.forEach((menu) => {
    menu.querySelector<HTMLButtonElement>("[data-nav-trigger]")?.addEventListener("click", () => {
      delete menu.dataset.navDismissed;
      setOpen(menu, true);
    }, { signal });

    menu.addEventListener("pointerenter", (event) => {
      if ((event as PointerEvent).pointerType !== "touch") {
        delete menu.dataset.navDismissed;
        setOpen(menu, true);
      }
    }, { signal });

    menu.addEventListener("pointerleave", () => {
      if (!menu.contains(document.activeElement)) setOpen(menu, false);
    }, { signal });

    menu.addEventListener("focusin", () => {
      if (menu.dataset.navDismissed !== "true") setOpen(menu, true);
    }, { signal });
    menu.addEventListener("focusout", (event) => {
      const nextTarget = (event as FocusEvent).relatedTarget;
      if (nextTarget instanceof Node && menu.contains(nextTarget)) return;
      requestAnimationFrame(() => {
        if (!menu.matches(":hover") && !menu.contains(document.activeElement)) {
          delete menu.dataset.navDismissed;
          setOpen(menu, false);
        }
      });
    }, { signal });

    menu.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      menu.dataset.navDismissed = "true";
      setOpen(menu, false);
      menu.querySelector<HTMLButtonElement>("[data-nav-trigger]")?.focus();
    }, { signal });
  });

  document.addEventListener("pointerdown", (event) => {
    const target = event.target;
    if (target instanceof Element && target.closest("[data-nav-menu]")) return;
    menus.forEach((menu) => { menu.dataset.navDismissed = "true"; });
    closeAll();
  }, { signal });

  document.addEventListener("astro:before-swap", closeAll, { signal });
  window.addEventListener("resize", () => {
    if (window.matchMedia("(max-width: 760px)").matches) closeAll();
  }, { signal });
});
