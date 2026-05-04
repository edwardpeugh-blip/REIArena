import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, Sword, Crown } from 'lucide-react';
import { type LeadModalConfig } from '../components/LeadModal';

gsap.registerPlugin(ScrollTrigger);

interface TierOverviewSectionProps {
  onOpenModal: (config: LeadModalConfig) => void;
}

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

    const ctx = gsap.context(() => {
      // Icon float animation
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
      className="tier-card absolute top-[30vh] w-[26vw] min-w-[260px] max-w-[360px] h-[44vh] min-h-[320px] max-h-[420px] bg-arena-navy/85 backdrop-blur-sm rounded-xl p-6 flex flex-col items-center text-center border border-arena-gold/20 card-shadow"
      style={{
        left: direction === 'left' ? '8vw' : direction === 'center' ? '50%' : 'auto',
        right: direction === 'right' ? '8vw' : 'auto',
        transform: direction === 'center' ? 'translateX(-50%)' : 'none',
        willChange: 'transform, opacity'
      }}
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
        onClick={ctaAction}
        className="mt-4 px-6 py-3 border border-arena-gold text-arena-gold font-display text-xs tracking-widest uppercase rounded-lg hover:bg-arena-gold hover:text-arena-navy transition-all duration-300"
      >
        {cta}
      </button>
    </div>
  );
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

      // Headline animation
      scrollTl.fromTo(headline,
        { y: '-10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0
      );
      scrollTl.to(headline,
        { y: '-6vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Cards animation
      const tierCards = cards.querySelectorAll('.tier-card');
      tierCards.forEach((card, index) => {
        const direction = index === 0 ? 'left' : index === 1 ? 'center' : 'right';
        
        let fromVars: gsap.TweenVars = { opacity: 0 };
        let toVars: gsap.TweenVars = { opacity: 1, ease: 'none' };
        let exitVars: gsap.TweenVars = { opacity: 0, ease: 'power2.in' };

        if (direction === 'left') {
          fromVars = { x: '-55vw', opacity: 0, rotateY: 35 };
          toVars = { x: 0, opacity: 1, rotateY: 0, ease: 'none' };
          exitVars = { x: '-40vw', opacity: 0, ease: 'power2.in' };
        } else if (direction === 'right') {
          fromVars = { x: '55vw', opacity: 0, rotateY: -35 };
          toVars = { x: 0, opacity: 1, rotateY: 0, ease: 'none' };
          exitVars = { x: '40vw', opacity: 0, ease: 'power2.in' };
        } else {
          fromVars = { y: '60vh', opacity: 0, scale: 0.92 };
          toVars = { y: 0, opacity: 1, scale: 1, ease: 'none' };
          exitVars = { y: '-30vh', opacity: 0, ease: 'power2.in' };
        }

        const entranceStart = index === 1 ? 0.06 : 0;
        
        scrollTl.fromTo(card, fromVars, toVars, entranceStart);
        scrollTl.to(card, exitVars, 0.7);

        // Card internal elements stagger
        const icon = card.querySelector('.tier-icon');
        const title = card.querySelector('h3');
        const body = card.querySelector('p');
        const cta = card.querySelector('button');

        if (icon) {
          scrollTl.fromTo(icon, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, ease: 'none' }, entranceStart);
        }
        if (title) {
          scrollTl.fromTo(title, { y: 16, opacity: 0 }, { y: 0, opacity: 1, ease: 'none' }, entranceStart + 0.02);
        }
        if (body) {
          scrollTl.fromTo(body, { y: 14, opacity: 0 }, { y: 0, opacity: 1, ease: 'none' }, entranceStart + 0.04);
        }
        if (cta) {
          // immediateRender:false prevents opacity:0 being baked at scrub pos 0
          scrollTl.fromTo(cta, { y: 10, opacity: 0, immediateRender: false }, { y: 0, opacity: 1, ease: 'none' }, entranceStart + 0.06);
          // Force button visible and clickable after timeline setup
          gsap.set(cta, { opacity: 1, pointerEvents: 'auto' });
        }
      });

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="tiers"
      className="relative w-screen h-screen overflow-hidden z-[13]"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: 'url(/tiered_stands.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          willChange: 'transform, opacity'
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-arena-navy/75" />

      {/* Headline */}
      <h2
        ref={headlineRef}
        className="absolute left-1/2 top-[10vh] -translate-x-1/2 font-display text-arena-cream font-bold text-center"
        style={{
          fontSize: 'clamp(32px, 4vw, 60px)',
          lineHeight: 1.0,
          letterSpacing: '0.1em'
        }}
      >
        CHOOSE YOUR RANK
      </h2>

      {/* Cards Container */}
      <div ref={cardsRef} className="absolute inset-0">
        {/* Contender Card */}
        <TierCard
          icon={<Shield className="w-6 h-6" />}
          title="THE CONTENDER"
          subtitle="Startup Level"
          description="Weekly insights, community access, and your first steps into the sand."
          cta="Join Free"
          ctaAction={() => onOpenModal({
            tag: 'arena-contender',
            title: 'Join The Contender',
            subtitle: 'Step into the arena. Build your foundation and start winning.',
          })}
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
          ctaAction={() => onOpenModal({
            tag: 'arena-challenger',
            title: 'Apply For The Challenger',
            subtitle: "Live workshops, deal reviews, and mentorship from investors who've won.",
          })}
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
          ctaAction={() => onOpenModal({
            tag: 'arena-champion',
            title: 'Book Your Champion Call',
            subtitle: '1:1 mentorship, complete systems, white-glove support. Reserved for the elite.',
          })}
          delay={0}
          direction="right"
        />
      </div>
    </section>
  );
}
