import { Link } from 'react-router-dom';

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#0E0E0C]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-10 text-sm text-[#A39E93] md:flex-row md:px-8">
        <p>© 2026 The REI Arena, LLC · Charlotte, NC</p>
        <div className="flex items-center gap-6">
          <Link to="/privacy-policy" className="hover:text-[#C4A46A]">Privacy</Link>
          <Link to="/terms-and-conditions" className="hover:text-[#C4A46A]">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
