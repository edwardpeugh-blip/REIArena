import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type LeadModalConfig } from '../components/LeadModal';
import { pinVars, prefersReducedMotion } from '../lib/motion';
import { TIER_LEADS } from '../lib/tiers';

gsap.registerPlugin(ScrollTrigger);

interface ChampionSectionProps {
  onOpenModal: (config: LeadModalConfig) => void;
}

export default function ChampionSection({ onOpenModal }: ChampionSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const portrait = portraitRef.current;
    const content = contentRef.current;
    const rule = ruleRef.current;

    if (!section || !bg || !portrait || !content || !rule) return;

    if (prefersReducedMotion()) return;
    if (window.matchMedia('(max-width: 767px)').matches) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: pinVars(section),
      });

      scrollTl.fromTo(bg,
        { scale: 1.05 },
        { scale: 1, ease: 'none', duration: 1 },
        0
      );

      scrollTl.fromTo(portrait,
        { x: '-18vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power1.out', duration: 0.6 },
        0
      );

      scrollTl.fromTo(rule,
        { scaleY: 0 },
        { scaleY: 1, ease: 'power1.out', duration: 0.45, transformOrigin: 'top' },
        0.08
      );

      scrollTl.fromTo(content,
        { x: '8vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power1.out', duration: 0.6 },
        0.06
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="champion"
      className="relative w-full h-dvh overflow-hidden max-md:h-auto max-md:overflow-visible"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: 'url(/arena_floor_wide.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        role="img"
        aria-label="The arena floor behind the champion tier"
      />

      <div className="absolute inset-0 bg-arena-navy/60" aria-hidden="true" />

      {/* Left Portrait Panel */}
      <div
        ref={portraitRef}
        className="absolute left-0 top-0 w-[46vw] h-full max-md:relative max-md:left-auto max-md:w-full max-md:h-[48vh]"
        style={{
          backgroundImage: 'url(/portrait_champion.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
        }}
        role="img"
        aria-label="Two champions in steel armor and gold laurel crowns, standing back to back with swords"
      />

      {/* Gold Vertical Rule */}
      <div
        ref={ruleRef}
        className="absolute left-[46vw] top-[18vh] w-[3px] h-[64vh] gold-rule max-md:hidden"
        style={{ transformOrigin: 'top' }}
      />

      {/* Right Content Panel */}
      <div
        ref={contentRef}
        className="absolute left-[46vw] top-0 w-[54vw] h-full bg-arena-navy/78 flex items-center max-md:relative max-md:left-auto max-md:w-full max-md:h-auto max-md:py-12"
        style={{ pointerEvents: 'auto' }}
      >
        <div className="px-[8%] w-[84%]">
          {/* Eyebrow */}
          <span className="eyebrow block font-mono text-arena-gold text-xs tracking-widest mb-4" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.4), 0 4px 20px rgba(0,0,0,0.4), 0 8px 60px rgba(0,0,0,0.35), 0 16px 120px rgba(0,0,0,0.3)' }}>
            TIER 03
          </span>

          {/* Title */}
          <h2 className="title font-display text-arena-cream font-bold" style={{
            fontSize: 'clamp(32px, 3.5vw, 56px)',
            lineHeight: 1.1,
            letterSpacing: '0.08em',
            textShadow: '0 2px 4px rgba(0,0,0,0.4), 0 4px 20px rgba(0,0,0,0.4), 0 8px 60px rgba(0,0,0,0.35), 0 16px 120px rgba(0,0,0,0.3)',
          }}>
            THE CHAMPION
          </h2>

          {/* Subtitle */}
          <span className="subtitle block font-mono text-arena-gray-blue text-sm tracking-widest uppercase mt-2" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.4), 0 4px 20px rgba(0,0,0,0.4), 0 8px 60px rgba(0,0,0,0.35), 0 16px 120px rgba(0,0,0,0.3)' }}>
            Accelerator
          </span>

          {/* Body */}
          <p className="body mt-6 text-arena-cream/85 leading-relaxed max-w-lg" style={{ fontSize: 'clamp(14px, 1.2vw, 18px)', textShadow: '0 2px 4px rgba(0,0,0,0.4), 0 4px 20px rgba(0,0,0,0.4), 0 8px 60px rgba(0,0,0,0.35), 0 16px 120px rgba(0,0,0,0.3)' }}>
            You're not just playing the game—you're building the arena. Get 1:1 mentorship, 
            complete systems, and white-glove support to scale your real estate empire.
          </p>

          {/* CTA */}
          <button
            className="cta mt-8 px-8 py-4 bg-arena-gold text-arena-navy font-display font-semibold text-sm tracking-widest uppercase rounded-lg hover:bg-arena-gold-light transition-all duration-300 hover:shadow-gold-glow"
            style={{ pointerEvents: 'auto', position: 'relative', zIndex: 20, boxShadow: '0 4px 20px rgba(0,0,0,0.5), 0 8px 40px rgba(0,0,0,0.4)' }}
            onClick={() => onOpenModal(TIER_LEADS.champion)}
          >
            Book a Call
          </button>

        </div>
      </div>
    </section>
  );
}
