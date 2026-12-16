import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { pinVars, prefersReducedMotion, scrollToId } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

export default function ArenaFloorSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const headline = headlineRef.current;
    const subheadline = subheadlineRef.current;
    const cta = ctaRef.current;

    if (!section || !bg || !headline || !subheadline || !cta) return;

    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: pinVars(section),
      });

      scrollTl.fromTo(bg,
        { scale: 1.06 },
        { scale: 1, ease: 'none', duration: 1 },
        0
      );

      scrollTl.fromTo(headline,
        { y: '8vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power1.out', duration: 0.55 },
        0
      );

      scrollTl.fromTo(subheadline,
        { y: '5vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power1.out', duration: 0.55 },
        0.08
      );

      scrollTl.fromTo(cta,
        { y: '4vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power1.out', duration: 0.5 },
        0.14
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToTiers = () => scrollToId('tiers');

  return (
    <section
      ref={sectionRef}
      id="arena-floor"
      className="relative w-full h-dvh overflow-hidden"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        role="img"
        aria-label="The arena floor at dusk"
        style={{
          backgroundImage: 'url(/arena_floor_wide.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-arena-navy/80 via-arena-navy/40 to-arena-navy/60" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6">
        {/* Headline */}
        <h2
          ref={headlineRef}
          className="font-display text-arena-cream font-bold text-center text-shadow-hero"
          style={{
            fontSize: 'clamp(34px, 4.5vw, 68px)',
            lineHeight: 1.0,
            letterSpacing: '0.1em',
            perspective: '1000px'
          }}
        >
          WELCOME TO THE ARENA
        </h2>

        {/* Subheadline */}
        <p
          ref={subheadlineRef}
          className="mt-6 text-arena-cream/90 text-center max-w-2xl"
          style={{ fontSize: 'clamp(16px, 1.4vw, 22px)' }}
        >
          Three paths. One destination. Choose the rank that matches your fight.
        </p>

        {/* CTA Button */}
        <button
          ref={ctaRef}
          type="button"
          onClick={scrollToTiers}
          className="mt-10 px-8 py-4 bg-arena-gold text-arena-navy font-display font-semibold text-sm tracking-widest uppercase rounded-lg hover:bg-arena-gold-light transition-all duration-300 hover:shadow-gold-glow"
        >
          Choose Your Path
        </button>
      </div>
    </section>
  );
}
