import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const NAV_OFFSET = 80;

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * A short pin. The reveal plays across less than half a viewport, then the
 * section releases. Long pins plus a page-wide snap were what made scrolling
 * feel like it was fighting the wheel.
 */
export function pinVars(trigger: Element): ScrollTrigger.Vars {
  return {
    trigger,
    start: 'top top',
    end: '+=46%',
    pin: true,
    scrub: 0.2,
    anticipatePin: 1,
    fastScrollEnd: true,
    invalidateOnRefresh: true,
  };
}

export function scrollToId(id: string) {
  const reduced = prefersReducedMotion();

  if (id === 'hero') {
    gsap.killTweensOf(window);
    gsap.to(window, {
      duration: reduced ? 0 : 0.65,
      scrollTo: { y: 0, autoKill: true },
      ease: 'power2.out',
      overwrite: 'auto',
    });
    return;
  }

  const el = document.getElementById(id);
  if (!el) return;

  ScrollTrigger.refresh();

  const pin = ScrollTrigger.getAll().find((st) => st.trigger === el && st.vars.pin);
  let y: number;
  if (pin && pin.end > pin.start) {
    // Land once the reveal has finished, before the pin lets go.
    y = pin.start + (pin.end - pin.start) * 0.9;
  } else {
    y = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
  }

  gsap.killTweensOf(window);
  gsap.to(window, {
    duration: reduced ? 0 : 0.75,
    scrollTo: { y: Math.max(0, y), autoKill: true },
    ease: 'power2.inOut',
    overwrite: 'auto',
  });
}
