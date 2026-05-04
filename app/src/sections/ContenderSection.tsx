import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import LeadModal from '../components/LeadModal';

gsap.registerPlugin(ScrollTrigger);

export default function ContenderSection() {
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

      // Portrait panel animation
      scrollTl.fromTo(portrait,
        { x: '-60vw', opacity: 0, scale: 1.06 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0
      );
      scrollTl.to(portrait,
        { x: '-40vw', opacity: 0, ease: 'power2.in' },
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

      // Content panel animation
      scrollTl.fromTo(content,
        { x: '18vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.08
      );
      scrollTl.to(content,
        { x: '-10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Content internal elements
      const eyebrow = content.querySelector('.eyebrow');
      const title = content.querySelector('.title');
      const subtitle = content.querySelector('.subtitle');
      const body = content.querySelector('.body');
      const cta = content.querySelector('.cta');
      const link = content.querySelector('.link');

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
      if (cta) {
        scrollTl.fromTo(cta, { y: 10, opacity: 0, scale: 0.98 }, { y: 0, opacity: 1, scale: 1, ease: 'none' }, 0.18);
      }
      if (link) {
        scrollTl.fromTo(link, { y: 8, opacity: 0 }, { y: 0, opacity: 1, ease: 'none' }, 0.2);
      }

    }, section);

    return () => ctx.revert();
  }, []);

  const [modalOpen, setModalOpen] = useState(false);

  const scrollToTiers = () => {
    const tiersSection = document.getElementById('tiers');
    if (tiersSection) {
      tiersSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
    <LeadModal
      config={{
        tag: 'arena-contender',
        title: 'Join The Contender',
        subtitle: 'Step into the arena. Build your foundation and start winning.',
      }}
      isOpen={modalOpen}
      onClose={() => setModalOpen(false)}
    />
    <section
      ref={sectionRef}
      id="contender"
      className="relative w-screen h-screen overflow-hidden z-[14]"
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

      {/* Left Portrait Panel */}
      <div
        ref={portraitRef}
        className="absolute left-0 top-0 w-[46vw] h-full"
        style={{
          backgroundImage: 'url(/portrait_contender.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
          willChange: 'transform, opacity'
        }}
      />

      {/* Gold Vertical Rule */}
      <div
        ref={ruleRef}
        className="absolute left-[46vw] top-[18vh] w-[3px] h-[64vh] gold-rule"
        style={{ transformOrigin: 'top' }}
      />

      {/* Right Content Panel */}
      <div
        ref={contentRef}
        className="absolute left-[46vw] top-0 w-[54vw] h-full bg-arena-navy/78 flex items-center"
        style={{ willChange: 'transform, opacity', pointerEvents: 'auto' }}
      >
        <div className="px-[8%] w-[84%]">
          {/* Eyebrow */}
          <span className="eyebrow block font-mono text-arena-gold text-xs tracking-widest mb-4">
            TIER 01
          </span>

          {/* Title */}
          <h2 className="title font-display text-arena-cream font-bold" style={{
            fontSize: 'clamp(32px, 3.5vw, 56px)',
            lineHeight: 1.1,
            letterSpacing: '0.08em'
          }}>
            THE CONTENDER
          </h2>

          {/* Subtitle */}
          <span className="subtitle block font-mono text-arena-gray-blue text-sm tracking-widest uppercase mt-2">
            Startup Level
          </span>

          {/* Body */}
          <p className="body mt-6 text-arena-cream/85 leading-relaxed max-w-lg" style={{ fontSize: 'clamp(14px, 1.2vw, 18px)' }}>
            You're stepping into the arena for the first time. Build your foundation with 
            weekly insights, community access, and the mindset to survive your first battles.
          </p>

          {/* CTA */}
          <button
            className="cta mt-8 px-8 py-4 bg-arena-gold text-arena-navy font-display font-semibold text-sm tracking-widest uppercase rounded-lg hover:bg-arena-gold-light transition-all duration-300 hover:shadow-gold-glow"
            style={{ pointerEvents: 'auto', position: 'relative', zIndex: 20 }}
            onClick={() => {
              console.log('[Arena] JOIN FREE clicked, setting isOpen true');
              console.log('[Arena] modal-root exists:', !!document.getElementById('modal-root'));
              setModalOpen(true);
            }}
          >
            Join Free
          </button>

          {/* Secondary Link */}
          <button
            onClick={scrollToTiers}
            style={{ pointerEvents: 'auto', position: 'relative', zIndex: 20 }}
            className="link mt-4 flex items-center gap-2 text-arena-gold text-sm hover:text-arena-gold-light transition-colors"
          >
            Compare all tiers
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
    </>
  );
}
