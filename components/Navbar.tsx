// Navbar-komponent for TrenFotball
// Viser logo med play-ikon, navigasjonslenker på desktop, og hamburger-meny på mobil
// FASE 2: Koble til innlogging her – vis brukerinfo og logg ut-knapp

'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-[#040202] px-6 py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo: oransje sirkel med play-trekant + "tren" hvit + "fotball" oransje */}
        <Link href="/" className="flex items-center gap-2 shrink-0" onClick={() => setMenuOpen(false)}>
          <div className="w-9 h-9 rounded-full bg-[#FF7A1A] flex items-center justify-center shadow-[0_0_12px_rgba(255,122,26,0.4)]">
            <svg width="14" height="16" viewBox="0 0 14 16" fill="none" aria-hidden="true">
              <path d="M2 1.5L12.5 8L2 14.5V1.5Z" fill="white" />
            </svg>
          </div>
          <span className="text-white font-bold text-xl tracking-tight">tren</span>
          <span className="text-[#FF7A1A] font-bold text-xl tracking-tight -ml-1">fotball</span>
        </Link>

        {/* Desktop-lenker */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/om-oss"
            className="text-white hover:text-[#FF7A1A] transition-colors text-sm font-medium"
          >
            Om oss
          </Link>
          <Link
            href="/ovelser"
            className="bg-[#FF7A1A] hover:bg-[#e06810] text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors"
          >
            Øvelser
          </Link>
        </div>

        {/* Hamburger-knapp – kun synlig på mobil */}
        <button
          className="md:hidden flex flex-col justify-center gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Lukk meny' : 'Åpne meny'}
        >
          <span
            className={`w-6 h-0.5 bg-white block transition-transform duration-200 ${menuOpen ? 'translate-y-2 rotate-45' : ''}`}
          />
          <span
            className={`w-6 h-0.5 bg-white block transition-opacity duration-200 ${menuOpen ? 'opacity-0' : ''}`}
          />
          <span
            className={`w-6 h-0.5 bg-white block transition-transform duration-200 ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`}
          />
        </button>
      </div>

      {/* Mobil-meny – vises ved åpen tilstand */}
      {menuOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-3 px-2 pb-4 border-t border-white/10 pt-4">
          <Link
            href="/om-oss"
            className="text-white hover:text-[#FF7A1A] transition-colors font-medium py-1"
            onClick={() => setMenuOpen(false)}
          >
            Om oss
          </Link>
          <Link
            href="/ovelser"
            className="bg-[#FF7A1A] hover:bg-[#e06810] text-white px-5 py-2.5 rounded-lg font-semibold text-center transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Øvelser
          </Link>
        </div>
      )}
    </nav>
  );
}
