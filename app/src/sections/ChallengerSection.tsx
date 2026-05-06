import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { type LeadModalConfig } from '../components/LeadModal';

gsap.registerPlugin(ScrollTrigger);

interface ChallengerSectionProps {
  onOpenModal: (config: LeadModalConfig) => void;
}

export default function ChallengerSection({ onOpenModal }: ChallengerSectionProps) {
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
        { scale: 1.08, opacity: 0 },
        { scale: 1.00, opacity: 1, ease: 'none' },
        0
      );
      scrollTl.to(bg,
        { scale: 1.04, opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Portrait panel animation (from right)
      scrollTl.fromTo(portrait,
        { x: '60vw', opacity: 0, scale: 1.06 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0
      );
      scrollTl.to(portrait,
        { x: '40vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Gold rule animation
      scrollTl.fromTo(rule,
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', transformOrigin: 'top' },
        0.06
      );
      scrollTl.to(rule,
        { scaleY: 0.6, opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Content panel animation — immediateRender:false prevents GSAP
      // from baking opacity:0 as inline style at scrub position 0
      scrollTl.fromTo(content,
        { x: '-18vw', opacity: 0, immediateRender: false },
        { x: 0, opacity: 1, ease: 'none' },
        0.08
      );
      scrollTl.to(content,
        { x: '10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Force CTA button visible — overrides any GSAP-inherited opacity
      const ctaButton = content.querySelector('.cta');
      if (ctaButton) {
        gsap.set(ctaButton, { opacity: 1, pointerEvents: 'auto', clearProps: 'none' });
      }

      // Content internal elements (text only — cta/link excluded to
      // prevent GSAP scrub baking opacity:0 onto interactive buttons)
      const eyebrow = content.querySelector('.eyebrow');
      const title = content.querySelector('.title');
      const subtitle = content.querySelector('.subtitle');
      const body = content.querySelector('.body');

      if (eyebrow) {
        scrollTl.fromTo(eyebrow, { y: 12, opacity: 0 }, { y: 0, opacity: 1, ease: 'none' }, 0.1);
      }
      if (title) {
        scrollTl.fromTo(title, { y: 16, opacity: 0 }, { y: 0, opacity: 1, ease: 'none' }, 0.12);
      }
      if (subtitle) {
        scrollTl.fromTo(subtitle, { y: 14, opacity: 0 }, { y: 0, opacity: 1, ease: 'none' }, 0.14);
      }
      if (body) {
        scrollTl.fromTo(body, { y: 12, opacity: 0 }, { y: 0, opacity: 1, ease: 'none' }, 0.16);
      }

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
      id="challenger"
      className="relative w-screen h-screen overflow-hidden z-[15]"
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
      <div className="absolute inset-0 bg-arena-navy/60" />

      {/* Left Content Panel */}
      <div
        ref={contentRef}
        className="absolute left-0 top-0 w-[54vw] h-full bg-arena-navy/78 flex items-center"
        style={{ willChange: 'transform, opacity', pointerEvents: 'auto' }}
      >
        <div className="px-[10%] w-[80%]">
          {/* Eyebrow */}
          <span className="eyebrow block font-mono text-arena-gold text-xs tracking-widest mb-4" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.4), 0 4px 20px rgba(0,0,0,0.4), 0 8px 60px rgba(0,0,0,0.35), 0 16px 120px rgba(0,0,0,0.3)' }}>
            TIER 02
          </span>

          {/* Title */}
          <h2 className="title font-display text-arena-cream font-bold" style={{
            fontSize: 'clamp(32px, 3.5vw, 56px)',
            lineHeight: 1.1,
            letterSpacing: '0.08em',
            textShadow: '0 2px 4px rgba(0,0,0,0.4), 0 4px 20px rgba(0,0,0,0.4), 0 8px 60px rgba(0,0,0,0.35), 0 16px 120px rgba(0,0,0,0.3)',
          }}>
            THE CHALLENGER
          </h2>

          {/* Subtitle */}
          <span className="subtitle block font-mono text-arena-gray-blue text-sm tracking-widest uppercase mt-2" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.4), 0 4px 20px rgba(0,0,0,0.4), 0 8px 60px rgba(0,0,0,0.35), 0 16px 120px rgba(0,0,0,0.3)' }}>
            Coaching Program
          </span>

          {/* Body */}
          <p className="body mt-6 text-arena-cream/85 leading-relaxed max-w-lg" style={{ fontSize: 'clamp(14px, 1.2vw, 18px)', textShadow: '0 2px 4px rgba(0,0,0,0.4), 0 4px 20px rgba(0,0,0,0.4), 0 8px 60px rgba(0,0,0,0.35), 0 16px 120px rgba(0,0,0,0.3)' }}>
            You've survived your first fights. Now it's time to master strategy. Get live 
            workshops, real deal reviews, and mentorship from investors who've already won in the sand.
          </p>

          {/* CTA */}
          <button
            className="cta mt-8 px-8 py-4 bg-arena-gold text-arena-navy font-display font-semibold text-sm tracking-widest uppercase rounded-lg hover:bg-arena-gold-light transition-all duration-300 hover:shadow-gold-glow"
            style={{ pointerEvents: 'auto', position: 'relative', zIndex: 20, boxShadow: '0 4px 20px rgba(0,0,0,0.5), 0 8px 40px rgba(0,0,0,0.4)' }}
            onClick={() => onOpenModal({
              tag: 'arena-challenger',
              title: 'Apply For The Challenger',
              subtitle: "Live workshops, deal reviews, and mentorship from investors who've won.",
            })}
          >
            Apply Now
          </button>

          {/* Secondary Link */}
          <button
            onClick={scrollToTiers}
            style={{ pointerEvents: 'auto', position: 'relative', zIndex: 20 }}
            className="link mt-4 flex items-center gap-2 text-arena-gold text-sm hover:text-arena-gold-light transition-colors"
          >
            See the curriculum
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Gold Vertical Rule */}
      <div
        ref={ruleRef}
        className="absolute left-[54vw] top-[18vh] w-[3px] h-[64vh] gold-rule"
        style={{ transformOrigin: 'top' }}
      />

      {/* Right Portrait Panel */}
      <div
        ref={portraitRef}
        className="absolute right-0 top-0 w-[46vw] h-full"
        style={{
          backgroundImage: 'url(/portrait_challenger.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
          willChange: 'transform, opacity'
        }}
      />
    </section>
  );
}
