import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Target, BookOpen, Users } from 'lucide-react';
import { type LeadModalConfig } from '../components/LeadModal';
import { prefersReducedMotion } from '../lib/motion';
import { TIER_LEADS } from '../lib/tiers';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: <Target className="w-6 h-6" />,
    title: 'Live Deal Analysis',
    description: 'Watch real deals being analyzed in real-time. Learn to spot opportunities and avoid costly mistakes.'
  },
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: 'Battle-Tested Playbooks',
    description: 'Access proven systems, checklists, and templates forged in the heat of real transactions.'
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Weekly Accountability',
    description: 'Stay on track with regular check-ins and a community that expects you to win.'
  }
];

interface TrainingSectionProps {
  onOpenModal: (config: LeadModalConfig) => void;
}

export default function TrainingSection({ onOpenModal }: TrainingSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const communityRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const cards = cardsRef.current;
    const community = communityRef.current;

    if (!section || !heading || !cards || !community) return;
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(heading,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 80%',
            end: 'top 55%',
            scrub: 0.15,
          }
        }
      );

      // Cards animation
      const cardElements = cards.querySelectorAll('.feature-card');
      cardElements.forEach((card) => {
        gsap.fromTo(card,
          { y: 50, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              end: 'top 60%',
              scrub: 0.15,
            }
          }
        );
      });

      // Community section animation
      const communityText = community.querySelector('.community-text');
      const communityImage = community.querySelector('.community-image');

      if (communityText) {
        gsap.fromTo(communityText,
          { x: 60, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: communityText,
              start: 'top 80%',
              end: 'top 55%',
              scrub: 0.15,
            }
          }
        );
      }

      if (communityImage) {
        gsap.fromTo(communityImage,
          { x: -60, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: communityImage,
              start: 'top 80%',
              end: 'top 55%',
              scrub: 0.15,
            }
          }
        );
      }

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="training"
      className="relative w-full bg-arena-navy-light py-20 px-6"
    >
      {/* Subtle stone texture overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        aria-hidden="true"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4A14C' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-16">
          <h2 
            className="font-display text-arena-cream font-bold"
            style={{
              fontSize: 'clamp(28px, 3.5vw, 48px)',
              lineHeight: 1.1,
              letterSpacing: '0.08em'
            }}
          >
            Train Like Your Future Depends on It.
          </h2>
          <p className="mt-4 text-arena-gray-blue max-w-2xl mx-auto" style={{ fontSize: 'clamp(14px, 1.2vw, 18px)' }}>
            We don't teach theory. We teach execution—through live deal analysis, 
            real market data, and relentless accountability.
          </p>
        </div>

        {/* Feature Cards */}
        <div ref={cardsRef} className="grid md:grid-cols-3 gap-6 mb-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card bg-arena-navy/60 border border-arena-gold/20 rounded-xl p-6 card-shadow hover:border-arena-gold/40 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-arena-gold/10 flex items-center justify-center mb-4 animate-float">
                <div className="text-arena-gold">
                  {feature.icon}
                </div>
              </div>
              <h3 className="font-display text-arena-cream font-semibold text-lg tracking-wide mb-2">
                {feature.title}
              </h3>
              <p className="text-arena-gray-blue text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Community Section */}
        <div ref={communityRef} className="grid md:grid-cols-2 gap-8 items-center">
          {/* Image */}
          <div 
            className="community-image relative h-64 md:h-80 rounded-xl overflow-hidden"
            role="img"
            aria-label="Tiered stone stands of the arena"
            style={{
              backgroundImage: 'url(/tiered_stands.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-arena-navy/80 to-transparent" />
          </div>

          {/* Text */}
          <div className="community-text">
            <h3 
              className="font-display text-arena-cream font-bold mb-4"
              style={{
                fontSize: 'clamp(24px, 2.5vw, 36px)',
                lineHeight: 1.1,
                letterSpacing: '0.06em'
              }}
            >
              No Warrior Fights Alone.
            </h3>
            <p className="text-arena-gray-blue leading-relaxed" style={{ fontSize: 'clamp(14px, 1.1vw, 17px)' }}>
              Join a brotherhood of investors who share lenders, contractors, and strategies. 
              When you win, the arena wins. Our community is built on partnership, resilience, 
              and the shared commitment to becoming legends in the real estate arena.
            </p>
            <button
              type="button"
              className="mt-6 px-6 py-3 border border-arena-gold text-arena-gold font-display text-xs tracking-widest uppercase rounded-lg hover:bg-arena-gold hover:text-arena-navy transition-all duration-300"
              onClick={() => onOpenModal(TIER_LEADS.contender)}
            >
              Join the Legion
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
