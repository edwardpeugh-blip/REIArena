import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, Sword, Crown } from 'lucide-react';
import { type LeadModalConfig } from '../components/LeadModal';
import { pinVars, prefersReducedMotion } from '../lib/motion';
import { TIER_LEADS } from '../lib/tiers';

gsap.registerPlugin(ScrollTrigger);

interface TierCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
  cta: string;
  ctaAction: () => void;
  delay: number;
  direction: 'left' | 'center' | 'right';
}

function TierCard({ icon, title, subtitle, description, cta, ctaAction, delay, direction }: TierCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const iconEl = card.querySelector('.tier-icon');
      if (iconEl) {
        gsap.to(iconEl, {
          y: -4,
          duration: 1.75,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        });
      }
    }, card);

    return () => ctx.revert();
  }, []);

  const getInitialTransform = () => {
    switch (direction) {
      case 'left':
        return { x: '-55vw', rotateY: 35 };
      case 'right':
        return { x: '55vw', rotateY: -35 };
      case 'center':
        return { y: '60vh', scale: 0.92 };
    }
  };

  return (
    <div
      ref={cardRef}
      className={`tier-card bg-arena-navy/85 backdrop-blur-sm rounded-xl p-6 flex flex-col items-center text-center border border-arena-gold/20 card-shadow
        absolute top-[30vh] w-[26vw] min-w-[260px] max-w-[360px] h-[44vh] min-h-[320px] max-h-[420px]
        max-md:static max-md:w-full max-md:max-w-[420px] max-md:h-auto max-md:min-h-0 max-md:max-h-none
        ${direction === 'left' ? 'left-[8vw]' : ''}
        ${direction === 'right' ? 'right-[8vw]' : ''}
        ${direction === 'center' ? 'left-1/2 -translate-x-1/2 max-md:left-auto max-md:translate-x-0' : ''}`}
      data-initial={JSON.stringify(getInitialTransform())}
      data-delay={delay}
    >
      {/* Icon */}
      <div className="tier-icon w-14 h-14 rounded-full bg-arena-gold/10 flex items-center justify-center mb-4">
        <div className="text-arena-gold">
          {icon}
        </div>
      </div>

      {/* Title */}
      <h3 className="font-display text-arena-cream font-bold text-lg tracking-wide">
        {title}
      </h3>

      {/* Subtitle */}
      <span className="font-mono text-arena-gold text-xs tracking-widest uppercase mt-1">
        {subtitle}
      </span>

      {/* Description */}
      <p className="mt-4 text-arena-gray-blue text-sm leading-relaxed flex-grow">
        {description}
      </p>

      {/* CTA */}
      <button
        type="button"
        onClick={ctaAction}
        className="mt-4 px-6 py-3 border border-arena-gold text-arena-gold font-display text-xs tracking-widest uppercase rounded-lg hover:bg-arena-gold hover:text-arena-navy transition-all duration-300"
      >
        {cta}
      </button>
    </div>
  );
}

interface TierOverviewSectionProps {
  onOpenModal: (config: LeadModalConfig) => void;
}

export default function TierOverviewSection({ onOpenModal }: TierOverviewSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const headline = headlineRef.current;
    const cards = cardsRef.current;

    if (!section || !bg || !headline || !cards) return;

    if (prefersReducedMotion()) return;
    // On a phone the three cards stack. A pinned full-screen scene would clip them.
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

      scrollTl.fromTo(headline,
        { y: '-6vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power1.out', duration: 0.45 },
        0
      );

      const tierCards = cards.querySelectorAll('.tier-card');
      tierCards.forEach((card, index) => {
        const direction = index === 0 ? 'left' : index === 1 ? 'center' : 'right';
        const entranceStart = index === 1 ? 0.06 : 0;

        if (direction === 'left') {
          scrollTl.fromTo(card,
            { x: '-40vw', opacity: 0 },
            { x: 0, opacity: 1, ease: 'power1.out', duration: 0.6 },
            entranceStart
          );
        } else if (direction === 'right') {
          scrollTl.fromTo(card,
            { x: '40vw', opacity: 0 },
            { x: 0, opacity: 1, ease: 'power1.out', duration: 0.6 },
            entranceStart
          );
        } else {
          scrollTl.fromTo(card,
            { y: '24vh', opacity: 0, xPercent: -50 },
            { y: 0, opacity: 1, xPercent: -50, ease: 'power1.out', duration: 0.6 },
            entranceStart
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="tiers"
      className="relative w-full h-dvh overflow-hidden max-md:h-auto max-md:overflow-visible max-md:py-28"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        role="img"
        aria-label="Tiered stone stands of the arena"
        style={{
          backgroundImage: 'url(/tiered_stands.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div className="absolute inset-0 bg-arena-navy/75" aria-hidden="true" />

      {/* Headline */}
      <h2
        ref={headlineRef}
        className="absolute left-1/2 top-[10vh] -translate-x-1/2 font-display text-arena-cream font-bold text-center max-md:relative max-md:left-auto max-md:top-auto max-md:translate-x-0 max-md:mb-8 max-md:px-4"
        style={{
          fontSize: 'clamp(32px, 4vw, 60px)',
          lineHeight: 1.0,
          letterSpacing: '0.1em'
        }}
      >
        CHOOSE YOUR RANK
      </h2>

      {/* Cards Container */}
      <div ref={cardsRef} className="absolute inset-0 max-md:relative max-md:inset-auto max-md:flex max-md:flex-col max-md:items-center max-md:gap-5 max-md:px-5">
        {/* Contender Card */}
        <TierCard
          icon={<Shield className="w-6 h-6" />}
          title="THE CONTENDER"
          subtitle="Startup Level"
          description="Weekly insights, community access, and your first steps into the sand."
          cta="Join Free"
          ctaAction={() => onOpenModal(TIER_LEADS.contender)}
          delay={0}
          direction="left"
        />

        {/* Challenger Card */}
        <TierCard
          icon={<Sword className="w-6 h-6" />}
          title="THE CHALLENGER"
          subtitle="Coaching Program"
          description="Live workshops, deal reviews, and direct mentorship from battle-tested investors."
          cta="Apply Now"
          ctaAction={() => onOpenModal(TIER_LEADS.challenger)}
          delay={0.06}
          direction="center"
        />

        {/* Champion Card */}
        <TierCard
          icon={<Crown className="w-6 h-6" />}
          title="THE CHAMPION"
          subtitle="Accelerator"
          description="1:1 mentorship, complete systems, and white-glove support for serious builders."
          cta="Book a Call"
          ctaAction={() => onOpenModal(TIER_LEADS.champion)}
          delay={0}
          direction="right"
        />
      </div>
    </section>
  );
}
