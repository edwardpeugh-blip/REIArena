import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '../components/Navigation';

export default function NotFound() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative bg-arena-navy min-h-screen">
      <div className="grain-overlay" aria-hidden="true" />
      <Navigation />
      <main className="relative z-10 max-w-3xl mx-auto px-6 pt-40 pb-24 text-center">
        <p className="font-mono text-arena-gold text-xs tracking-widest uppercase">404</p>
        <h1
          className="font-display text-arena-cream font-bold mt-4"
          style={{ fontSize: 'clamp(36px, 5vw, 68px)', lineHeight: 1, letterSpacing: '0.08em' }}
        >
          Page not found
        </h1>
        <p className="mt-6 text-arena-gray-blue max-w-md mx-auto" style={{ fontSize: 'clamp(15px, 1.2vw, 18px)' }}>
          That address isn't on reiarena.com.
        </p>
        <Link
          to="/"
          className="inline-block mt-10 px-8 py-4 bg-arena-gold text-arena-navy font-display font-semibold text-sm tracking-widest uppercase rounded-lg hover:bg-arena-gold-light transition-colors"
        >
          Enter the Arena
        </Link>
      </main>
      <footer className="relative z-10 border-t border-arena-gold/10 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="font-display text-arena-gold text-sm tracking-widest">REI ARENA</span>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="text-arena-gray-blue text-sm hover:text-arena-gold transition-colors">Privacy</Link>
            <Link to="/terms-and-conditions" className="text-arena-gray-blue text-sm hover:text-arena-gold transition-colors">Terms</Link>
          </div>
          <p className="text-arena-gray-blue/60 text-sm text-center">
            © 2026 The REI Arena, LLC
            <span className="mx-2">·</span>
            Charlotte, NC
          </p>
        </div>
      </footer>
    </div>
  );
}
