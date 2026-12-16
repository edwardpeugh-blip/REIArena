import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { scrollToId } from '../lib/motion';

const navLinks = [
  { label: 'Our Creed', href: '#creed' },
  { label: 'Training', href: '#training' },
  { label: 'Tiers', href: '#tiers' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const id = href.replace(/^#/, '');
    setIsMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate(`/${href}`);
      return;
    }
    scrollToId(id);
    window.history.replaceState(null, '', `/${href}`);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-arena-navy/90 backdrop-blur-md border-b border-arena-gold/10'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <a
              href="/#hero"
              onClick={(e) => { e.preventDefault(); scrollToSection('#hero'); }}
              className="font-display text-arena-cream text-sm tracking-widest hover:text-arena-gold transition-colors"
            >
              REI ARENA
            </a>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={`/${link.href}`}
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                  className="text-arena-cream/80 text-sm hover:text-arena-gold transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => scrollToSection('#tiers')}
                className="px-5 py-2 border border-arena-gold text-arena-gold text-sm font-display tracking-widest uppercase rounded-lg hover:bg-arena-gold hover:text-arena-navy transition-all duration-300"
              >
                Enter the Arena
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-arena-cream hover:text-arena-gold transition-colors"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      <div
        id="mobile-menu"
        aria-hidden={!isMobileMenuOpen}
        className={`fixed inset-0 z-40 bg-arena-navy/98 backdrop-blur-lg transition-all duration-300 md:hidden ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={`/${link.href}`}
              onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
              className="font-display text-arena-cream text-2xl tracking-wide hover:text-arena-gold transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => scrollToSection('#tiers')}
            className="mt-4 px-8 py-4 bg-arena-gold text-arena-navy font-display font-semibold text-sm tracking-widest uppercase rounded-lg"
          >
            Enter the Arena
          </button>
        </div>
      </div>
    </>
  );
}
