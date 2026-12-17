import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'Creed', hash: '#creed' },
  { label: 'Levels', hash: '#levels' },
  { label: 'Contact', hash: '#contact' },
];

const MEMBER_LOGIN_URL = 'https://www.skool.com/the-rei-arena';

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const hrefFor = (hash: string) => (pathname === '/' ? hash : `/${hash}`);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0E0E0C]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href={hrefFor('#hero')} className="font-display text-sm tracking-[0.22em] text-[#F4F1EA]">
          REI ARENA
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.hash}
              href={hrefFor(link.hash)}
              className="text-sm text-[#C9C2B4] transition-colors hover:text-[#C4A46A]"
            >
              {link.label}
            </a>
          ))}
          <a
            href={MEMBER_LOGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-[#C4A46A] px-4 py-2 text-sm font-medium text-[#14120E] transition-colors hover:bg-[#D4BC8A]"
          >
            Enter the Arena
          </a>
        </nav>

        <button
          type="button"
          className="text-[#F4F1EA] md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="bg-[#0E0E0C] px-5 py-6 md:hidden"
      >
        <nav className="flex flex-col gap-5" aria-label="Mobile">
          {links.map((link) => (
            <a
              key={link.hash}
              href={hrefFor(link.hash)}
              onClick={close}
              className="font-display text-lg tracking-wide text-[#F4F1EA]"
            >
              {link.label}
            </a>
          ))}
          <a
            href={MEMBER_LOGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="mt-2 rounded-md bg-[#C4A46A] px-4 py-3 text-center text-sm font-medium text-[#14120E]"
          >
            Enter the Arena
          </a>
          <Link to="/privacy-policy" onClick={close} className="text-sm text-[#A39E93]">
            Privacy
          </Link>
        </nav>
      </div>
    </header>
  );
}
