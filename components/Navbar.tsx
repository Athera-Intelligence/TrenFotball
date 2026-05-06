'use client';

import Link from 'next/link';
import { useState } from 'react';

// Navbar-komponent for TrenFotball
// Viser logo, navigasjonslenker og hamburger-meny på mobil
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-[#040202] px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          {/* Play-ikon */}
          <div className="w-8 h-8 rounded-full border-2 border-[#FF7A1A] flex items-center justify-center">
            <div className="w-0 h-0 ml-0.5"
              style={{
                borderTop: '6px solid transparent',
                borderBottom: '6px solid transparent',
                borderLeft: '10px solid #FF7A1A',
              }}
            />
          </div>
          {/* Tekst */}
          <span className="text-white font-bold text-lg">Tren</span>
          <span className="text-[#FF7A1A] font-bold text-lg -ml-1">fotball</span>
        </Link>

        {/* Desktop-lenker */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/om-oss" className="text-white hover:text-[#FF7A1A] transition-colors">
            Om oss
          </Link>
          <Link href="/ovelser" className="bg-[#FF7A1A] text-white px-5 py-2 rounded-lg font-semibold hover:bg-[#e06810] transition-colors">
            Øvelser
          </Link>
        </div>

        {/* Hamburger – kun mobil */}
        <button
          className="md:hidden flex flex-col gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="w-6 h-0.5 bg-white block" />
          <span className="w-6 h-0.5 bg-white block" />
          <span className="w-6 h-0.5 bg-white block" />
        </button>
      </div>

      {/* Mobil-meny */}
      {menuOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4 px-2">
          <Link href="/om-oss" className="text-white hover:text-[#FF7A1A]">
            Om oss
          </Link>
          <Link href="/ovelser" className="text-white hover:text-[#FF7A1A]">
            Øvelser
          </Link>
        </div>
      )}
    </nav>
  );
}