import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const headline = headlineRef.current;
    const subheadline = subheadlineRef.current;
    const cta = ctaRef.current;
    const scrollHint = scrollHintRef.current;

    if (!section || !bg || !headline || !subheadline || !cta || !scrollHint) return;

    const ctx = gsap.context(() => {
      // Auto-play entrance animation on load
      const loadTl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // Background entrance
      loadTl.fromTo(bg,
        { opacity: 0, scale: 1.08 },
        { opacity: 1, scale: 1, duration: 1.2 }
      );

      // Headline words entrance
      const words = headline.querySelectorAll('.word');
      loadTl.fromTo(words,
        { opacity: 0, y: 24, rotateX: 18 },
        { opacity: 1, y: 0, rotateX: 0, duration: 0.8, stagger: 0.06 },
        '-=0.8'
      );

      // Subheadline entrance
      loadTl.fromTo(subheadline,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6 },
        '-=0.4'
      );

      // CTA buttons entrance
      loadTl.fromTo(cta.children,
        { opacity: 0, y: 18, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.12 },
        '-=0.3'
      );

      // Scroll hint entrance
      loadTl.fromTo(scrollHint,
        { opacity: 0 },
        { opacity: 1, duration: 0.5 },
        '-=0.2'
      );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset to visible when scrolling back to top
            gsap.set([headline, subheadline, cta, scrollHint], { opacity: 1, y: 0 });
            gsap.set(bg, { scale: 1, y: 0 });
          }
        }
      });

      // EXIT phase (70% - 100%)
      scrollTl.fromTo(headline,
        { y: 0, opacity: 1 },
        { y: '-18vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(subheadline,
        { y: 0, opacity: 1 },
        { y: '-14vh', opacity: 0, ease: 'power2.in' },
        0.72
      );

      scrollTl.fromTo(cta,
        { y: 0, opacity: 1 },
        { y: '-10vh', opacity: 0, ease: 'power2.in' },
        0.74
      );

      scrollTl.fromTo(scrollHint,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(bg,
        { scale: 1, y: 0 },
        { scale: 1.06, y: '-6vh', ease: 'power2.in' },
        0.7
      );

    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToCreed = () => {
    const creedSection = document.getElementById('creed');
    if (creedSection) {
      creedSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTiers = () => {
    const tiersSection = document.getElementById('tiers');
    if (tiersSection) {
      tiersSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-screen h-screen overflow-hidden z-10"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: 'url(/hero_tunnel.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          willChange: 'transform, opacity'
        }}
      />

      {/* Vignette Overlay */}
      <div className="absolute inset-0 vignette-overlay pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6">
        {/* Headline */}
        <h1
          ref={headlineRef}
          className="font-display text-arena-cream text-center text-shadow-hero"
          style={{
            fontSize: 'clamp(44px, 6vw, 84px)',
            lineHeight: 0.95,
            letterSpacing: '0.1em',
            perspective: '1000px',
            textShadow: '0 2px 4px rgba(0,0,0,0.4), 0 4px 20px rgba(0,0,0,0.4), 0 8px 60px rgba(0,0,0,0.35), 0 16px 120px rgba(0,0,0,0.3)',
          }}
        >
          <span className="word inline-block">ENTER</span>{' '}
          <span className="word inline-block">THE</span>{' '}
          <span className="word inline-block">ARENA</span>
        </h1>

        {/* Subheadline */}
        <p
          ref={subheadlineRef}
          className="mt-6 text-arena-gray-blue text-center max-w-xl"
          style={{
            fontSize: 'clamp(16px, 1.5vw, 22px)',
            textShadow: '0 2px 4px rgba(0,0,0,0.4), 0 4px 20px rgba(0,0,0,0.4), 0 8px 60px rgba(0,0,0,0.35), 0 16px 120px rgba(0,0,0,0.3)',
          }}
        >
          Real estate mentorship for the ones who dare.
        </p>

        {/* Description */}
        <p
          className="mt-4 text-arena-cream/70 text-center"
          style={{
            fontSize: 'clamp(13px, 1.1vw, 17px)',
            maxWidth: '600px',
            lineHeight: 1.65,
            textShadow: '0 2px 4px rgba(0,0,0,0.4), 0 4px 20px rgba(0,0,0,0.4), 0 8px 60px rgba(0,0,0,0.35), 0 16px 120px rgba(0,0,0,0.3)',
          }}
        >
          The Arena is a real estate investment mentorship community with three membership tiers — Contender, Challenger, and Champion — each designed to meet you where you are and push you to the next level.
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="mt-10 flex flex-wrap gap-4 justify-center">
          <button
            onClick={scrollToTiers}
            className="px-8 py-4 bg-arena-gold text-arena-navy font-display font-semibold text-sm tracking-widest uppercase rounded-lg hover:bg-arena-gold-light transition-all duration-300 hover:shadow-gold-glow"
            style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.5), 0 8px 40px rgba(0,0,0,0.4)' }}
          >
            Enter the Arena
          </button>
          <button
            onClick={scrollToCreed}
            className="px-8 py-4 border-2 border-arena-gold text-arena-gold font-display font-semibold text-sm tracking-widest uppercase rounded-lg hover:bg-arena-gold hover:text-arena-navy transition-all duration-300"
            style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.5), 0 8px 40px rgba(0,0,0,0.4)' }}
          >
            Read Our Creed
          </button>
        </div>
      </div>

      {/* Scroll Hint */}
      <div
        ref={scrollHintRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-xs text-arena-gray-blue tracking-widest uppercase">
          Scroll to descend
        </span>
        <ChevronDown className="w-5 h-5 text-arena-gold animate-bounce" />
      </div>
    </section>
  );
}
