/*
 * components/HeroSection.tsx
 * Hero-seksjonen på startsiden.
 * Viser tittel, feature-liste og CTA-knapp.
 * Bakgrunnsbilde: /public/images/hero-devices.png
 */

import Link from "next/link"
import Image from "next/image"
import { Play, Calendar, Users, CheckCircle } from "lucide-react"

/* Feature-punkter under tittelen */
const FEATURES = [
  { icon: Play,     text: "Finn øvelser raskt"      },
  { icon: Calendar, text: "Velg øvelser enkelt"      },
  { icon: Users,    text: "Vis øvelser til laget"    },
]

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-background">

      {/* Bakgrunnsbilde – laptop og telefon fra Figma */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/hero-devices.png"
          alt="TrenFotball på laptop og mobil"
          fill
          className="object-cover object-[85%_center] md:object-right"
          priority
        />
      </div>

      {/* Gradient-overlay – gjør venstre side lesbar */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#040202] via-[#040202]/50 via-40% to-transparent" />

      {/* Innhold */}
      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-6 sm:pt-32 md:pt-36 lg:px-8 lg:pt-40">
        <div className="max-w-lg md:max-w-xl">

          {/* Tittel */}
          <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            <span className="text-[#F2F2F2]">Planlegg fotballtrening</span>
            <br />
            <span className="text-[#F27405]">på minutter</span>
          </h1>

          {/* Feature-liste */}
          <ul className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
            {FEATURES.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#F27405]/30 bg-[#F27405]/10 sm:h-10 sm:w-10">
                  <Icon className="h-4 w-4 text-[#F27405] sm:h-5 sm:w-5" />
                </div>
                <span className="text-base text-[#F2F2F2] sm:text-lg">{text}</span>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="mt-8 sm:mt-10">
            <Link
              href="/ovelser"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F27405] px-6 py-3.5 text-base font-semibold text-[#F2F2F2] transition-colors hover:bg-[#e06810] sm:w-auto sm:px-8 sm:py-4 sm:text-lg"
            >
              Se øvelser
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>

            {/* Gratis-tekst */}
            <p className="mt-4 flex items-center justify-center gap-2 text-sm text-[#A1A1AA] sm:justify-start">
              <CheckCircle className="h-4 w-4" />
              Gratis – ingen innlogging
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}
