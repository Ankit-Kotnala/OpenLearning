let header: HTMLElement | null = null;
let scrollContainer: HTMLElement | null = null;
let scrollTarget: Window | HTMLElement = window;
let previousY = 0;
let direction = 0;
let distance = 0;
let frame = 0;
let resizeObserver: ResizeObserver | null = null;

const readScrollPosition = () => scrollContainer?.scrollTop ?? window.scrollY;

const syncHeaderHeight = () => {
  if (!header) return;
  header.style.setProperty("--scroll-header-height", `${Math.ceil(header.getBoundingClientRect().height)}px`);
};

const handleScroll = () => {
  if (!header || frame) return;

  frame = window.requestAnimationFrame(() => {
    frame = 0;
    if (!header) return;

    const currentY = readScrollPosition();
    const delta = currentY - previousY;
    previousY = currentY;

    if (currentY <= 72) {
      direction = 0;
      distance = 0;
      header.classList.remove("is-scroll-hidden");
      return;
    }

    const nextDirection = Math.sign(delta);
    if (!nextDirection) return;
    if (nextDirection !== direction) {
      direction = nextDirection;
      distance = 0;
    }
    distance += Math.abs(delta);

    // Ignore small trackpad/touch movement so the header does not flicker.
    if (distance < 12) return;
    header.classList.toggle("is-scroll-hidden", direction > 0);
  });
};

const cleanup = () => {
  scrollTarget.removeEventListener("scroll", handleScroll);
  window.removeEventListener("resize", syncHeaderHeight);
  resizeObserver?.disconnect();
  resizeObserver = null;

  if (frame) window.cancelAnimationFrame(frame);
  frame = 0;
};

const bind = () => {
  cleanup();
  header = document.querySelector<HTMLElement>(".site-header");
  scrollContainer = document.querySelector<HTMLElement>(".workspace-surface");
  scrollTarget = scrollContainer ?? window;

  if (!header) return;

  previousY = readScrollPosition();
  direction = 0;
  distance = 0;
  header.classList.remove("is-scroll-hidden");
  syncHeaderHeight();
  scrollTarget.addEventListener("scroll", handleScroll, { passive: true });
  window.addEventListener("resize", syncHeaderHeight, { passive: true });

  if (typeof ResizeObserver !== "undefined") {
    resizeObserver = new ResizeObserver(syncHeaderHeight);
    resizeObserver.observe(header);
  }
};

document.addEventListener("astro:before-swap", cleanup);
document.addEventListener("astro:page-load", bind);
bind();
