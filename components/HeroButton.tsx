// HeroButton – CTA-knapp på forsiden med hover-effekt
// Skilt ut som klientkomponent for å tillate hover-interaktivitet

'use client';

import Link from 'next/link';

export default function HeroButton() {
  return (
    <Link
      href="/ovelser"
      className="inline-flex items-center gap-2 px-8 py-4 rounded-[8px] text-white font-bold text-lg transition-all duration-200"
      style={{ background: '#FF7A1A', boxShadow: '0 4px 24px rgba(255,122,26,0.35)' }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = '#e06810'; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = '#FF7A1A'; }}
    >
      Se øvelser
      <span aria-hidden="true">›</span>
    </Link>
  );
}
