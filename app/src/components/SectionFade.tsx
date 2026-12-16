import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = [
  'hero',
  'creed',
  'arena-floor',
  'tiers',
  'training',
  'contender',
  'challenger',
  'champion',
  'contact',
];

type FadeWindow = { start: number; mid: number; end: number };

/**
 * Each handoff is a short V of opacity: up to black, then back down.
 * The window ends once the incoming section is readable, so a resting
 * scroll position is never left under the black.
 */
function sectionFadeWindows(): FadeWindow[] {
  const vh = window.innerHeight || 1;
  const mobile = window.matchMedia('(max-width: 767px)').matches;
  // 50% of the viewport on desktop, 42% on a phone. One flick, not a long pin.
  const total = vh * (mobile ? 0.42 : 0.5);
  const windows: FadeWindow[] = [];

  for (let i = 1; i < SECTION_IDS.length; i++) {
    const el = document.getElementById(SECTION_IDS[i]);
    if (!el) continue;
    const pin = ScrollTrigger.getAll().find((st) => st.trigger === el && st.vars.pin);
    let readable: number;
    if (pin && pin.end > pin.start) {
      // Entrance tweens finish before ~70% of the short pin.
      readable = pin.start + (pin.end - pin.start) * 0.72;
    } else {
      readable = el.getBoundingClientRect().top + window.scrollY - 72;
    }
    const start = readable - total;
    const end = readable;
    if (!(end > start)) continue;
    windows.push({ start, mid: start + total / 2, end });
  }
  return windows;
}

function sectionFadeOpacity(scrollY: number, windows: FadeWindow[]): number {
  let opacity = 0;
  for (const w of windows) {
    if (scrollY <= w.start || scrollY >= w.end) continue;
    const value = scrollY < w.mid
      ? (scrollY - w.start) / (w.mid - w.start)
      : (w.end - scrollY) / (w.end - w.mid);
    if (value > opacity) opacity = value;
  }
  return opacity > 1 ? 1 : opacity < 0 ? 0 : opacity;
}

export default function SectionFade() {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    if (prefersReducedMotion()) {
      gsap.set(overlay, { opacity: 0 });
      return;
    }

    let windows = sectionFadeWindows();
    // scrub: true — opacity matches scroll exactly, so stopping on a section
    // never leaves black sitting on the words.
    const apply = (value: number) => gsap.set(overlay, { opacity: value });

    const update = () => apply(sectionFadeOpacity(window.scrollY, windows));

    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onRefresh: () => {
        windows = sectionFadeWindows();
        update();
      },
      onUpdate: update,
    });

    update();

    return () => {
      trigger.kill();
      gsap.set(overlay, { opacity: 0 });
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      data-section-fade=""
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        background: '#000',
        opacity: 0,
        pointerEvents: 'none',
        zIndex: 40,
        willChange: 'opacity',
      }}
    />
  );
}
