import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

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

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      // Background animation
      scrollTl.fromTo(bg,
        { scale: 1.12, opacity: 0 },
        { scale: 1.00, opacity: 1, ease: 'none' },
        0
      );
      scrollTl.to(bg,
        { scale: 1.05, y: '-6vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Headline animation
      scrollTl.fromTo(headline,
        { y: '12vh', opacity: 0, rotateX: 18 },
        { y: 0, opacity: 1, rotateX: 0, ease: 'none' },
        0
      );
      scrollTl.to(headline,
        { y: '-10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Subheadline animation
      scrollTl.fromTo(subheadline,
        { y: '8vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.1
      );
      scrollTl.to(subheadline,
        { y: '-6vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      // CTA animation
      scrollTl.fromTo(cta,
        { y: '10vh', opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, ease: 'none' },
        0.14
      );
      scrollTl.to(cta,
        { y: '-6vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToTiers = () => {
    const tiersSection = document.getElementById('tiers');
    if (tiersSection) {
      tiersSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="arena-floor"
      className="relative w-screen h-screen overflow-hidden z-[12]"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: 'url(/arena_floor_wide.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          willChange: 'transform, opacity'
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-arena-navy/80 via-arena-navy/40 to-arena-navy/60" />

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
          onClick={scrollToTiers}
          className="mt-10 px-8 py-4 bg-arena-gold text-arena-navy font-display font-semibold text-sm tracking-widest uppercase rounded-lg hover:bg-arena-gold-light transition-all duration-300 hover:shadow-gold-glow"
        >
          Choose Your Path
        </button>
      </div>
    </section>
  );
}
