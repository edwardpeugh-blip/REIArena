import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { pinVars, prefersReducedMotion } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

export default function CreedSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const attributionRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const headline = headlineRef.current;
    const body = bodyRef.current;
    const attribution = attributionRef.current;

    if (!section || !bg || !headline || !body || !attribution) return;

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

      const words = headline.querySelectorAll('.word');
      scrollTl.fromTo(words,
        { y: '6vh', opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.012, ease: 'power1.out', duration: 0.55 },
        0
      );

      scrollTl.fromTo(body,
        { y: '4vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power1.out', duration: 0.6 },
        0.06
      );

      scrollTl.fromTo(attribution,
        { y: '3vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power1.out', duration: 0.5 },
        0.12
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="creed"
      className="relative w-full h-dvh overflow-hidden"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        role="img"
        aria-label="Stone corridor inside the arena"
        style={{
          backgroundImage: 'url(/corridor_stone.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div className="absolute inset-0 bg-arena-navy/70" aria-hidden="true" />

      {/* Side Light Leaks */}
      <div 
        className="absolute left-0 top-0 w-[18vw] h-full pointer-events-none"
        aria-hidden="true"
        style={{ background: 'linear-gradient(90deg, rgba(0,0,0,0.55), transparent)' }}
      />
      <div 
        className="absolute right-0 top-0 w-[18vw] h-full pointer-events-none"
        aria-hidden="true"
        style={{ background: 'linear-gradient(-90deg, rgba(0,0,0,0.55), transparent)' }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6">
        <div className="max-w-4xl text-center">
          {/* Headline */}
          <h2
            ref={headlineRef}
            className="font-display text-arena-cream font-bold tracking-wide"
            style={{
              fontSize: 'clamp(28px, 4vw, 56px)',
              lineHeight: 1.1,
              letterSpacing: '0.08em',
              perspective: '1000px',
              textShadow: '0 2px 4px rgba(0,0,0,0.4), 0 4px 20px rgba(0,0,0,0.4), 0 8px 60px rgba(0,0,0,0.35), 0 16px 120px rgba(0,0,0,0.3)',
            }}
          >
            <span className="word inline-block">IT</span>{' '}
            <span className="word inline-block">IS</span>{' '}
            <span className="word inline-block">NOT</span>{' '}
            <span className="word inline-block">THE</span>{' '}
            <span className="word inline-block">CRITIC</span>{' '}
            <span className="word inline-block">WHO</span>{' '}
            <span className="word inline-block">COUNTS</span>
          </h2>

          {/* Body Quote */}
          <p
            ref={bodyRef}
            className="mt-8 text-arena-cream/90 leading-relaxed"
            style={{ fontSize: 'clamp(15px, 1.4vw, 20px)', textShadow: '0 2px 4px rgba(0,0,0,0.4), 0 4px 20px rgba(0,0,0,0.4), 0 8px 60px rgba(0,0,0,0.35), 0 16px 120px rgba(0,0,0,0.3)' }}
          >
            The credit belongs to the man actually in the arena—whose face is marred by dust, 
            sweat, and blood; who strives valiantly; who comes up short again and again, because 
            there is no effort without error and shortcoming; but who does actually strive to do 
            the deeds...
          </p>

          {/* Attribution */}
          <span
            ref={attributionRef}
            className="inline-block mt-8 font-mono text-arena-gold text-sm tracking-widest"
            style={{ textShadow: '0 2px 4px rgba(0,0,0,0.4), 0 4px 20px rgba(0,0,0,0.4), 0 8px 60px rgba(0,0,0,0.35), 0 16px 120px rgba(0,0,0,0.3)' }}
          >
            — THEODORE ROOSEVELT
          </span>
        </div>
      </div>
    </section>
  );
}
