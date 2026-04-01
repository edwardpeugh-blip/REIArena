import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const form = formRef.current;
    const footer = footerRef.current;

    if (!section || !content || !form || !footer) return;

    const ctx = gsap.context(() => {
      // Content animation
      gsap.fromTo(content,
        { x: -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: content,
            start: 'top 80%',
            end: 'top 55%',
            scrub: 0.4,
          }
        }
      );

      // Form animation
      gsap.fromTo(form,
        { x: 60, opacity: 0, rotateY: 8 },
        {
          x: 0,
          opacity: 1,
          rotateY: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: form,
            start: 'top 80%',
            end: 'top 55%',
            scrub: 0.4,
          }
        }
      );

      // Footer animation
      gsap.fromTo(footer,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footer,
            start: 'top 95%',
            end: 'top 85%',
            scrub: 0.4,
          }
        }
      );

    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative w-full bg-arena-navy py-20 px-6 z-[18]"
    >
      {/* Subtle tunnel background */}
      <div 
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: 'url(/hero_tunnel.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left Content */}
          <div ref={contentRef}>
            <h2 
              className="font-display text-arena-cream font-bold"
              style={{
                fontSize: 'clamp(32px, 3.5vw, 52px)',
                lineHeight: 1.1,
                letterSpacing: '0.08em'
              }}
            >
              Enter the Arena.
            </h2>
            <p className="mt-4 text-arena-gray-blue leading-relaxed max-w-md" style={{ fontSize: 'clamp(14px, 1.1vw, 17px)' }}>
              Tell us your story. Share your ambitions. We'll help you choose the path that leads to your victory.
            </p>

            {/* Contact Info */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-arena-gold/10 flex items-center justify-center">
                  <Phone className="w-4 h-4 text-arena-gold" />
                </div>
                <span className="text-arena-cream">(704) 310-1280</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-arena-gold/10 flex items-center justify-center">
                  <Mail className="w-4 h-4 text-arena-gold" />
                </div>
                <span className="text-arena-cream">hello@reiarena.com</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-arena-gold/10 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-arena-gold" />
                </div>
                <span className="text-arena-cream">2433 The Plaza, Charlotte, NC</span>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div 
            ref={formRef}
            className="bg-arena-navy-light border border-arena-gold/20 rounded-xl p-6 md:p-8"
            style={{ perspective: '1000px' }}
          >
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-arena-gold/20 flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-arena-gold" />
                </div>
                <h3 className="font-display text-arena-cream text-xl mb-2">Message Sent!</h3>
                <p className="text-arena-gray-blue">We'll be in touch soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block font-mono text-arena-gold text-xs tracking-widest uppercase mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-arena-navy border border-arena-gold/30 rounded-lg text-arena-cream placeholder-arena-gray-blue/50 focus:border-arena-gold focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block font-mono text-arena-gold text-xs tracking-widest uppercase mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-arena-navy border border-arena-gold/30 rounded-lg text-arena-cream placeholder-arena-gray-blue/50 focus:border-arena-gold focus:outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block font-mono text-arena-gold text-xs tracking-widest uppercase mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-arena-navy border border-arena-gold/30 rounded-lg text-arena-cream placeholder-arena-gray-blue/50 focus:border-arena-gold focus:outline-none transition-colors"
                    placeholder="(555) 000-0000"
                  />
                </div>
                <div>
                  <label className="block font-mono text-arena-gold text-xs tracking-widest uppercase mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-arena-navy border border-arena-gold/30 rounded-lg text-arena-cream placeholder-arena-gray-blue/50 focus:border-arena-gold focus:outline-none transition-colors resize-none"
                    placeholder="Tell us your story..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-arena-gold text-arena-navy font-display font-semibold text-sm tracking-widest uppercase rounded-lg hover:bg-arena-gold-light transition-all duration-300 hover:shadow-gold-glow flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer
        ref={footerRef}
        className="relative z-10 mt-20 pt-8 border-t border-arena-gold/10"
      >
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="font-display text-arena-gold text-sm tracking-widest">REI ARENA</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-arena-gray-blue text-sm hover:text-arena-gold transition-colors">Privacy</a>
            <a href="#" className="text-arena-gray-blue text-sm hover:text-arena-gold transition-colors">Terms</a>
          </div>
          <p className="text-arena-gray-blue/60 text-sm">
            © 2026 The REI Arena. All rights reserved.
          </p>
        </div>
      </footer>
    </section>
  );
}
