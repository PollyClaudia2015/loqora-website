// Premium smooth-scroll utility with eased motion and sticky-navbar offset.
// Used by the global anchor delegator and any imperative callers.

const NAV_OFFSET = 24; // breathing room below the sticky navbar

// easeInOutQuart — gentle start, smooth glide, soft landing.
const easeInOutQuart = (t: number) =>
  t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;

let activeScroll: number | null = null;

function getStickyNavHeight(): number {
  const header = document.querySelector("header.fixed");
  if (!header) return 0;
  return (header as HTMLElement).getBoundingClientRect().height;
}

export function smoothScrollToId(id: string, offset: number = NAV_OFFSET) {
  const target = document.getElementById(id);
  if (!target) return false;
  const rect = target.getBoundingClientRect();
  const navHeight = getStickyNavHeight();
  const targetY = Math.max(0, window.scrollY + rect.top - navHeight - offset);
  smoothScrollToY(targetY);
  return true;
}

export function smoothScrollToY(targetY: number) {
  if (activeScroll !== null) cancelAnimationFrame(activeScroll);

  const startY = window.scrollY;
  const distance = targetY - startY;
  if (Math.abs(distance) < 2) {
    window.scrollTo(0, targetY);
    return;
  }

  // Adaptive duration: longer for bigger jumps, capped for snappiness.
  const duration = Math.min(
    1600,
    Math.max(750, Math.abs(distance) * 0.6),
  );
  const startTime = performance.now();

  const step = (now: number) => {
    const elapsed = now - startTime;
    const p = Math.min(1, elapsed / duration);
    window.scrollTo(0, startY + distance * easeInOutQuart(p));
    if (p < 1) {
      activeScroll = requestAnimationFrame(step);
    } else {
      activeScroll = null;
    }
  };
  activeScroll = requestAnimationFrame(step);
}

// Global delegator: intercept any in-page anchor click ("#id") and animate.
let installed = false;
export function installSmoothAnchorScroll() {
  if (installed || typeof window === "undefined") return;
  installed = true;

  document.addEventListener(
    "click",
    (e) => {
      if (e.defaultPrevented) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return;

      const path = e.composedPath() as Array<EventTarget>;
      const anchor = path.find(
        (el): el is HTMLAnchorElement =>
          el instanceof HTMLAnchorElement && !!el.getAttribute("href"),
      );
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      if (!href.startsWith("#") || href.length < 2) return;
      if (anchor.target && anchor.target !== "_self") return;

      const id = href.slice(1);
      const target = document.getElementById(id);
      if (!target) return;

      e.preventDefault();
      smoothScrollToId(id);
      history.replaceState(null, "", `#${id}`);
    },
    { capture: true },
  );
}
