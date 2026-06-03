/*
 * components/HeroSection.tsx
 * Hero-seksjonen på startsiden.
 * Viser tittel, feature-liste og CTA-knapp.
 *
 * Responsivt oppsett:
 *   - Desktop (md+): enhetsbildet ligger som bakgrunn til høyre, gradient
 *                    venstre->høyre gjør teksten lesbar.
 *   - Mobil (<md):   samme prinsipp – bildet som bakgrunn, tekst OVER bildet.
 *                    Vertikale gradienter (topp + bunn) i bakgrunnsfargen
 *                    smelter bildet inn i resten av siden, og et generelt
 *                    mørkt lag holder teksten lesbar.
 * Bilde: /public/images/hero-devices.png
 */

import Link from "next/link"
import Image from "next/image"
import { SquarePlay, Calendar, Users, CheckCircle, ChevronRight } from "lucide-react"

/* Feature-punkter under tittelen */
const FEATURES = [
  { icon: SquarePlay, text: "Finn øvelser raskt"    },
  { icon: Calendar, text: "Velg øvelser enkelt"      },
  { icon: Users,    text: "Vis øvelser til laget"    },
]

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-background">

      {/* Bakgrunnsbilde – vises på ALLE skjermstørrelser.
          Mobil sentrerer bildet, desktop høyrejusterer det. */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/hero-devices.png"
          alt="TrenFotball på laptop og mobil"
          fill
          className="object-cover object-center md:object-right"
          priority
        />
      </div>

      {/* Desktop-overlay: gradient venstre -> høyre for lesbar tekst */}
      <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#040202] via-[#040202]/50 via-40% to-transparent md:block" />

      {/* Mobil-overlay:
          1) et generelt mørkt lag for lesbarhet
          2) topp-gradient (bakgrunn -> gjennomsiktig) som smelter navbaren inn
          3) bunn-gradient (gjennomsiktig -> bakgrunn) som glir over i siden */}
      <div className="pointer-events-none absolute inset-0 bg-[#040202]/45 md:hidden" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#040202] to-transparent md:hidden" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#040202] via-[#040202]/85 to-transparent md:hidden" />

      {/* Innhold – ligger over bildet på alle skjermstørrelser */}
      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-6 sm:pt-32 md:pt-36 lg:px-8 lg:pt-40">
        <div className="max-w-lg md:max-w-xl">

          {/* Tittel */}
          <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            <span className="text-[#F2F2F2]">Planlegg fotballtrening</span>
            <br />
            <span className="text-[#F27405]">på minutter</span>
          </h1>

          {/* Feature-liste – sirkulære ikon-merker */}
          <ul className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
            {FEATURES.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F27405]/40 bg-[#F27405]/10">
                  <Icon className="h-5 w-5 text-[#F27405]" strokeWidth={2} />
                </div>
                <span className="text-base text-[#F2F2F2] sm:text-lg">{text}</span>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="mt-8 sm:mt-10">
            <Link
              href="/ovelser"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F27405] px-6 py-4 text-base font-semibold text-[#452101] transition-colors hover:bg-[#e06810] sm:w-auto sm:px-8 sm:text-lg"
            >
              Se øvelser
              <ChevronRight className="h-5 w-5" strokeWidth={2} />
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
