import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { CLUB_META, NAV_LINKS } from '../data/clubData';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-4 right-0 left-0 z-40 px-4 sm:px-6">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between rounded-full border border-white/10 bg-[#0B0F14]/75 px-4 shadow-[0_14px_40px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:px-5">
        {/* FOSS Club CIT Logo + Wordmark */}
        <a
          href="#hero"
          className="group flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4ADE80]"
        >
          <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-[#22B34F]/50 bg-white/95 p-0.5 transition-colors duration-150 group-hover:border-[#4ADE80]">
            <img
              src="/fossclub-cit-logo.png"
              alt="FOSS Club CIT logo"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="font-['Space_Grotesk'] text-sm font-semibold tracking-tight text-[#F4F6F5] sm:text-base">
            {CLUB_META.name}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-widest text-[#8E98A4] transition-colors duration-150 hover:text-[#F4F6F5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4ADE80]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#join"
            className="btn-press hidden rounded-full bg-[#22B34F] px-4 py-1.5 text-xs font-semibold text-[#050708] hover:bg-[#4ADE80] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4ADE80] md:inline-flex"
          >
            Join Club
          </a>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="btn-press inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-[#050708]/70 text-[#F4F6F5] hover:border-[#22B34F] md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mx-auto mt-2 max-w-4xl rounded-2xl border border-white/10 bg-[#0B0F14]/95 p-4 backdrop-blur-xl md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-xs font-medium uppercase tracking-widest text-[#8E98A4] transition-colors hover:bg-white/[0.04] hover:text-[#4ADE80]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#join"
              onClick={() => setMenuOpen(false)}
              className="btn-press mt-1 inline-flex items-center justify-center rounded-full bg-[#22B34F] px-4 py-2.5 text-xs font-semibold text-[#050708] hover:bg-[#4ADE80]"
            >
              Join Club
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
